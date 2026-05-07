package com.animaunity.animaunity.controller

import com.animaunity.animaunity.dto.AuthResponse
import com.animaunity.animaunity.dto.UserDto
import com.animaunity.animaunity.model.User
import org.springframework.http.ResponseEntity
import org.springframework.security.core.annotation.AuthenticationPrincipal
import org.springframework.web.bind.annotation.GetMapping
import org.springframework.web.bind.annotation.RequestMapping
import org.springframework.web.bind.annotation.RestController

@RestController
@RequestMapping("/api/v1")
class MeController {
    
    /**
     * Return the currently authenticated user.
     * Same logic as Laravel MeController.
     */
    @GetMapping("/me")
    fun me(@AuthenticationPrincipal user: User): ResponseEntity<Map<String, Any>> {
        return ResponseEntity.ok(
            mapOf(
                "user" to mapOf(
                    "id" to user.id,
                    "name" to user.name,
                    "email" to user.email,
                    "role" to user.role,
                    "email_verified_at" to user.emailVerifiedAt?.toString(),
                    "created_at" to user.createdAt.toString()
                )
            )
        )
    }
    
    /**
     * Verification notice - for authenticated users.
     * Same logic as Laravel VerifyEmailController::notice()
     */
    @GetMapping("/verification-notice")
    fun verificationNotice(@AuthenticationPrincipal user: User): ResponseEntity<AuthResponse> {
        return ResponseEntity.ok(
            AuthResponse(
                success = true,
                message = "Status verifikasi email",
                data = mapOf(
                    "user" to UserDto(
                        id = user.id,
                        name = user.name,
                        email = user.email,
                        role = user.role,
                        email_verified_at = user.emailVerifiedAt?.toString()
                    ),
                    "needs_verification" to !user.hasVerifiedEmail()
                )
            )
        )
    }
}