package com.animaunity.animaunity.controller

import com.animaunity.animaunity.dto.*
import com.animaunity.animaunity.service.AuthService
import com.animaunity.animaunity.service.EmailVerificationService
import io.swagger.v3.oas.annotations.Operation
import io.swagger.v3.oas.annotations.responses.ApiResponse
import io.swagger.v3.oas.annotations.responses.ApiResponses
import io.swagger.v3.oas.annotations.tags.Tag
import io.swagger.v3.oas.annotations.security.SecurityRequirement
import io.swagger.v3.oas.annotations.media.Content
import io.swagger.v3.oas.annotations.media.Schema
import jakarta.validation.Valid
import org.springframework.http.HttpStatus
import org.springframework.http.ResponseEntity
import org.springframework.security.core.Authentication
import org.springframework.web.bind.annotation.*
import java.time.LocalDateTime
import java.time.format.DateTimeFormatter
import java.util.UUID

@Tag(name = "🔐 Core Auth")
@RestController
@RequestMapping("/api/v1/auth/email")
class EmailVerificationController(
    private val emailVerificationService: EmailVerificationService,
    private val authService: AuthService
) {

    @Operation(
        summary = "Verifikasi email dengan token",
        description = "Mengonfirmasi token verifikasi akun pengguna untuk merubah status verifikasi email di database."
    )
    @ApiResponses(
        ApiResponse(responseCode = "200", description = "Email sukses terverifikasi",
            content = [Content(mediaType = "application/json", schema = Schema(implementation = EmailVerificationResponse::class))]),
        ApiResponse(responseCode = "422", description = "Token salah atau masa kadaluwarsa terlampaui",
            content = [Content(mediaType = "application/json", schema = Schema(implementation = ErrorDetail::class))])
    )
    @PostMapping("/verify")
    fun verifyEmail(@Valid @RequestBody request: VerifyEmailRequest): ResponseEntity<Any> {
        return try {
            val result = emailVerificationService.verifyToken(request.token)
            result.fold(
                onSuccess = { token ->
                    emailVerificationService.markEmailAsVerified(token.userId)
                    val response = EmailVerificationResponse(
                        data = mapOf("verified" to true),
                        meta = MetaResponse(
                            timestamp = emailVerificationService.getCurrentTimestamp(),
                            version = "1.0"
                        )
                    )
                    ResponseEntity.ok(response)
                },
                onFailure = { error ->
                    val errorResponse = createErrorResponse(
                        type = "https://animaunity.id/errors/invalid-token",
                        title = "Invalid Token",
                        status = 422,
                        detail = error.message ?: "Verification failed",
                        instance = "/api/v1/auth/email/verify"
                    )
                    ResponseEntity.status(HttpStatus.UNPROCESSABLE_ENTITY).body(errorResponse)
                }
            )
        } catch (e: Exception) {
            val errorResponse = createErrorResponse(
                type = "https://animaunity.id/errors/verification-failed",
                title = "Verification Failed",
                status = 500,
                detail = e.message ?: "Internal server error",
                instance = "/api/v1/auth/email/verify"
            )
            ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(errorResponse)
        }
    }
    
    @Operation(
        summary = "Verifikasi email via klik link (Browser)",
        description = "Endpoint GET untuk diklik langsung dari email. Mengembalikan halaman HTML dan me-redirect ke aplikasi."
    )
    @GetMapping("/verify-link", produces = [org.springframework.http.MediaType.TEXT_HTML_VALUE])
    fun verifyEmailFromLink(@RequestParam("token") token: String): ResponseEntity<String> {
        return try {
            val result = emailVerificationService.verifyToken(token)
            result.fold(
                onSuccess = { verifiedToken ->
                    // 1. Update database jadi verified
                    emailVerificationService.markEmailAsVerified(verifiedToken.userId)
                    
                    // 2. Ambil email user untuk dilempar balik ke parameter URL Expo
                    val userEmail = authService.getCurrentUser(verifiedToken.userId).fold(
                        onSuccess = { it.email },
                        onFailure = { "" }
                    )
                    
                    // 3. Return UI Neo-Brutalist Sukses dengan parameter email
                    val successHtml = """
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="viewport" content="width=device-width, initial-scale=1.0">
    <title>Anima Unity // System</title>
    <style>
        body { background-color: #E6E1D8; color: #111418; font-family: monospace; display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100vh; margin: 0; }
        .box { background-color: #A3E635; border: 4px solid #111418; padding: 32px; box-shadow: 8px 8px 0px #111418; text-align: center; max-width: 80%; }
        h1 { font-size: 24px; text-transform: uppercase; margin-bottom: 8px; }
        p { font-size: 14px; font-weight: bold; margin-bottom: 24px; }
        .btn-action { 
            display: inline-block;
            background-color: #FFDE59;
            color: #111418; 
            padding: 12px 24px; 
            text-decoration: none; 
            font-weight: 800; 
            border: 3px solid #111418;
            box-shadow: 4px 4px 0px #111418;
            transition: all 0.1s ease-in-out;
            text-transform: uppercase;
            cursor: pointer;
        }
        .btn-action:active { 
            box-shadow: 0px 0px 0px #111418; 
            transform: translate(4px, 4px); 
        }
    </style>
</head>
<body>
    <div class="box">
        <h1>ACCESS GRANTED</h1>
        <p>Identity verified. Initializing Core Engine...</p>
        <a href="intent://verify-email?email=$userEmail#Intent;scheme=AnimaUnity;package=com.anonymous.AnimaUnity;end" 
           class="btn-action">LAUNCH APP</a>
    </div>
    <script>
        // Android Intent URL — lebih reliable dari custom scheme langsung
        setTimeout(() => {
            window.location.href = "intent://verify-email?email=$userEmail#Intent;scheme=AnimaUnity;package=com.anonymous.AnimaUnity;end";
        }, 1500);
    </script>
</body>
</html>
""".trimIndent()

                    
                    ResponseEntity.ok(successHtml)
                },
                onFailure = { 
                    // Return UI Neo-Brutalist Error
                    val errorHtml = """
                        <!DOCTYPE html>
                        <html lang="en">
                        <head>
                            <meta charset="viewport" content="width=device-width, initial-scale=1.0">
                            <title>Anima Unity // Error</title>
                            <style>
                                body { background-color: #E6E1D8; color: #111418; font-family: monospace; display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100vh; margin: 0; }
                                .box { background-color: #FF6B6B; border: 4px solid #111418; padding: 32px; box-shadow: 8px 8px 0px #111418; text-align: center; max-width: 80%; }
                                h1 { font-size: 24px; text-transform: uppercase; margin-bottom: 8px; }
                                p { font-size: 14px; font-weight: bold; }
                            </style>
                        </head>
                        <body>
                            <div class="box">
                                <h1>SYSTEM HALTED</h1>
                                <p>Invalid or expired token.</p>
                            </div>
                        </body>
                        </html>
                    """.trimIndent()
                    ResponseEntity.status(HttpStatus.UNPROCESSABLE_ENTITY).body(errorHtml)
                }
            )
        } catch (e: Exception) {
            ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("<h1>CORE ERROR</h1>")
        }
    }


    @Operation(
        summary = "Kirim ulang email verifikasi",
        description = "Memancarkan kembali token tautan verifikasi baru ke kotak surat pengguna terdaftar."
    )
    @ApiResponses(
        ApiResponse(responseCode = "200", description = "Email pemicu berhasil terkirim",
            content = [Content(mediaType = "application/json", schema = Schema(implementation = ResendVerificationResponse::class))]),
        ApiResponse(responseCode = "422", description = "Akun sudah berstatus terverifikasi sebelumnya",
            content = [Content(mediaType = "application/json", schema = Schema(implementation = ErrorDetail::class))])
    )
    @PostMapping("/resend")
    fun resendVerification(@Valid @RequestBody request: ResendVerificationRequest): ResponseEntity<Any> {
        return try {
            val userResult = authService.getUserByEmail(request.email)
            userResult.fold(
                onSuccess = { user ->
                    if (user.emailVerifiedAt != null) {
                        val errorResponse = createErrorResponse(
                            type = "https://animaunity.id/errors/email-already-verified",
                            title = "Email Already Verified",
                            status = 422,
                            detail = "Email sudah terverifikasi",
                            instance = "/api/v1/auth/email/resend"
                        )
                        return ResponseEntity.status(HttpStatus.UNPROCESSABLE_ENTITY).body(errorResponse)
                    }
                    val sendResult = emailVerificationService.sendVerificationEmail(user)
                    sendResult.fold(
                        onSuccess = {
                            val response = ResendVerificationResponse(
                                data = ResendData(expiresIn = 3600),
                                meta = MetaResponse(
                                    timestamp = emailVerificationService.getCurrentTimestamp(),
                                    version = "1.0"
                                )
                            )
                            ResponseEntity.ok(response)
                        },
                        onFailure = { error ->
                            val errorResponse = createErrorResponse(
                                type = "https://animaunity.id/errors/send-failed",
                                title = "Failed to Send Email",
                                status = 500,
                                detail = error.message ?: "Gagal mengirim email verifikasi",
                                instance = "/api/v1/auth/email/resend"
                            )
                            ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(errorResponse)
                        }
                    )
                },
                onFailure = { 
                    val response = ResendVerificationResponse(
                        data = ResendData(expiresIn = 3600),
                        meta = MetaResponse(
                            timestamp = emailVerificationService.getCurrentTimestamp(),
                            version = "1.0"
                        )
                    )
                    ResponseEntity.ok(response)
                }
            )
        } catch (e: Exception) {
            val errorResponse = createErrorResponse(
                type = "https://animaunity.id/errors/internal-error",
                title = "Internal Server Error",
                status = 500,
                detail = e.message ?: "Internal server error",
                instance = "/api/v1/auth/email/resend"
            )
            ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(errorResponse)
        }
    }

    @Operation(
        summary = "Periksa status verifikasi email (Public Polling)",
        description = "Mengecek status verifikasi berdasarkan parameter email tanpa JWT. Digunakan oleh frontend radar."
    )
    @GetMapping("/check")
    fun checkVerificationStatusPublic(@RequestParam("email") email: String): ResponseEntity<Any> {
        return try {
            val result = authService.getUserByEmail(email)
            result.fold(
                onSuccess = { user ->
                    val isVerified = user.emailVerifiedAt != null
                    val response = EmailVerificationResponse(
                        data = mapOf(
                            "verified" to isVerified,
                            "email_verified_at" to user.emailVerifiedAt
                        ),
                        meta = MetaResponse(
                            timestamp = LocalDateTime.now().format(DateTimeFormatter.ISO_DATE_TIME),
                            version = "1.0"
                        )
                    )
                    ResponseEntity.ok(response)
                },
                onFailure = { error ->
                    val errorResponse = createErrorResponse(
                        type = "https://animaunity.id/errors/user-not-found",
                        title = "User Not Found",
                        status = 404,
                        detail = error.message ?: "User tidak ditemukan",
                        instance = "/api/v1/auth/email/check"
                    )
                    ResponseEntity.status(HttpStatus.NOT_FOUND).body(errorResponse)
                }
            )
        } catch (e: Exception) {
            val errorResponse = createErrorResponse(
                type = "https://animaunity.id/errors/internal-error",
                title = "Internal Error",
                status = 500,
                detail = e.message ?: "Server error",
                instance = "/api/v1/auth/email/check"
            )
            ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(errorResponse)
        }
    }

    @Operation(
        summary = "Periksa status verifikasi email akun (JWT Auth)",
        description = "Mengecek keabsahan stempel waktu verifikasi pengguna login.",
        security = [SecurityRequirement(name = "bearerAuth")]
    )
    @ApiResponses(
        ApiResponse(responseCode = "200", description = "Data status diambil",
            content = [Content(mediaType = "application/json", schema = Schema(implementation = EmailVerificationResponse::class))]),
        ApiResponse(responseCode = "401", description = "Sesi JWT tidak valid",
            content = [Content(mediaType = "application/json", schema = Schema(implementation = ErrorDetail::class))])
    )
    @GetMapping("/status")
    fun getVerificationStatus(authentication: Authentication): ResponseEntity<Any> {
        return try {
            val userId = UUID.fromString(authentication.principal.toString())
            val result = authService.getCurrentUser(userId)
            result.fold(
                onSuccess = { user ->
                    val isVerified = user.emailVerifiedAt != null
                    val response = EmailVerificationResponse(
                        data = mapOf(
                            "verified" to isVerified,
                            "email_verified_at" to user.emailVerifiedAt
                        ),
                        meta = MetaResponse(
                            timestamp = LocalDateTime.now().format(DateTimeFormatter.ISO_DATE_TIME),
                            version = "1.0"
                        )
                    )
                    ResponseEntity.ok(response)
                },
                onFailure = { error ->
                    val errorResponse = createErrorResponse(
                        type = "https://animaunity.id/errors/user-not-found",
                        title = "User Not Found",
                        status = 404,
                        detail = error.message ?: "User tidak ditemukan",
                        instance = "/api/v1/auth/email/status"
                    )
                    ResponseEntity.status(HttpStatus.NOT_FOUND).body(errorResponse)
                }
            )
        } catch (e: Exception) {
            val errorResponse = createErrorResponse(
                type = "https://animaunity.id/errors/unauthorized",
                title = "Unauthorized",
                status = 401,
                detail = "Authentication required",
                instance = "/api/v1/auth/email/status"
            )
            ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(errorResponse)
        }
    }

    private fun createErrorResponse(
        type: String,
        title: String,
        status: Int,
        detail: String,
        instance: String
    ): ErrorDetail {
        return ErrorDetail(type, title, status, detail, instance)
    }
}
