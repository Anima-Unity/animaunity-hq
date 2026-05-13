package com.animaunity.animaunity.controller

import com.animaunity.animaunity.dto.*
import com.animaunity.animaunity.service.AuthService
import jakarta.validation.Valid
import org.springframework.http.HttpStatus
import org.springframework.http.ResponseEntity
import org.springframework.security.core.Authentication
import org.springframework.web.bind.annotation.*
import java.util.UUID

@RestController
@RequestMapping("/api/v1/auth")
class AuthController(
    private val authService: AuthService
) {

    @PostMapping("/register")
    fun register(@Valid @RequestBody request: RegisterRequest): ResponseEntity<Any> {
        return try {
            val result = authService.register(request)
            result.fold(
                onSuccess = { ResponseEntity.ok(it) },
                onFailure = { 
                    ResponseEntity.status(HttpStatus.UNPROCESSABLE_ENTITY)
                        .body(ErrorResponse(it.message ?: "Registration failed"))
                }
            )
        } catch (e: Exception) {
            ResponseEntity.status(HttpStatus.UNPROCESSABLE_ENTITY)
                .body(ErrorResponse(e.message ?: "Registration failed"))
        }
    }

    @PostMapping("/login")
    fun login(@Valid @RequestBody request: LoginRequest): ResponseEntity<Any> {
        return try {
            val result = authService.login(request)
            result.fold(
                onSuccess = { ResponseEntity.ok(it) },
                onFailure = {
                    ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                        .body(ErrorResponse(it.message ?: "Invalid credentials"))
                }
            )
        } catch (e: Exception) {
            ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                .body(ErrorResponse(e.message ?: "Login failed"))
        }
    }

    @GetMapping("/me")
    fun getCurrentUser(authentication: Authentication): ResponseEntity<Any> {
        return try {
            val userId = UUID.fromString(authentication.principal.toString())
            val result = authService.getCurrentUser(userId)
            result.fold(
                onSuccess = { ResponseEntity.ok(mapOf("user" to it)) },
                onFailure = {
                    ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                        .body(ErrorResponse(it.message ?: "Unauthorized"))
                }
            )
        } catch (e: Exception) {
            ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                .body(ErrorResponse("Unauthorized"))
        }
    }

    @PostMapping("/logout")
    fun logout(): ResponseEntity<Map<String, String>> {
        // Stateless - JWT tidak perlu server-side revoke
        return ResponseEntity.ok(mapOf("message" to "Logged out successfully"))
    }
}