// Path: apps/backend-kotlin/src/main/kotlin/com/animaunity/animaunity/features/shelter/controller/ShelterController.kt
package com.animaunity.animaunity.features.shelter.controller

import com.animaunity.animaunity.dto.ErrorResponse
import com.animaunity.animaunity.features.shelter.dto.ShelterRegisterDto
import com.animaunity.animaunity.features.shelter.dto.ShelterResponseDto
import com.animaunity.animaunity.features.shelter.service.ShelterService
import com.animaunity.animaunity.repository.UserRepository
import io.swagger.v3.oas.annotations.Operation
import io.swagger.v3.oas.annotations.security.SecurityRequirement
import io.swagger.v3.oas.annotations.tags.Tag
import jakarta.validation.Valid
import org.springframework.http.HttpStatus
import org.springframework.http.ResponseEntity
import org.springframework.security.core.context.SecurityContextHolder
import org.springframework.web.bind.annotation.*
import java.util.UUID

@Tag(name = "🏢 Shelter Management")
@RestController
@RequestMapping("/api/v1/shelters")
class ShelterController(
    private val shelterService: ShelterService,
    private val userRepository: UserRepository
) {
    @PostMapping("/register")
    @Operation(summary = "Mendaftarkan profil kemitraan shelter baru", security = [SecurityRequirement(name = "bearerAuth")])
    fun registerShelter(
        @Valid @RequestBody dto: ShelterRegisterDto // 🟢 Mengaktifkan DTO & Validasi Framework
    ): ResponseEntity<Any> {
        return try {
            val authentication = SecurityContextHolder.getContext().authentication
            
            // Ambil ID User dari Token Principal berbentuk String
            val userIdStr = authentication.principal as? String
                ?: return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(ErrorResponse("Sesi tidak valid"))

            // Resolusi String UUID ke Objek Entitas User
            val currentUser = userRepository.findById(UUID.fromString(userIdStr)).orElse(null)
                ?: return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(ErrorResponse("Pengguna tidak ditemukan"))

            val result = shelterService.registerShelter(dto, currentUser)

            result.fold(
                onSuccess = { shelter ->
                    // 🟢 Petakan Entitas ke DTO Keluar untuk mengamankan serialisasi JSON
                    val responseData = ShelterResponseDto(
                        id = shelter.id ?: UUID.randomUUID(),
                        userId = currentUser.id ?: UUID.randomUUID(),
                        name = shelter.name,
                        slug = shelter.slug,
                        email = shelter.email,
                        phone = shelter.phone,
                        address = shelter.address,
                        city = shelter.city,
                        country = shelter.country,
                        legalDocumentUrl = shelter.legalDocumentUrl,
                        isVerified = shelter.isVerified
                    )

                    ResponseEntity.status(HttpStatus.CREATED).body(mapOf(
                        "status" to "success",
                        "message" to "Berkas pendaftaran shelter berhasil dikirim ke tim admin",
                        "data" to responseData
                    ))
                },
                onFailure = { 
                    ResponseEntity.status(HttpStatus.UNPROCESSABLE_ENTITY).body(ErrorResponse(it.message ?: "Failed")) 
                }
            )
        } catch (e: Exception) {
            ResponseEntity.status(HttpStatus.UNPROCESSABLE_ENTITY).body(ErrorResponse(e.message ?: "Failed"))
        }
    }
}
