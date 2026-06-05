package com.animaunity.animaunity.features.shelter.controller

import com.animaunity.animaunity.dto.ErrorResponse
import com.animaunity.animaunity.features.shelter.service.ShelterService
import com.animaunity.animaunity.model.User
import io.swagger.v3.oas.annotations.Operation
import io.swagger.v3.oas.annotations.security.SecurityRequirement
import io.swagger.v3.oas.annotations.tags.Tag
import org.springframework.http.HttpStatus
import org.springframework.http.ResponseEntity
import org.springframework.security.core.context.SecurityContextHolder
import org.springframework.web.bind.annotation.*

@Tag(name = "🏢 Shelter Management")
@RestController
@RequestMapping("/api/v1/shelters")
class ShelterController(
    private val shelterService: ShelterService
) {
    @PostMapping("/register")
    @Operation(summary = "Mendaftarkan profil kemitraan shelter baru", security = [SecurityRequirement(name = "bearerAuth")])
    fun registerShelter(
        @RequestBody body: Map<String, String>
    ): ResponseEntity<Any> {
        return try {
            val authentication = SecurityContextHolder.getContext().authentication
            val currentUser = authentication.principal as? User 
                ?: return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(ErrorResponse("Sesi tidak valid"))

            val name = body["name"] ?: ""
            val address = body["address"] ?: ""
            val city = body["city"] ?: ""
            val phone = body["phone"] ?: ""
            val legalDocumentUrl = body["legalDocumentUrl"] ?: ""

            val result = shelterService.registerShelter(name, address, city, phone, legalDocumentUrl, currentUser)

            result.fold(
                onSuccess = { 
                    // Menggunakan format map standar yang aman tapi merepresentasikan amplop respons
                    ResponseEntity.status(HttpStatus.CREATED).body(mapOf(
                        "status" to "success",
                        "message" to "Berkas pendaftaran shelter berhasil dikirim ke tim admin",
                        "data" to it
                    )) 
                },
                onFailure = { ResponseEntity.status(HttpStatus.UNPROCESSABLE_ENTITY).body(ErrorResponse(it.message ?: "Failed")) }
            )
        } catch (e: Exception) {
            ResponseEntity.status(HttpStatus.UNPROCESSABLE_ENTITY).body(ErrorResponse(e.message ?: "Failed"))
        }
    }
}
