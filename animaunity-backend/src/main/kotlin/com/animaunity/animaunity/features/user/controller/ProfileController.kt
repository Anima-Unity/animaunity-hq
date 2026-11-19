package com.animaunity.animaunity.features.user.controller

import com.animaunity.animaunity.dto.*
import com.animaunity.animaunity.features.user.dto.ChangePasswordRequest
import com.animaunity.animaunity.features.user.dto.DeactivateAccountDto
import com.animaunity.animaunity.features.user.service.ProfileService
import com.animaunity.animaunity.features.user.service.ProfileVersionConflictException
import io.swagger.v3.oas.annotations.Operation
import io.swagger.v3.oas.annotations.tags.Tag
import io.swagger.v3.oas.annotations.responses.ApiResponse
import io.swagger.v3.oas.annotations.responses.ApiResponses
import jakarta.validation.Valid
import org.springframework.http.HttpStatus
import org.springframework.dao.OptimisticLockingFailureException
import org.springframework.http.ResponseEntity
import org.springframework.security.authentication.BadCredentialsException
import org.springframework.security.core.Authentication
import org.springframework.web.bind.annotation.*
import org.springframework.web.multipart.MultipartFile
import java.util.UUID

@Tag(name = "User Profile", description = "User profile management endpoints")
@RestController
@RequestMapping("/api/v1/users")
class ProfileController(
    private val profileService: ProfileService
) {

    @Operation(
        summary = "Get current user profile",
        description = "Retrieve the authenticated user's profile including private fields"
    )
    @ApiResponses(
        value = [
            ApiResponse(responseCode = "200", description = "Profile retrieved successfully"),
            ApiResponse(responseCode = "401", description = "Unauthorized - valid JWT token required"),
            ApiResponse(responseCode = "404", description = "User not found")
        ]
    )
    @GetMapping("/me/profile")
    fun getMyProfile(authentication: Authentication): ResponseEntity<Any> {
        val userId = UUID.fromString(authentication.principal.toString())
        val profile = profileService.getProfile(userId)

        return ResponseEntity.ok(mapOf(
            "data" to profile,
            "meta" to mapOf(
                "timestamp" to profileService.getCurrentTimestamp(),
                "version" to "1.0"
            )
        ))
    }

    @Operation(
        summary = "Update current user profile",
        description = "Update the authenticated user's profile. Supports optimistic locking via profile_version."
    )
    @ApiResponses(
        value = [
            ApiResponse(responseCode = "200", description = "Profile updated successfully"),
            ApiResponse(responseCode = "400", description = "Invalid input"),
            ApiResponse(responseCode = "401", description = "Unauthorized"),
            ApiResponse(responseCode = "409", description = "Conflict - profile modified by another request"),
            ApiResponse(responseCode = "422", description = "Validation failed")
        ]
    )
    @PutMapping("/me/profile")
    fun updateMyProfile(
        authentication: Authentication,
        @Valid @RequestBody request: UpdateProfileRequest,
        @RequestHeader("Idempotency-Key", required = false) idempotencyKey: String?
    ): ResponseEntity<Any> {
        val userId = UUID.fromString(authentication.principal.toString())

        return try {
            val profile = profileService.updateProfile(userId, request)

            ResponseEntity.ok(mapOf(
                "data" to profile,
                "meta" to mapOf(
                    "timestamp" to profileService.getCurrentTimestamp(),
                    "version" to "1.0"
                )
            ))
        } catch (e: OptimisticLockingFailureException) {
            ResponseEntity.status(HttpStatus.CONFLICT)
                .body(createErrorResponse(
                    "https://animaunity.com/errors/profile-conflict",
                    "Profile Conflict",
                    409,
                    "Profil telah berubah. Muat ulang sebelum menyimpan kembali.",
                    "/api/v1/users/me/profile"
                ))
        } catch (e: ProfileVersionConflictException) {
            ResponseEntity.status(HttpStatus.CONFLICT)
                .body(createErrorResponse(
                    "https://animaunity.com/errors/profile-conflict",
                    "Profile Conflict",
                    409,
                    e.message ?: "Profile was modified by another request",
                    "/api/v1/users/me/profile"
                ))
        } catch (e: IllegalArgumentException) {
            ResponseEntity.status(HttpStatus.BAD_REQUEST)
                .body(createErrorResponse(
                    "https://animaunity.com/errors/profile-update-failed",
                    "Profile Update Failed",
                    400,
                    e.message ?: "Invalid request",
                    "/api/v1/users/me/profile"
                ))
        }
    }

    @Operation(
        summary = "Upload avatar",
        description = "Upload user avatar image. Supported formats: JPG, PNG, WebP. Max size: 5MB."
    )
    @ApiResponses(
        value = [
            ApiResponse(responseCode = "200", description = "Avatar uploaded successfully"),
            ApiResponse(responseCode = "400", description = "Invalid file format or size"),
            ApiResponse(responseCode = "401", description = "Unauthorized"),
            ApiResponse(responseCode = "413", description = "File too large"),
            ApiResponse(responseCode = "500", description = "Upload failed")
        ]
    )
    @PostMapping("/me/avatar", consumes = ["multipart/form-data"])
    fun uploadAvatar(
        authentication: Authentication,
        @RequestParam("file") file: MultipartFile
    ): ResponseEntity<Any> {
        val userId = UUID.fromString(authentication.principal.toString())

        val allowedTypes = setOf("image/jpeg", "image/png", "image/webp")
        if (file.contentType !in allowedTypes) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                .body(createErrorResponse(
                    "https://animaunity.com/errors/invalid-file-type",
                    "Invalid File Type",
                    400,
                    "Only JPG, PNG, and WebP files are allowed",
                    "/api/v1/users/me/avatar"
                ))
        }

        if (file.size > 5 * 1024 * 1024) {
            return ResponseEntity.status(HttpStatus.PAYLOAD_TOO_LARGE)
                .body(createErrorResponse(
                    "https://animaunity.com/errors/file-too-large",
                    "File Too Large",
                    413,
                    "Maximum file size is 5MB",
                    "/api/v1/users/me/avatar"
                ))
        }

        return try {
            val avatarUrl = profileService.uploadAvatar(userId, file)

            ResponseEntity.ok(mapOf(
                "data" to mapOf("avatar_url" to avatarUrl),
                "meta" to mapOf(
                    "timestamp" to profileService.getCurrentTimestamp(),
                    "version" to "1.0"
                )
            ))
        } catch (e: Exception) {
            ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(createErrorResponse(
                    "https://animaunity.com/errors/avatar-upload-failed",
                    "Avatar Upload Failed",
                    500,
                    e.message ?: "Upload failed",
                    "/api/v1/users/me/avatar"
                ))
        }
    }

    @Operation(
        summary = "Change account password",
        description = "Change the authenticated user's password. Requires old password verification. Not applicable for OAuth users."
    )
    @ApiResponses(
        value = [
            ApiResponse(responseCode = "200", description = "Password changed successfully"),
            ApiResponse(responseCode = "400", description = "Invalid input, password mismatch, or OAuth user restriction"),
            ApiResponse(responseCode = "401", description = "Unauthorized or incorrect old password"),
            ApiResponse(responseCode = "422", description = "Validation failed (e.g., weak password)")
        ]
    )
    @PutMapping("/me/account/password")
    fun changePassword(
        authentication: Authentication,
        @Valid @RequestBody request: ChangePasswordRequest
    ): ResponseEntity<Any> {
        val userId = UUID.fromString(authentication.principal.toString())

        return try {
            profileService.changePassword(userId, request)

            ResponseEntity.ok(mapOf(
                "data" to mapOf(
                    "message" to "Password berhasil diperbarui. Silakan gunakan password baru untuk login selanjutnya."
                ),
                "meta" to mapOf(
                    "timestamp" to profileService.getCurrentTimestamp(),
                    "version" to "1.0"
                )
            ))
        } catch (e: BadCredentialsException) {
            ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                .body(createErrorResponse(
                    "https://animaunity.com/errors/invalid-credentials",
                    "Invalid Credentials",
                    401,
                    e.message ?: "Password lama salah",
                    "/api/v1/users/me/account/password"
                ))
        } catch (e: IllegalArgumentException) {
            ResponseEntity.status(HttpStatus.BAD_REQUEST)
                .body(createErrorResponse(
                    "https://animaunity.com/errors/change-password-failed",
                    "Change Password Failed",
                    400,
                    e.message ?: "Bad request",
                    "/api/v1/users/me/account/password"
                ))
        }
    }

    @Operation(
        summary = "Deactivate account",
        description = "Soft delete the authenticated user's account. Regular users require password confirmation. OAuth users are verified via JWT."
    )
    @ApiResponses(
        value = [
            ApiResponse(responseCode = "200", description = "Account deactivated successfully"),
            ApiResponse(responseCode = "400", description = "Invalid request"),
            ApiResponse(responseCode = "401", description = "Unauthorized or invalid password")
        ]
    )
    @PostMapping("/me/account/deactivate")
    fun deleteAccount(
        authentication: Authentication,
        @RequestBody request: DeactivateAccountDto
    ): ResponseEntity<Any> {
        val userId = UUID.fromString(authentication.principal.toString())

        return try {
            val deletedAt = profileService.deleteAccount(userId, request)

            ResponseEntity.ok(mapOf(
                "data" to mapOf(
                    "deleted_at" to deletedAt,
                    "message" to "Account deactivated successfully"
                ),
                "meta" to mapOf(
                    "timestamp" to profileService.getCurrentTimestamp(),
                    "version" to "1.0"
                )
            ))
        } catch (e: BadCredentialsException) {
            ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                .body(createErrorResponse(
                    "https://animaunity.com/errors/invalid-credentials",
                    "Invalid Credentials",
                    401,
                    e.message ?: "Invalid password",
                    "/api/v1/users/me/account/deactivate"
                ))
        } catch (e: IllegalArgumentException) {
            ResponseEntity.status(HttpStatus.BAD_REQUEST)
                .body(createErrorResponse(
                    "https://animaunity.com/errors/deactivate-account-failed",
                    "Deactivate Account Failed",
                    400,
                    e.message ?: "Bad request",
                    "/api/v1/users/me/account/deactivate"
                ))
        }
    }

    @Operation(
        summary = "Get public profile",
        description = "Get a user's public profile by ID. Returns only public fields."
    )
    @ApiResponses(
        value = [
            ApiResponse(responseCode = "200", description = "Public profile retrieved successfully"),
            ApiResponse(responseCode = "404", description = "User not found or deleted")
        ]
    )
    @GetMapping("/{id}/profile")
    fun getPublicProfile(@PathVariable id: String): ResponseEntity<Any> {
        return try {
            val userId = UUID.fromString(id)
            val profile = profileService.getPublicProfile(userId)

            ResponseEntity.ok(mapOf(
                "data" to profile,
                "meta" to mapOf(
                    "timestamp" to profileService.getCurrentTimestamp(),
                    "version" to "1.0"
                )
            ))
        } catch (e: IllegalArgumentException) {
            ResponseEntity.status(HttpStatus.NOT_FOUND)
                .body(createErrorResponse(
                    "https://animaunity.com/errors/user-not-found",
                    "User Not Found",
                    404,
                    e.message ?: "User not found",
                    "/api/v1/users/$id/profile"
                ))
        }
    }

    private fun createErrorResponse(
        type: String,
        title: String,
        status: Int,
        detail: String,
        instance: String
    ): Map<String, Any> {
        return mapOf(
            "type" to type,
            "title" to title,
            "status" to status,
            "detail" to detail,
            "instance" to instance
        )
    }
}
