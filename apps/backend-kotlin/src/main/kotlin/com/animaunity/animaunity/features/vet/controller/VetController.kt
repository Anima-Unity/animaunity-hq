package com.animaunity.animaunity.features.vet.controller

import com.animaunity.animaunity.features.vet.dto.*
import com.animaunity.animaunity.features.vet.service.VetService
import com.animaunity.animaunity.model.User
import io.swagger.v3.oas.annotations.Operation
import io.swagger.v3.oas.annotations.security.SecurityRequirement
import io.swagger.v3.oas.annotations.tags.Tag
import jakarta.validation.Valid
import org.springframework.http.MediaType
import org.springframework.http.ResponseEntity
import org.springframework.security.access.prepost.PreAuthorize
import org.springframework.security.core.annotation.AuthenticationPrincipal
import org.springframework.web.bind.annotation.*
import org.springframework.web.multipart.MultipartFile
import java.util.UUID

@RestController
@RequestMapping("/api/v1/vets")
@Tag(name = "Vet & Clinic", description = "Manajemen Klinik & Layanan Dokter Hewan")
class VetController(
    private val vetService: VetService
) {

    @GetMapping
    @Operation(summary = "Mengambil daftar klinik hewan publik (Terverifikasi)")
    fun getClinics(
        @RequestParam(required = false) lat: Double?,
        @RequestParam(required = false) lon: Double?,
        @RequestParam(required = false) search: String?,
        @RequestParam(required = false) city: String?
    ): ResponseEntity<List<VetClinicDto>> {
        return ResponseEntity.ok(vetService.getClinics(lat, lon, search, city))
    }

    @PostMapping("/clinics")
    @PreAuthorize("hasAnyAuthority('DOCTOR', 'ROLE_DOCTOR', 'ADMIN', 'ROLE_ADMIN', 'SUPERADMIN', 'ROLE_SUPERADMIN')")
    @Operation(summary = "Mendaftarkan fasyankes klinik baru", security = [SecurityRequirement(name = "bearerAuth")])
    fun createClinic(
        @AuthenticationPrincipal currentUser: User,
        @Valid @RequestBody dto: CreateVetClinicDto
    ): ResponseEntity<Any> {
        val result = vetService.createClinic(currentUser, dto)
        return result.fold(
            onSuccess = { ResponseEntity.ok(it) },
            onFailure = { ResponseEntity.badRequest().body(mapOf("error" to (it.message ?: "Gagal membuat klinik"))) }
        )
    }

    @PatchMapping("/clinics/{clinicId}/verify")
    @PreAuthorize("hasAnyAuthority('ADMIN', 'ROLE_ADMIN', 'SUPERADMIN', 'ROLE_SUPERADMIN')")
    @Operation(summary = "Verifikasi / Un-verifikasi Fasyankes Klinik oleh Admin", security = [SecurityRequirement(name = "bearerAuth")])
    fun verifyClinic(
        @PathVariable clinicId: UUID,
        @RequestParam verified: Boolean
    ): ResponseEntity<Any> {
        val result = vetService.verifyClinic(clinicId, verified)
        return result.fold(
            onSuccess = { ResponseEntity.ok(it) },
            onFailure = { ResponseEntity.badRequest().body(mapOf("error" to (it.message ?: "Gagal memperbarui status verifikasi klinik"))) }
        )
    }

    @GetMapping("/admin/clinics")
    @PreAuthorize("hasAnyAuthority('ADMIN', 'ROLE_ADMIN', 'SUPERADMIN', 'ROLE_SUPERADMIN')")
    @Operation(summary = "Mengambil seluruh klinik hewan untuk audit admin", security = [SecurityRequirement(name = "bearerAuth")])
    fun getAllClinicsForAdmin(
        @RequestParam(required = false) status: String?
    ): ResponseEntity<Any> {
        return ResponseEntity.ok(vetService.getAllClinicsForAdmin(status))
    }

    @GetMapping("/admin/doctors")
    @PreAuthorize("hasAnyAuthority('ADMIN', 'ROLE_ADMIN', 'SUPERADMIN', 'ROLE_SUPERADMIN')")
    @Operation(summary = "Mengambil semua dokter hewan dengan filter status untuk audit admin", security = [SecurityRequirement(name = "bearerAuth")])
    fun getAllDoctorsForAdmin(
        @RequestParam(required = false) status: String?
    ): ResponseEntity<Any> {
        return ResponseEntity.ok(vetService.getAllDoctors(status))
    }

    @PatchMapping("/admin/doctors/{doctorId}/verify")
    @PreAuthorize("hasAnyAuthority('ADMIN', 'ROLE_ADMIN', 'SUPERADMIN', 'ROLE_SUPERADMIN')")
    @Operation(summary = "Audit & Verifikasi / Penolakan SIP dokter hewan oleh Admin", security = [SecurityRequirement(name = "bearerAuth")])
    fun verifyDoctor(
        @AuthenticationPrincipal currentUser: User,
        @PathVariable doctorId: UUID,
        @Valid @RequestBody dto: VerifyDoctorDto
    ): ResponseEntity<Any> {
        val result = vetService.verifyDoctor(currentUser, doctorId, dto)
        return result.fold(
            onSuccess = { ResponseEntity.ok(it) },
            onFailure = { ResponseEntity.badRequest().body(mapOf("error" to (it.message ?: "Gagal memproses verifikasi dokter"))) }
        )
    }

    @PostMapping("/doctors/register")
    @PreAuthorize("hasAnyAuthority('DOCTOR', 'ROLE_DOCTOR')")
    @Operation(summary = "Onboarding pendaftaran dokter hewan & pengajuan SIP", security = [SecurityRequirement(name = "bearerAuth")])
    fun registerDoctor(
        @AuthenticationPrincipal currentUser: User,
        @Valid @RequestBody dto: DoctorProfileRegisterDto
    ): ResponseEntity<Any> {
        val result = vetService.registerDoctor(currentUser, dto)
        return result.fold(
            onSuccess = { ResponseEntity.ok(it) },
            onFailure = { ResponseEntity.badRequest().body(mapOf("error" to (it.message ?: "Gagal mendaftarkan profil dokter"))) }
        )
    }

    @PostMapping("/doctors/sip-document", consumes = [MediaType.MULTIPART_FORM_DATA_VALUE])
    @PreAuthorize("hasAnyAuthority('DOCTOR', 'ROLE_DOCTOR')")
    @Operation(summary = "Upload berkas SIP (PDF/Gambar) dokter hewan", security = [SecurityRequirement(name = "bearerAuth")])
    fun uploadSipDocument(
        @AuthenticationPrincipal currentUser: User,
        @RequestParam("file") file: MultipartFile
    ): ResponseEntity<Any> {
        val result = vetService.uploadSipDocument(currentUser, file)
        return result.fold(
            onSuccess = { ResponseEntity.ok(mapOf("sipDocumentUrl" to it)) },
            onFailure = { ResponseEntity.badRequest().body(mapOf("error" to (it.message ?: "Gagal mengunggah berkas SIP"))) }
        )
    }
}
