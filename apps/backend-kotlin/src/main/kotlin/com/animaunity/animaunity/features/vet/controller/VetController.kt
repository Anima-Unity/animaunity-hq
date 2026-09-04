package com.animaunity.animaunity.features.vet.controller

import com.animaunity.animaunity.dto.ErrorResponse
import com.animaunity.animaunity.features.vet.dto.*
import com.animaunity.animaunity.features.vet.service.VetService
import com.animaunity.animaunity.model.User
import com.animaunity.animaunity.repository.UserRepository
import io.swagger.v3.oas.annotations.Operation
import io.swagger.v3.oas.annotations.security.SecurityRequirement
import io.swagger.v3.oas.annotations.tags.Tag
import jakarta.validation.Valid
import org.springframework.http.HttpStatus
import org.springframework.http.MediaType
import org.springframework.http.ResponseEntity
import org.springframework.security.access.prepost.PreAuthorize
import org.springframework.security.core.context.SecurityContextHolder
import org.springframework.web.bind.annotation.*
import org.springframework.security.core.annotation.AuthenticationPrincipal
import org.springframework.web.multipart.MultipartFile
import java.util.UUID

@Tag(name = "🩺 Vet Clinic & Doctor Directory", description = "Direktori klinik terverifikasi, verifikasi dokter SIP, jadwal praktik, reservasi janji temu, ulasan rating, dan penerbitan rekam medis")
@RestController
@RequestMapping("/api/v1/vets")
class VetController(
    private val vetService: VetService,
    private val userRepository: UserRepository
) {

    @GetMapping
    @Operation(summary = "Pencarian direktori klinik hewan terverifikasi dan kalkulasi lokasi terdekat")
    fun getClinics(
        @RequestParam(required = false) lat: Double?,
        @RequestParam(required = false) lon: Double?,
        @RequestParam(required = false) search: String?,
        @RequestParam(required = false) city: String?
    ): ResponseEntity<Any> {
        return ResponseEntity.ok(vetService.getClinics(lat, lon, search, city))
    }

    @PostMapping
    @Operation(summary = "Mendaftarkan profil klinik hewan baru (Memerlukan Lead Doctor ID atau SIP)", security = [SecurityRequirement(name = "bearerAuth")])
    fun createClinic(@Valid @RequestBody dto: CreateVetClinicDto): ResponseEntity<Any> {
        val user = resolveCurrentUser()
            ?: return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(ErrorResponse("Sesi Anda tidak valid"))

        val result = vetService.createClinic(user, dto)
        return result.fold(
            onSuccess = { ResponseEntity.status(HttpStatus.CREATED).body(it) },
            onFailure = { ResponseEntity.unprocessableEntity().body(ErrorResponse(it.message ?: "Gagal registrasi klinik")) }
        )
    }

    @GetMapping("/clinics/{clinicId}")
    @Operation(summary = "Melihat detail spesifik profil fasyankes hewan berdasarkan ID")
    fun getClinicById(@PathVariable clinicId: UUID): ResponseEntity<Any> {
        return vetService.getClinicById(clinicId).fold(
            onSuccess = { ResponseEntity.ok(it) },
            onFailure = { ResponseEntity.status(HttpStatus.NOT_FOUND).body(ErrorResponse(it.message ?: "Klinik tidak ditemukan")) }
        )
    }

    @PostMapping("/clinics/{clinicId}/image", consumes = ["multipart/form-data"])
    @Operation(summary = "Upload logo / foto thumbnail klinik", security = [SecurityRequirement(name = "bearerAuth")])
    fun uploadClinicLogo(
        @PathVariable clinicId: UUID,
        @RequestParam("file") file: MultipartFile
    ): ResponseEntity<Any> {
        val user = resolveCurrentUser()
            ?: return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(ErrorResponse("Sesi Anda tidak valid"))

        val result = vetService.uploadClinicLogo(user, clinicId, file)
        return result.fold(
            onSuccess = { ResponseEntity.ok(it) },
            onFailure = { ResponseEntity.badRequest().body(ErrorResponse(it.message ?: "Gagal upload logo klinik")) }
        )
    }

    @PostMapping("/clinics/{clinicId}/banner", consumes = ["multipart/form-data"])
    @Operation(summary = "Upload banner cover fasyankes landscape", security = [SecurityRequirement(name = "bearerAuth")])
    fun uploadClinicBanner(
        @PathVariable clinicId: UUID,
        @RequestParam("file") file: MultipartFile
    ): ResponseEntity<Any> {
        val user = resolveCurrentUser()
            ?: return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(ErrorResponse("Sesi Anda tidak valid"))

        val result = vetService.uploadClinicBanner(user, clinicId, file)
        return result.fold(
            onSuccess = { ResponseEntity.ok(it) },
            onFailure = { ResponseEntity.badRequest().body(ErrorResponse(it.message ?: "Gagal upload banner fasyankes")) }
        )
    }

    @PutMapping("/clinics/{clinicId}")
    @Operation(summary = "Perbarui profil informasi dan foto / banner fasyankes hewan", security = [SecurityRequirement(name = "bearerAuth")])
    fun updateClinic(
        @PathVariable clinicId: UUID,
        @RequestBody dto: UpdateVetClinicDto
    ): ResponseEntity<Any> {
        val user = resolveCurrentUser()
            ?: return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(ErrorResponse("Sesi Anda tidak valid"))

        val result = vetService.updateClinic(user, clinicId, dto)
        return result.fold(
            onSuccess = { ResponseEntity.ok(it) },
            onFailure = { ResponseEntity.badRequest().body(ErrorResponse(it.message ?: "Gagal memperbarui fasyankes")) }
        )
    }

    @PatchMapping("/clinics/{clinicId}/verify")
    @PreAuthorize("hasAnyRole('ADMIN', 'SUPERADMIN')")
    @Operation(summary = "Audit & Verifikasi fasyankes klinik hewan oleh Admin", security = [SecurityRequirement(name = "bearerAuth")])
    fun verifyClinic(
        @PathVariable clinicId: UUID,
        @RequestParam verified: Boolean
    ): ResponseEntity<Any> {
        val result = vetService.verifyClinic(clinicId, verified)
        return result.fold(
            onSuccess = { ResponseEntity.ok(it) },
            onFailure = { ResponseEntity.badRequest().body(ErrorResponse(it.message ?: "Gagal memperbarui status verifikasi klinik")) }
        )
    }

    @GetMapping("/admin/clinics")
    @PreAuthorize("hasAnyRole('ADMIN', 'SUPERADMIN')")
    @Operation(summary = "Mengambil seluruh klinik hewan untuk audit admin", security = [SecurityRequirement(name = "bearerAuth")])
    fun getAllClinicsForAdmin(
        @RequestParam(required = false) status: String?
    ): ResponseEntity<Any> {
        return ResponseEntity.ok(vetService.getAllClinicsForAdmin(status))
    }

    @GetMapping("/admin/doctors")
    @PreAuthorize("hasAnyRole('ADMIN', 'SUPERADMIN')")
    @Operation(summary = "Mengambil semua dokter hewan dengan filter status untuk audit admin", security = [SecurityRequirement(name = "bearerAuth")])
    fun getAllDoctorsForAdmin(
        @RequestParam(required = false) status: String?
    ): ResponseEntity<Any> {
        return ResponseEntity.ok(vetService.getAllDoctors(status))
    }

    @PatchMapping("/admin/doctors/{doctorId}/verify")
    @PreAuthorize("hasAnyRole('ADMIN', 'SUPERADMIN')")
    @Operation(summary = "Audit & Verifikasi / Penolakan SIP dokter hewan oleh Admin", security = [SecurityRequirement(name = "bearerAuth")])
    fun verifyDoctor(
        @PathVariable doctorId: UUID,
        @Valid @RequestBody dto: VerifyDoctorDto
    ): ResponseEntity<Any> {
        val user = resolveCurrentUser()
            ?: return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(ErrorResponse("Sesi Anda tidak valid"))

        val result = vetService.verifyDoctor(user, doctorId, dto)
        return result.fold(
            onSuccess = { ResponseEntity.ok(it) },
            onFailure = { ResponseEntity.unprocessableEntity().body(ErrorResponse(it.message ?: "Gagal memverifikasi dokter")) }
        )
    }

    @GetMapping("/clinics/{clinicId}/doctors")
    @Operation(summary = "Melihat daftar dokter hewan terverifikasi di klinik tertentu")
    fun getDoctorsByClinic(@PathVariable clinicId: UUID): ResponseEntity<Any> {
        return ResponseEntity.ok(vetService.getDoctorsByClinic(clinicId))
    }

    @PostMapping("/clinics/{clinicId}/doctors")
    @Operation(summary = "Menambahkan dokter terverifikasi ke dalam klinik (Maksimal 2 dokter per klinik)", security = [SecurityRequirement(name = "bearerAuth")])
    fun addDoctorToClinic(
        @PathVariable clinicId: UUID,
        @RequestParam doctorId: UUID
    ): ResponseEntity<Any> {
        val user = resolveCurrentUser()
            ?: return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(ErrorResponse("Sesi Anda tidak valid"))

        val result = vetService.addDoctorToClinic(user, clinicId, doctorId)
        return result.fold(
            onSuccess = { ResponseEntity.ok(it) },
            onFailure = { ResponseEntity.unprocessableEntity().body(ErrorResponse(it.message ?: "Gagal menambahkan dokter ke klinik")) }
        )
    }

    @DeleteMapping("/clinics/{clinicId}/doctors/{doctorId}")
    @Operation(summary = "Melepaskan dokter rekanan dari fasyankes klinik", security = [SecurityRequirement(name = "bearerAuth")])
    fun removeDoctorFromClinic(
        @PathVariable clinicId: UUID,
        @PathVariable doctorId: UUID
    ): ResponseEntity<Any> {
        val user = resolveCurrentUser()
            ?: return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(ErrorResponse("Sesi Anda tidak valid"))

        val result = vetService.removeDoctorFromClinic(user, clinicId, doctorId)
        return result.fold(
            onSuccess = { ResponseEntity.noContent().build() },
            onFailure = { ResponseEntity.unprocessableEntity().body(ErrorResponse(it.message ?: "Gagal menghapus dokter dari klinik")) }
        )
    }

    @PatchMapping("/clinics/{clinicId}/lead-doctor")
    @Operation(summary = "Serah terima / pergantian Dokter Penanggung Jawab (Lead Doctor) klinik", security = [SecurityRequirement(name = "bearerAuth")])
    fun handoverLeadDoctor(
        @PathVariable clinicId: UUID,
        @Valid @RequestBody dto: HandoverLeadDoctorDto
    ): ResponseEntity<Any> {
        val user = resolveCurrentUser()
            ?: return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(ErrorResponse("Sesi Anda tidak valid"))

        val result = vetService.handoverLeadDoctor(user, clinicId, dto)
        return result.fold(
            onSuccess = { ResponseEntity.ok(it) },
            onFailure = { ResponseEntity.unprocessableEntity().body(ErrorResponse(it.message ?: "Gagal melakukan serah terima penanggung jawab")) }
        )
    }

    @GetMapping("/doctors/{doctorId}/schedules")
    @Operation(summary = "Melihat jadwal praktik mingguan seorang dokter hewan")
    fun getDoctorSchedules(@PathVariable doctorId: UUID): ResponseEntity<Any> {
        val result = vetService.getDoctorSchedules(doctorId)
        return result.fold(
            onSuccess = { ResponseEntity.ok(it) },
            onFailure = { ResponseEntity.badRequest().body(ErrorResponse(it.message ?: "Gagal mengambil jadwal dokter")) }
        )
    }

    @PutMapping("/doctors/{doctorId}/schedules")
    @Operation(summary = "Memperbarui seluruh jadwal praktik mingguan dokter (Bulk Sync)", security = [SecurityRequirement(name = "bearerAuth")])
    fun updateDoctorSchedules(
        @PathVariable doctorId: UUID,
        @Valid @RequestBody dto: UpdateDoctorSchedulesDto
    ): ResponseEntity<Any> {
        val user = resolveCurrentUser()
            ?: return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(ErrorResponse("Sesi Anda tidak valid"))

        val result = vetService.updateDoctorSchedules(user, doctorId, dto.schedules)
        return result.fold(
            onSuccess = { ResponseEntity.ok(it) },
            onFailure = { ResponseEntity.unprocessableEntity().body(ErrorResponse(it.message ?: "Gagal memperbarui jadwal dokter")) }
        )
    }

    @PostMapping("/appointments")
    @Operation(summary = "Membuat reservasi janji temu konsultasi dokter hewan", security = [SecurityRequirement(name = "bearerAuth")])
    fun createAppointment(@Valid @RequestBody dto: BookingSubmissionDto): ResponseEntity<Any> {
        val user = resolveCurrentUser()
            ?: return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(ErrorResponse("Sesi Anda tidak valid"))

        val result = vetService.createAppointment(user, dto)
        return result.fold(
            onSuccess = { ResponseEntity.status(HttpStatus.CREATED).body(it) },
            onFailure = { ResponseEntity.unprocessableEntity().body(ErrorResponse(it.message ?: "Gagal membuat reservasi janji temu")) }
        )
    }

    @GetMapping("/appointments/me")
    @Operation(summary = "Melihat riwayat dan daftar janji temu milik Pet Owner yang sedang login", security = [SecurityRequirement(name = "bearerAuth")])
    fun getMyAppointments(): ResponseEntity<Any> {
        val user = resolveCurrentUser()
            ?: return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(ErrorResponse("Sesi Anda tidak valid"))

        return ResponseEntity.ok(vetService.getUserAppointments(user))
    }

    @GetMapping("/doctors/{doctorId}/appointments")
    @Operation(summary = "Melihat daftar janji temu pasien pada dokter tertentu (Dokter/Klinik/Admin)", security = [SecurityRequirement(name = "bearerAuth")])
    fun getDoctorAppointments(@PathVariable doctorId: UUID): ResponseEntity<Any> {
        val user = resolveCurrentUser()
            ?: return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(ErrorResponse("Sesi Anda tidak valid"))

        val result = vetService.getDoctorAppointments(user, doctorId)
        return result.fold(
            onSuccess = { ResponseEntity.ok(it) },
            onFailure = { ResponseEntity.badRequest().body(ErrorResponse(it.message ?: "Gagal mengambil daftar janji temu")) }
        )
    }

    @PatchMapping("/appointments/{appointmentId}/status")
    @Operation(summary = "Memperbarui status janji temu (CONFIRMED, CANCELLED, COMPLETED)", security = [SecurityRequirement(name = "bearerAuth")])
    fun updateAppointmentStatus(
        @PathVariable appointmentId: UUID,
        @Valid @RequestBody dto: UpdateAppointmentStatusDto
    ): ResponseEntity<Any> {
        val user = resolveCurrentUser()
            ?: return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(ErrorResponse("Sesi Anda tidak valid"))

        val result = vetService.updateAppointmentStatus(user, appointmentId, dto.status)
        return result.fold(
            onSuccess = { ResponseEntity.ok(it) },
            onFailure = { ResponseEntity.unprocessableEntity().body(ErrorResponse(it.message ?: "Gagal memperbarui status janji temu")) }
        )
    }

    @PostMapping("/reviews")
    @Operation(summary = "Memberikan ulasan dan rating pada fasyankes setelah janji temu selesai (COMPLETED)", security = [SecurityRequirement(name = "bearerAuth")])
    fun createReview(@Valid @RequestBody dto: CreateVetReviewDto): ResponseEntity<Any> {
        val user = resolveCurrentUser()
            ?: return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(ErrorResponse("Sesi Anda tidak valid"))

        val result = vetService.createReview(user, dto)
        return result.fold(
            onSuccess = { ResponseEntity.status(HttpStatus.CREATED).body(it) },
            onFailure = { ResponseEntity.unprocessableEntity().body(ErrorResponse(it.message ?: "Gagal mengirimkan ulasan")) }
        )
    }

    @GetMapping("/clinics/{clinicId}/reviews")
    @Operation(summary = "Melihat seluruh daftar ulasan dan rating dari suatu fasyankes klinik")
    fun getClinicReviews(@PathVariable clinicId: UUID): ResponseEntity<Any> {
        return ResponseEntity.ok(vetService.getClinicReviews(clinicId))
    }

    @PostMapping("/reviews/{reviewId}/reply")
    @Operation(summary = "Memberikan balasan dokter/fasyankes atas ulasan pasien", security = [SecurityRequirement(name = "bearerAuth")])
    fun replyReview(
        @PathVariable reviewId: UUID,
        @Valid @RequestBody dto: ReplyVetReviewDto
    ): ResponseEntity<Any> {
        val user = resolveCurrentUser()
            ?: return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(ErrorResponse("Sesi Anda tidak valid"))

        val result = vetService.replyReview(user, reviewId, dto)
        return result.fold(
            onSuccess = { ResponseEntity.ok(it) },
            onFailure = { ResponseEntity.status(HttpStatus.BAD_REQUEST).body(ErrorResponse(it.message ?: "Gagal membalas ulasan")) }
        )
    }

    @PostMapping("/appointments/{appointmentId}/medical-records")
    @Operation(summary = "Menerbitkan rekam medis resmi dari sesi konsultasi janji temu oleh dokter hewan", security = [SecurityRequirement(name = "bearerAuth")])
    fun createMedicalRecordFromAppointment(
        @PathVariable appointmentId: UUID,
        @Valid @RequestBody dto: DoctorCreateMedicalRecordDto
    ): ResponseEntity<Any> {
        val user = resolveCurrentUser()
            ?: return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(ErrorResponse("Sesi Anda tidak valid"))

        val result = vetService.createMedicalRecordFromAppointment(user, appointmentId, dto)
        return result.fold(
            onSuccess = { ResponseEntity.status(HttpStatus.CREATED).body(it) },
            onFailure = { ResponseEntity.unprocessableEntity().body(ErrorResponse(it.message ?: "Gagal membuat rekam medis")) }
        )
    }

    @PutMapping("/doctors/me")
    @Operation(summary = "Perbarui detail biodata dan informasi praktik profil dokter login", security = [SecurityRequirement(name = "bearerAuth")])
    fun updateMyDoctorProfile(@RequestBody dto: UpdateDoctorProfileDto): ResponseEntity<Any> {
        val user = resolveCurrentUser()
            ?: return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(ErrorResponse("Sesi Anda tidak valid"))

        return vetService.updateDoctorProfile(user, dto).fold(
            onSuccess = { ResponseEntity.ok(it) },
            onFailure = { ResponseEntity.badRequest().body(ErrorResponse(it.message ?: "Gagal memperbarui profil dokter")) }
        )
    }

    @PostMapping("/doctors/me/photo", consumes = ["multipart/form-data"])
    @Operation(summary = "Upload foto profil dokter hewan", security = [SecurityRequirement(name = "bearerAuth")])
    fun uploadMyDoctorPhoto(@RequestParam("file") file: MultipartFile): ResponseEntity<Any> {
        val user = resolveCurrentUser()
            ?: return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(ErrorResponse("Sesi Anda tidak valid"))

        return vetService.uploadDoctorPhoto(user, file).fold(
            onSuccess = { ResponseEntity.ok(it) },
            onFailure = { ResponseEntity.badRequest().body(ErrorResponse(it.message ?: "Gagal mengunggah foto profil dokter")) }
        )
    }

    @GetMapping("/doctors/me")
    @Operation(summary = "Ambil profil dokter yang sedang login", security = [SecurityRequirement(name = "bearerAuth")])
    fun getMyDoctorProfile(): ResponseEntity<Any> {
        val user = resolveCurrentUser()
            ?: return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(ErrorResponse("Sesi Anda tidak valid"))

        val result = vetService.getMyDoctorProfile(user)
        return result.fold(
            onSuccess = { ResponseEntity.ok(it) },
            onFailure = { ResponseEntity.status(HttpStatus.NOT_FOUND).body(ErrorResponse(it.message ?: "Profil dokter tidak ditemukan")) }
        )
    }

    @PostMapping("/doctors/register")
    @Operation(summary = "Pendaftaran profil dokter hewan (Raw JSON)", security = [SecurityRequirement(name = "bearerAuth")])
    fun registerDoctor(@Valid @RequestBody dto: DoctorProfileRegisterDto): ResponseEntity<Any> {
        val user = resolveCurrentUser()
            ?: return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(ErrorResponse("Sesi Anda tidak valid"))

        val result = vetService.registerDoctor(user, dto)
        return result.fold(
            onSuccess = { ResponseEntity.status(HttpStatus.CREATED).body(it) },
            onFailure = { ResponseEntity.unprocessableEntity().body(ErrorResponse(it.message ?: "Gagal registrasi dokter")) }
        )
    }

    @PostMapping("/doctors/sip-document", consumes = [MediaType.MULTIPART_FORM_DATA_VALUE])
    @Operation(summary = "Upload berkas fisik dokumen SIP dokter yang terdaftar (PDF/Gambar)", security = [SecurityRequirement(name = "bearerAuth")])
    fun uploadSipDocument(
        @RequestParam("file") file: MultipartFile
    ): ResponseEntity<Any> {
        val user = resolveCurrentUser()
            ?: return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(ErrorResponse("Sesi Anda tidak valid"))

        val result = vetService.uploadSipDocument(user, file)
        return result.fold(
            onSuccess = { ResponseEntity.ok(it) },
            onFailure = { ResponseEntity.unprocessableEntity().body(ErrorResponse(it.message ?: "Gagal upload SIP")) }
        )
    }

    private fun resolveCurrentUser(): User? {
        val authentication = SecurityContextHolder.getContext().authentication ?: return null
        val userIdStr = authentication.principal as? String ?: return null
        return try {
            userRepository.findById(UUID.fromString(userIdStr)).orElse(null)
        } catch (_: Exception) {
            null
        }
    }

    @GetMapping("/medical-records")
    @Operation(summary = "Mengambil seluruh daftar rekam medis yang diterbitkan oleh dokter yang login", security = [SecurityRequirement(name = "bearerAuth")])
    fun getMyIssuedMedicalRecords(): ResponseEntity<Any> {
        val user = resolveCurrentUser()
            ?: return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(ErrorResponse("Sesi Anda tidak valid"))

        val result = vetService.getDoctorMedicalRecords(user)
        return if (result.isSuccess) {
            ResponseEntity.ok(result.getOrNull())
        } else {
            ResponseEntity.status(HttpStatus.BAD_REQUEST).body(mapOf("error" to result.exceptionOrNull()?.message))
        }
    }

}
