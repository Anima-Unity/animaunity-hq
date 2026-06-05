package com.animaunity.animaunity.features.shelter.controller

import com.animaunity.animaunity.dto.ErrorResponse
import com.animaunity.animaunity.features.shelter.dto.ShelterRegisterDto
import com.animaunity.animaunity.features.shelter.dto.ShelterResponseDto
import com.animaunity.animaunity.features.shelter.service.ShelterService
import com.animaunity.animaunity.model.User
import io.swagger.v3.oas.annotations.Operation
import io.swagger.v3.oas.annotations.media.Content
import io.swagger.v3.oas.annotations.media.Schema
import io.swagger.v3.oas.annotations.responses.ApiResponse
import io.swagger.v3.oas.annotations.responses.ApiResponses
import io.swagger.v3.oas.annotations.security.SecurityRequirement
import io.swagger.v3.oas.annotations.tags.Tag
import jakarta.validation.Valid
import org.springframework.http.HttpStatus
import org.springframework.http.ResponseEntity
import org.springframework.security.core.context.SecurityContextHolder
import org.springframework.web.bind.annotation.PostMapping
import org.springframework.web.bind.annotation.RequestBody
import org.springframework.web.bind.annotation.RequestMapping
import org.springframework.web.bind.annotation.RestController

@Tag(name = "🏠 Shelter Management", description = "API Endpoint untuk mengelola entitas shelter penampungan (Pendaftaran Mitra Baru)")
@RestController
@RequestMapping("/api/v1/shelters")
class ShelterController(
    private val shelterService: ShelterService
) {

    @Operation(
        summary = "Mengajukan pendaftaran shelter baru",
        description = "Menerima berkas aplikasi legalitas dan profil shelter untuk diajukan ke sistem. User yang melakukan request otomatis akan ditandai sebagai pemilik shelter.",
        security = [SecurityRequirement(name = "bearerAuth")]
    )
    @ApiResponses(
        ApiResponse(
            responseCode = "201",
            description = "Pendaftaran shelter berhasil diajukan dan masuk antrean moderasi",
            content = [Content(mediaType = "application/json", schema = Schema(implementation = ShelterResponseDto::class))]
        ),
        ApiResponse(
            responseCode = "422",
            description = "Validasi data input gagal, aturan bisnis dilanggar, atau data konflik",
            content = [Content(mediaType = "application/json", schema = Schema(implementation = ErrorResponse::class))]
        )
    )
    @PostMapping("/register")
    fun register(
        @Valid @RequestBody dto: ShelterRegisterDto
    ): ResponseEntity<Any> {
        return try {
            val authentication = SecurityContextHolder.getContext().authentication
            val currentUser = authentication.principal as? User 
                ?: return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(ErrorResponse("Sesi Anda tidak valid atau telah berakhir"))

            val result = shelterService.registerShelter(currentUser, dto)
            
            result.fold(
                onSuccess = { responseDto ->
                    ResponseEntity.status(HttpStatus.CREATED).body(responseDto)
                },
                onFailure = { error ->
                    ResponseEntity.status(HttpStatus.UNPROCESSABLE_ENTITY)
                        .body(ErrorResponse(error.message ?: "Registration failed"))
                }
            )
        } catch (e: Exception) {
            ResponseEntity.status(HttpStatus.UNPROCESSABLE_ENTITY)
                .body(ErrorResponse(e.message ?: "Registration failed"))
        }
    }
}
