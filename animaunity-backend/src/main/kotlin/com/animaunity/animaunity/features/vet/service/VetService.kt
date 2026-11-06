package com.animaunity.animaunity.features.vet.service

import com.animaunity.animaunity.features.notification.service.NotificationService
import com.animaunity.animaunity.features.pet.dto.MedicalRecordResponseDto
import com.animaunity.animaunity.features.pet.model.PetMedicalRecord
import com.animaunity.animaunity.features.pet.repository.PetMedicalRecordRepository
import com.animaunity.animaunity.features.pet.repository.PetRepository
import com.animaunity.animaunity.features.vet.dto.*
import com.animaunity.animaunity.features.vet.model.Appointment
import com.animaunity.animaunity.features.vet.model.DoctorProfile
import com.animaunity.animaunity.features.vet.model.DoctorSchedule
import com.animaunity.animaunity.features.vet.model.VetClinic
import com.animaunity.animaunity.features.vet.model.VetReview
import com.animaunity.animaunity.features.vet.repository.AppointmentRepository
import com.animaunity.animaunity.features.vet.repository.DoctorProfileRepository
import com.animaunity.animaunity.features.vet.repository.DoctorScheduleRepository
import com.animaunity.animaunity.features.vet.repository.VetClinicRepository
import com.animaunity.animaunity.features.vet.repository.VetReviewRepository
import com.animaunity.animaunity.repository.UserRepository
import com.animaunity.animaunity.model.User
import com.animaunity.animaunity.service.AuditService
import com.animaunity.animaunity.service.StorageService
import java.time.OffsetDateTime
import java.time.ZoneOffset
import org.springframework.dao.DataIntegrityViolationException
import org.springframework.stereotype.Service
import org.springframework.transaction.annotation.Transactional
import org.springframework.web.multipart.MultipartFile
import java.math.BigDecimal
import java.math.RoundingMode
import java.time.LocalTime
import java.time.format.DateTimeParseException
import java.util.UUID
import kotlin.math.*

@Service
@Transactional
class VetService(
    private val vetClinicRepository: VetClinicRepository,
    private val doctorProfileRepository: DoctorProfileRepository,
    private val doctorScheduleRepository: DoctorScheduleRepository,
    private val appointmentRepository: AppointmentRepository,
    private val petRepository: PetRepository,
    private val vetReviewRepository: VetReviewRepository,
    private val petMedicalRecordRepository: PetMedicalRecordRepository,
    private val notificationService: NotificationService,
    private val storageService: StorageService,
    private val auditService: AuditService,
    private val userRepository: UserRepository
) {

    @Transactional(readOnly = true)
    fun getClinicById(clinicId: UUID): Result<VetClinicDto> {
        val clinic = vetClinicRepository.findById(clinicId).orElse(null)
            ?: return Result.failure(IllegalArgumentException("Klinik dengan ID $clinicId tidak ditemukan."))
        return Result.success(clinic.toClinicDto())
    }

    fun getClinics(lat: Double?, lon: Double?, search: String?, city: String?): List<VetClinicDto> {
        var list = vetClinicRepository.findByIsVerifiedTrue()

        if (!city.isNullOrBlank()) {
            list = list.filter { it.city.contains(city, ignoreCase = true) }
        }

        if (!search.isNullOrBlank()) {
            val q = search.lowercase()
            list = list.filter {
                it.name.lowercase().contains(q) ||
                it.doctorInCharge.lowercase().contains(q) ||
                it.doctorTitle.lowercase().contains(q) ||
                it.address.lowercase().contains(q) ||
                it.facilities.any { f -> f.lowercase().contains(q) }
            }
        }

        return list.map { clinic ->
            val dist = if (lat != null && lon != null) {
                calculateDistance(lat, lon, clinic.latitude.toDouble(), clinic.longitude.toDouble())
            } else null

            val distStr = dist?.let { "$it km" }
            val etaMinutes = dist?.let { (it / 30.0 * 60).roundToInt().coerceAtLeast(5) }
            val etaStr = etaMinutes?.let { "$it mins" }

            clinic.toClinicDto(distStr, etaStr)
        }
    }

    fun createClinic(currentUser: User, dto: CreateVetClinicDto): Result<VetClinicDto> {
        return try {
            val doctor: DoctorProfile = when {
                dto.leadDoctorId != null -> {
                    doctorProfileRepository.findById(dto.leadDoctorId).orElse(null)
                        ?: return Result.failure(IllegalArgumentException("Dokter dengan ID ${dto.leadDoctorId} tidak ditemukan di sistem."))
                }
                !dto.leadDoctorSip.isNullOrBlank() -> {
                    doctorProfileRepository.findByLicenseNumber(dto.leadDoctorSip.trim()).orElse(null)
                        ?: return Result.failure(IllegalArgumentException("Nomor SIP '${dto.leadDoctorSip}' belum terdaftar di sistem. Dokter penanggung jawab wajib mendaftarkan akun dokter terlebih dahulu."))
                }
                else -> {
                    return Result.failure(IllegalArgumentException("Pendaftaran klinik wajib menyertakan leadDoctorId atau nomor SIP Dokter Penanggung Jawab."))
                }
            }

            if (!doctor.status.equals("APPROVED", ignoreCase = true)) {
                return Result.failure(IllegalArgumentException("Dokter penanggung jawab '${doctor.fullName}' belum terverifikasi (Status: ${doctor.status}). Dokumen SIP wajib disetujui admin terlebih dahulu."))
            }

            if (doctor.clinic != null) {
                return Result.failure(IllegalArgumentException("Dokter '${doctor.fullName}' sudah terdaftar sebagai dokter di klinik lain. Satu dokter penanggung jawab hanya dapat memimpin 1 fasyankes aktif."))
            }

            val doctorName = doctor.fullName ?: doctor.user?.name ?: "drh. Penanggung Jawab"
            val doctorTitle = doctor.title ?: "Dokter Hewan Penanggung Jawab"
            val doctorSip = doctor.licenseNumber

            val isAdmin = currentUser.role.equals("ADMIN", ignoreCase = true) || currentUser.role.equals("SUPERADMIN", ignoreCase = true)

            val clinic = VetClinic(
                user = currentUser,
                leadDoctor = doctor,
                leadDoctorSip = doctorSip,
                operationalLicenseNumber = dto.operationalLicenseNumber,
                permitDocumentUrl = dto.permitDocumentUrl,
                name = dto.name,
                tagline = dto.tagline,
                address = dto.address,
                city = dto.city,
                phone = dto.phone,
                whatsapp = dto.whatsapp ?: dto.phone.replace("+", "").replace("-", "").replace(" ", ""),
                doctorInCharge = doctorName,
                doctorTitle = doctorTitle,
                isEmergency24h = dto.isEmergency24h ?: false,
                isVerified = isAdmin,
                facilities = (dto.facilities ?: emptyList()).toMutableList(),
                imageUrl = dto.imageUrl,
                bannerUrl = dto.bannerUrl,
                latitude = dto.latitude,
                longitude = dto.longitude,
                color = dto.color ?: "#059669",
                consultationFee = dto.consultationFee,
                operatingHours = dto.operatingHours,
                createdBy = currentUser.email,
                updatedBy = currentUser.email
            )
            val saved = vetClinicRepository.save(clinic)

            doctor.clinic = saved
            doctor.isLeadDoctor = true
            doctor.updatedBy = currentUser.email
            doctorProfileRepository.save(doctor)

            auditService.log(
                action = "CLINIC_REGISTERED",
                userId = currentUser.id,
                entityType = "VetClinic",
                entityId = saved.id.toString(),
                details = "Fasyankes klinik '${saved.name}' berhasil didaftarkan."
            )

            doctor.user?.let { doctorAccount ->
                if (doctorAccount.id != currentUser.id) {
                    notificationService.sendNotification(
                        recipient = doctorAccount,
                        actor = currentUser,
                        type = "LEAD_DOCTOR_ASSIGNED",
                        message = "Anda telah ditunjuk sebagai Dokter Penanggung Jawab di ${saved.name}.",
                        clinic = saved
                    )
                }
            }

            Result.success(saved.toClinicDto())
        } catch (e: Exception) {
            Result.failure(e)
        }
    }

    @Transactional
        fun updateClinic(currentUser: User, clinicId: UUID, dto: UpdateVetClinicDto): Result<VetClinicDto> {
        return try {
            val clinic = vetClinicRepository.findById(clinicId).orElse(null)
                ?: return Result.failure(IllegalArgumentException("Klinik dengan ID $clinicId tidak ditemukan"))

            val isAdmin = currentUser.role.equals("ADMIN", ignoreCase = true) || currentUser.role.equals("SUPERADMIN", ignoreCase = true)
            val isLead = clinic.leadDoctor?.user?.id == currentUser.id || clinic.user?.id == currentUser.id

            if (!isAdmin && !isLead) {
                return Result.failure(IllegalAccessException("Hanya Admin atau Dokter Penanggung Jawab klinik yang dapat mengubah profil fasyankes."))
            }

            dto.name?.takeIf { it.isNotBlank() }?.let { clinic.name = it }
            dto.tagline?.let { clinic.tagline = it }
            dto.address?.takeIf { it.isNotBlank() }?.let { clinic.address = it }
            dto.city?.takeIf { it.isNotBlank() }?.let { clinic.city = it }
            dto.phone?.takeIf { it.isNotBlank() }?.let { clinic.phone = it }
            dto.whatsapp?.let { clinic.whatsapp = it }
            dto.operationalLicenseNumber?.let { clinic.operationalLicenseNumber = it }
            dto.isEmergency24h?.let { clinic.isEmergency24h = it }
            dto.facilities?.let { clinic.facilities = it.toMutableList() }
            dto.imageUrl?.let { clinic.imageUrl = it }
            dto.bannerUrl?.let { clinic.bannerUrl = it }
            dto.latitude?.let { clinic.latitude = it }
            dto.longitude?.let { clinic.longitude = it }
            dto.color?.let { clinic.color = it }
            dto.consultationFee?.let { clinic.consultationFee = it }
            dto.operatingHours?.let { clinic.operatingHours = it }
            clinic.updatedBy = currentUser.email

            val saved = vetClinicRepository.save(clinic)
            Result.success(saved.toClinicDto())
        } catch (e: Exception) {
            Result.failure(e)
        }
    }

    fun verifyClinic(clinicId: UUID, verified: Boolean): Result<VetClinicDto> {
        val clinic = vetClinicRepository.findById(clinicId).orElse(null)
            ?: return Result.failure(IllegalArgumentException("Klinik tidak ditemukan"))

        clinic.isVerified = verified
        clinic.updatedBy = "SYSTEM_ADMIN"
        val saved = vetClinicRepository.save(clinic)

        auditService.log(
            action = if (verified) "CLINIC_VERIFIED" else "CLINIC_UNVERIFIED",
            entityType = "VetClinic",
            entityId = saved.id.toString(),
            details = "Status verifikasi fasyankes '${saved.name}' diubah menjadi: $verified oleh admin."
        )

        clinic.user?.let { clinicOwner ->
            val notifMsg = if (verified) {
                "Selamat! Profil fasyankes '${clinic.name}' telah diverifikasi oleh Admin dan kini tampil aktif di direktori."
            } else {
                "Status verifikasi fasyankes '${clinic.name}' dinonaktifkan oleh Admin."
            }
            notificationService.sendNotification(
                recipient = clinicOwner,
                actor = clinicOwner,
                type = "CLINIC_VERIFIED",
                message = notifMsg,
                clinic = saved
            )
        }

        return Result.success(saved.toClinicDto())
    }

    @Transactional(readOnly = true)
    fun getAllClinicsForAdmin(status: String? = null): List<VetClinicDto> {
        val clinics = if (!status.isNullOrBlank()) {
            when (status.trim().uppercase()) {
                "VERIFIED" -> vetClinicRepository.findByIsVerifiedTrue()
                "PENDING", "UNVERIFIED" -> vetClinicRepository.findAll().filter { !it.isVerified }
                else -> vetClinicRepository.findAll()
            }
        } else {
            vetClinicRepository.findAll()
        }
        return clinics.map { it.toClinicDto() }
    }

    fun getAllDoctors(status: String?): List<DoctorProfileResponseDto> {
        val doctors = if (!status.isNullOrBlank()) {
            doctorProfileRepository.findByStatus(status.trim().uppercase())
        } else {
            doctorProfileRepository.findAll()
        }
        return doctors.map { it.toDto() }
    }

    fun verifyDoctor(currentUser: User, doctorId: UUID, dto: VerifyDoctorDto): Result<DoctorProfileResponseDto> {
        val isAdmin = currentUser.role.equals("ADMIN", ignoreCase = true) || currentUser.role.equals("SUPERADMIN", ignoreCase = true)
        if (!isAdmin) {
            return Result.failure(IllegalAccessException("Hanya admin yang memiliki izin untuk memverifikasi dokter."))
        }

        val doctor = doctorProfileRepository.findById(doctorId).orElse(null)
            ?: return Result.failure(IllegalArgumentException("Dokter tidak ditemukan."))

        val targetStatus = dto.status.trim().uppercase()
        if (targetStatus !in setOf("APPROVED", "REJECTED")) {
            return Result.failure(IllegalArgumentException("Status verifikasi tidak valid. Gunakan APPROVED atau REJECTED."))
        }

        if (targetStatus == "REJECTED" && dto.rejectionReason.isNullOrBlank()) {
            return Result.failure(IllegalArgumentException("Alasan penolakan (rejectionReason) wajib diisi ketika menolak SIP dokter."))
        }

        doctor.status = targetStatus
        doctor.rejectionReason = if (targetStatus == "REJECTED") dto.rejectionReason?.trim() else null
        doctor.updatedBy = currentUser.email
        val updated = doctorProfileRepository.save(doctor)

        auditService.log(
            action = if (targetStatus == "APPROVED") "DOCTOR_SIP_VERIFIED" else "DOCTOR_SIP_REJECTED",
            userId = currentUser.id,
            entityType = "DoctorProfile",
            entityId = updated.id.toString(),
            details = "Audit SIP dokter '${updated.fullName}': status=$targetStatus, alasan=${dto.rejectionReason ?: '-'}"
        )

        doctor.user?.let { doctorAccount ->
            if (targetStatus == "APPROVED") {
                doctorAccount.role = "doctor"
                userRepository.save(doctorAccount)
            }
            val notifMsg = if (targetStatus == "APPROVED") {
                "Selamat! Dokumen SIP Anda telah disetujui. Akun dokter Anda kini aktif dan terverifikasi."
            } else {
                "Mohon maaf, pengajuan verifikasi SIP Anda ditolak. Alasan: ${dto.rejectionReason}"
            }
            notificationService.sendNotification(
                recipient = doctorAccount,
                actor = currentUser,
                type = "DOCTOR_SIP_VERIFIED",
                message = notifMsg,
                clinic = doctor.clinic
            )
        }

        return Result.success(updated.toDto())
    }

    @Transactional(readOnly = true)
    fun getDoctorsByClinic(clinicId: UUID): List<DoctorProfileResponseDto> {
        return doctorProfileRepository.findByClinicIdAndStatus(clinicId, "APPROVED").map { it.toDto() }
    }

    fun addDoctorToClinic(currentUser: User, clinicId: UUID, doctorId: UUID): Result<DoctorProfileResponseDto> {
        val clinic = vetClinicRepository.findById(clinicId).orElse(null)
            ?: return Result.failure(IllegalArgumentException("Klinik tidak ditemukan."))

        val isOwner = clinic.user?.id == currentUser.id || clinic.createdBy == currentUser.email
        val isAdmin = currentUser.role.equals("ADMIN", ignoreCase = true) || currentUser.role.equals("SUPERADMIN", ignoreCase = true)
        if (!isOwner && !isAdmin) {
            return Result.failure(IllegalAccessException("Hanya pemilik klinik atau admin yang dapat menambahkan dokter."))
        }

        val doctor = doctorProfileRepository.findById(doctorId).orElse(null)
            ?: return Result.failure(IllegalArgumentException("Dokter tidak ditemukan."))

        if (!doctor.status.equals("APPROVED", ignoreCase = true)) {
            return Result.failure(IllegalArgumentException("Hanya dokter yang telah terverifikasi (APPROVED) yang dapat ditambahkan ke klinik."))
        }

        if (doctor.clinic?.id == clinicId) {
            return Result.failure(IllegalArgumentException("Dokter sudah terdaftar di klinik ini."))
        }

        val activeDoctorsCount = doctorProfileRepository.countByClinicId(clinicId)
        if (activeDoctorsCount >= 2L) {
            return Result.failure(IllegalArgumentException("Klinik ini sudah mencapai batas kuota maksimal (2 dokter)."))
        }

        doctor.clinic = clinic
        doctor.updatedBy = currentUser.email
        val saved = doctorProfileRepository.save(doctor)
        return Result.success(saved.toDto())
    }

    fun removeDoctorFromClinic(currentUser: User, clinicId: UUID, doctorId: UUID): Result<Unit> {
        val clinic = vetClinicRepository.findById(clinicId).orElse(null)
            ?: return Result.failure(IllegalArgumentException("Klinik tidak ditemukan."))

        val isOwner = clinic.user?.id == currentUser.id || clinic.createdBy == currentUser.email
        val isAdmin = currentUser.role.equals("ADMIN", ignoreCase = true) || currentUser.role.equals("SUPERADMIN", ignoreCase = true)
        if (!isOwner && !isAdmin) {
            return Result.failure(IllegalAccessException("Hanya pemilik klinik atau admin yang dapat menghapus dokter."))
        }

        val doctor = doctorProfileRepository.findById(doctorId).orElse(null)
            ?: return Result.failure(IllegalArgumentException("Dokter tidak ditemukan."))

        if (doctor.clinic?.id != clinicId) {
            return Result.failure(IllegalArgumentException("Dokter tidak terdaftar di klinik ini."))
        }

        if (doctor.isLeadDoctor || clinic.leadDoctor?.id == doctorId) {
            return Result.failure(IllegalArgumentException("Dokter Penanggung Jawab (Lead Doctor) tidak dapat dihapus dari klinik. Lakukan pergantian penanggung jawab terlebih dahulu."))
        }

        doctor.clinic = null
        doctor.updatedBy = currentUser.email
        doctorProfileRepository.save(doctor)
        return Result.success(Unit)
    }

    fun handoverLeadDoctor(currentUser: User, clinicId: UUID, dto: HandoverLeadDoctorDto): Result<VetClinicDto> {
        val clinic = vetClinicRepository.findById(clinicId).orElse(null)
            ?: return Result.failure(IllegalArgumentException("Klinik tidak ditemukan."))

        val isOwner = clinic.user?.id == currentUser.id || clinic.createdBy == currentUser.email
        val isAdmin = currentUser.role.equals("ADMIN", ignoreCase = true) || currentUser.role.equals("SUPERADMIN", ignoreCase = true)
        if (!isOwner && !isAdmin) {
            return Result.failure(IllegalAccessException("Hanya pemilik klinik atau admin yang dapat mengganti dokter penanggung jawab."))
        }

        val newLeadDoctor = doctorProfileRepository.findById(dto.newLeadDoctorId).orElse(null)
            ?: return Result.failure(IllegalArgumentException("Dokter pengganti tidak ditemukan."))

        if (!newLeadDoctor.status.equals("APPROVED", ignoreCase = true)) {
            return Result.failure(IllegalArgumentException("Dokter pengganti belum terverifikasi (Status: ${newLeadDoctor.status})."))
        }

        if (newLeadDoctor.clinic?.id != clinicId) {
            return Result.failure(IllegalArgumentException("Dokter pengganti harus sudah terdaftar di klinik ini terlebih dahulu."))
        }

        if (clinic.leadDoctor?.id == dto.newLeadDoctorId) {
            return Result.failure(IllegalArgumentException("Dokter ini sudah menjadi Dokter Penanggung Jawab di klinik ini."))
        }

        val oldLeadDoctor = clinic.leadDoctor
        if (oldLeadDoctor != null) {
            oldLeadDoctor.isLeadDoctor = false
            oldLeadDoctor.updatedBy = currentUser.email
            doctorProfileRepository.save(oldLeadDoctor)
        }

        newLeadDoctor.isLeadDoctor = true
        newLeadDoctor.updatedBy = currentUser.email
        val savedNewLead = doctorProfileRepository.save(newLeadDoctor)

        val doctorName = savedNewLead.fullName ?: savedNewLead.user?.name ?: "drh. Penanggung Jawab"
        val doctorTitle = savedNewLead.title ?: "Dokter Hewan Penanggung Jawab"

        clinic.leadDoctor = savedNewLead
        clinic.leadDoctorSip = savedNewLead.licenseNumber
        clinic.doctorInCharge = doctorName
        clinic.doctorTitle = doctorTitle
        clinic.updatedBy = currentUser.email
        val savedClinic = vetClinicRepository.save(clinic)

        savedNewLead.user?.let { doctorAccount ->
            notificationService.sendNotification(
                recipient = doctorAccount,
                actor = currentUser,
                type = "LEAD_DOCTOR_ASSIGNED",
                message = "Anda telah diangkat sebagai Dokter Penanggung Jawab baru di ${savedClinic.name}.",
                clinic = savedClinic
            )
        }

        return Result.success(savedClinic.toClinicDto())
    }

    @Transactional(readOnly = true)
    fun getDoctorSchedules(doctorId: UUID): Result<List<DoctorScheduleDto>> {
        if (!doctorProfileRepository.existsById(doctorId)) {
            return Result.failure(IllegalArgumentException("Dokter tidak ditemukan."))
        }

        val schedules = doctorScheduleRepository.findByDoctorProfileId(doctorId)
        return Result.success(schedules.map { it.toDto() })
    }

    fun updateDoctorSchedules(currentUser: User, doctorId: UUID, schedulesDto: List<DoctorScheduleDto>): Result<List<DoctorScheduleDto>> {
        val doctor = doctorProfileRepository.findById(doctorId).orElse(null)
            ?: return Result.failure(IllegalArgumentException("Dokter tidak ditemukan."))

        val isSelf = doctor.user?.id == currentUser.id
        val isClinicOwner = doctor.clinic?.let { it.user?.id == currentUser.id || it.createdBy == currentUser.email } ?: false
        val isAdmin = currentUser.role.equals("ADMIN", ignoreCase = true) || currentUser.role.equals("SUPERADMIN", ignoreCase = true)

        if (!isSelf && !isClinicOwner && !isAdmin) {
            return Result.failure(IllegalAccessException("Anda tidak memiliki izin untuk mengubah jadwal praktik dokter ini."))
        }

        val validDays = setOf("MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY", "SATURDAY", "SUNDAY")
        val parsedEntities = mutableListOf<DoctorSchedule>()

        for (item in schedulesDto) {
            val dayUpper = item.dayOfWeek.trim().uppercase()
            if (dayUpper !in validDays) {
                return Result.failure(IllegalArgumentException("Hari praktik '$dayUpper' tidak valid. Gunakan nama hari bahasa Inggris (e.g. MONDAY..SUNDAY)."))
            }

            val start: LocalTime
            val end: LocalTime
            try {
                start = LocalTime.parse(item.startTime.trim())
                end = LocalTime.parse(item.endTime.trim())
            } catch (e: DateTimeParseException) {
                return Result.failure(IllegalArgumentException("Format jam '${item.startTime}' atau '${item.endTime}' tidak valid. Gunakan format HH:mm."))
            }

            if (!end.isAfter(start)) {
                return Result.failure(IllegalArgumentException("Jam selesai ($end) harus lebih lambat dari jam mulai ($start) untuk hari $dayUpper."))
            }

            parsedEntities.add(
                DoctorSchedule(
                    user = doctor.user ?: currentUser,
                    doctorProfile = doctor,
                    dayOfWeek = dayUpper,
                    startTime = start,
                    endTime = end
                )
            )
        }

        doctorScheduleRepository.deleteByDoctorProfileId(doctorId)
        val savedSchedules = doctorScheduleRepository.saveAll(parsedEntities)

        doctor.schedules.clear()
        doctor.schedules.addAll(savedSchedules)
        doctor.updatedBy = currentUser.email
        doctorProfileRepository.save(doctor)

        return Result.success(savedSchedules.map { it.toDto() })
    }

    fun createAppointment(currentUser: User, dto: BookingSubmissionDto): Result<AppointmentResponseDto> {
        val pet = petRepository.findById(dto.petId).orElse(null)
            ?: return Result.failure(IllegalArgumentException("Hewan peliharaan tidak ditemukan."))

        if (pet.user?.id != currentUser.id) {
            return Result.failure(IllegalAccessException("Anda hanya dapat membuat reservasi untuk hewan peliharaan milik Anda sendiri."))
        }

        val doctor = doctorProfileRepository.findById(dto.doctorProfileId).orElse(null)
            ?: return Result.failure(IllegalArgumentException("Dokter tidak ditemukan."))

        if (!doctor.status.equals("APPROVED", ignoreCase = true)) {
            return Result.failure(IllegalArgumentException("Dokter ini belum terverifikasi untuk menerima reservasi janji temu."))
        }

        val startTime: LocalTime
        val endTime: LocalTime
        try {
            startTime = LocalTime.parse(dto.startTime.trim())
            endTime = LocalTime.parse(dto.endTime.trim())
        } catch (e: DateTimeParseException) {
            return Result.failure(IllegalArgumentException("Format jam '${dto.startTime}' atau '${dto.endTime}' tidak valid. Gunakan format HH:mm."))
        }

        if (!endTime.isAfter(startTime)) {
            return Result.failure(IllegalArgumentException("Jam selesai ($endTime) harus lebih lambat dari jam mulai ($startTime)."))
        }

        val dayOfWeek = dto.appointmentDate.dayOfWeek.name
        val schedules = doctorScheduleRepository.findByDoctorProfileId(dto.doctorProfileId)
        val matchingSchedule = schedules.firstOrNull { it.dayOfWeek.equals(dayOfWeek, ignoreCase = true) }

        if (matchingSchedule == null) {
            return Result.failure(IllegalArgumentException("Dokter '${doctor.fullName}' tidak memiliki jadwal praktik pada hari $dayOfWeek."))
        }

        if (startTime.isBefore(matchingSchedule.startTime) || endTime.isAfter(matchingSchedule.endTime)) {
            return Result.failure(IllegalArgumentException("Waktu reservasi berada di luar jam operasional praktik dokter (${matchingSchedule.startTime} - ${matchingSchedule.endTime})."))
        }

        val today = java.time.LocalDate.now()
        val nowTime = java.time.LocalTime.now()
        if (dto.appointmentDate.isEqual(today) && startTime.isBefore(nowTime)) {
            return Result.failure(IllegalArgumentException("Tidak dapat membuat reservasi untuk jam yang sudah berlalu ($startTime). Silakan pilih jam lain."))
        }

        val overlaps = appointmentRepository.findOverlappingAppointments(dto.doctorProfileId, dto.appointmentDate, startTime, endTime)
        if (overlaps.isNotEmpty()) {
            return Result.failure(IllegalArgumentException("Dokter sudah memiliki jadwal janji temu lain pada rentang jam tersebut. Silakan pilih waktu lain."))
        }

        val appointment = Appointment(
            user = currentUser,
            pet = pet,
            doctorProfile = doctor,
            appointmentDate = dto.appointmentDate,
            startTime = startTime,
            endTime = endTime,
            notes = dto.notes?.trim(),
            status = "PENDING",
            createdBy = currentUser.email,
            updatedBy = currentUser.email
        )

        val saved = appointmentRepository.saveAndFlush(appointment)

        doctor.user?.let { doctorAccount ->
            notificationService.sendNotification(
                recipient = doctorAccount,
                actor = currentUser,
                type = "APPOINTMENT_CREATED",
                message = "Janji temu baru dari ${currentUser.name} untuk ${pet.name} pada ${saved.appointmentDate} (${saved.startTime} - ${saved.endTime})",
                appointment = saved,
                clinic = doctor.clinic
            )
        }

        return Result.success(saved.toDto())
    }

    @Transactional(readOnly = true)
    fun getUserAppointments(currentUser: User): List<AppointmentResponseDto> {
        val currentUserId = currentUser.id ?: return emptyList()
        return appointmentRepository.findByUserIdOrderByAppointmentDateDescStartTimeDesc(currentUserId).map { it.toDto() }
    }

    @Transactional(readOnly = true)
    fun getDoctorAppointments(currentUser: User, doctorId: UUID): Result<List<AppointmentResponseDto>> {
        val doctor = doctorProfileRepository.findById(doctorId).orElse(null)
            ?: return Result.failure(IllegalArgumentException("Dokter tidak ditemukan."))

        val isSelf = doctor.user?.id == currentUser.id
        val isClinicOwner = doctor.clinic?.let { it.user?.id == currentUser.id || it.createdBy == currentUser.email } ?: false
        val isAdmin = currentUser.role.equals("ADMIN", ignoreCase = true) || currentUser.role.equals("SUPERADMIN", ignoreCase = true)

        if (!isSelf && !isClinicOwner && !isAdmin) {
            return Result.failure(IllegalAccessException("Anda tidak memiliki izin untuk melihat janji temu dokter ini."))
        }

        val appointments = appointmentRepository.findByDoctorProfileIdOrderByAppointmentDateDescStartTimeDesc(doctorId)
        return Result.success(appointments.map { it.toDto() })
    }

    fun updateAppointmentStatus(currentUser: User, appointmentId: UUID, newStatusStr: String): Result<AppointmentResponseDto> {
        val appointment = appointmentRepository.findById(appointmentId).orElse(null)
            ?: return Result.failure(IllegalArgumentException("Janji temu tidak ditemukan."))

        val validStatuses = setOf("PENDING", "CONFIRMED", "CANCELLED", "COMPLETED")
        val statusUpper = newStatusStr.trim().uppercase()
        if (statusUpper !in validStatuses) {
            return Result.failure(IllegalArgumentException("Status '$statusUpper' tidak valid. Gunakan PENDING, CONFIRMED, CANCELLED, atau COMPLETED."))
        }

        val isOwner = appointment.user?.id == currentUser.id
        val isDoctor = appointment.doctorProfile?.user?.id == currentUser.id
        val isClinicOwner = appointment.doctorProfile?.clinic?.let { it.user?.id == currentUser.id || it.createdBy == currentUser.email } ?: false
        val isAdmin = currentUser.role.equals("ADMIN", ignoreCase = true) || currentUser.role.equals("SUPERADMIN", ignoreCase = true)

        if (isOwner && !isDoctor && !isClinicOwner && !isAdmin) {
            if (statusUpper != "CANCELLED") {
                return Result.failure(IllegalAccessException("Pemilik hewan hanya diizinkan untuk membatalkan (CANCELLED) janji temu."))
            }
        } else if (!isDoctor && !isClinicOwner && !isAdmin) {
            return Result.failure(IllegalAccessException("Anda tidak memiliki izin untuk mengubah status janji temu ini."))
        }

        appointment.status = statusUpper
        appointment.updatedBy = currentUser.email
        val updated = appointmentRepository.save(appointment)

        if (isOwner) {
            appointment.doctorProfile?.user?.let { doctorAccount ->
                notificationService.sendNotification(
                    recipient = doctorAccount,
                    actor = currentUser,
                    type = "APPOINTMENT_CANCELLED",
                    message = "Janji temu untuk ${appointment.pet?.name ?: "pasien"} pada ${appointment.appointmentDate} telah dibatalkan oleh pemilik.",
                    appointment = updated,
                    clinic = appointment.doctorProfile?.clinic
                )
            }
        } else {
            appointment.user?.let { petOwner ->
                notificationService.sendNotification(
                    recipient = petOwner,
                    actor = currentUser,
                    type = "APPOINTMENT_STATUS_UPDATED",
                    message = "Status janji temu Anda untuk ${appointment.pet?.name ?: "hewan peliharaan Anda"} telah diperbarui menjadi $statusUpper",
                    appointment = updated,
                    clinic = appointment.doctorProfile?.clinic
                )
            }
        }

        return Result.success(updated.toDto())
    }

    fun createReview(currentUser: User, dto: CreateVetReviewDto): Result<VetReviewResponseDto> {
        val appointment = appointmentRepository.findById(dto.appointmentId).orElse(null)
            ?: return Result.failure(IllegalArgumentException("Data janji temu tidak ditemukan."))

        if (appointment.user?.id != currentUser.id) {
            return Result.failure(IllegalAccessException("Anda hanya dapat memberikan ulasan untuk janji temu milik Anda sendiri."))
        }

        if (!appointment.status.equals("COMPLETED", ignoreCase = true)) {
            return Result.failure(IllegalArgumentException("Ulasan hanya dapat diberikan jika status janji temu telah selesai (COMPLETED)."))
        }

        if (vetReviewRepository.existsByAppointmentId(dto.appointmentId)) {
            return Result.failure(IllegalArgumentException("Anda sudah memberikan ulasan untuk janji temu ini."))
        }

        val clinic = appointment.doctorProfile?.clinic
            ?: return Result.failure(IllegalArgumentException("Fasyankes klinik untuk janji temu ini tidak ditemukan."))

        val review = VetReview(
            clinic = clinic,
            doctorProfile = appointment.doctorProfile,
            user = currentUser,
            appointment = appointment,
            rating = dto.rating,
            comment = dto.comment?.trim(),
            createdBy = currentUser.email,
            updatedBy = currentUser.email
        )

        val savedReview = vetReviewRepository.save(review)

        val avgRating = vetReviewRepository.calculateAverageRatingByClinicId(clinic.id ?: UUID.randomUUID()) ?: dto.rating.toDouble()
        val totalReviewsCount = vetReviewRepository.countByClinicId(clinic.id ?: UUID.randomUUID())

        clinic.rating = BigDecimal.valueOf(avgRating).setScale(2, RoundingMode.HALF_UP)
        clinic.totalReviews = totalReviewsCount.toInt()
        clinic.updatedBy = currentUser.email
        vetClinicRepository.save(clinic)

        val doctorUserAccount = appointment.doctorProfile?.user
        doctorUserAccount?.let { doctorAccount ->
            notificationService.sendNotification(
                recipient = doctorAccount,
                actor = currentUser,
                type = "VET_REVIEW_RECEIVED",
                message = "${currentUser.name} memberikan ulasan rating bintang ${dto.rating} untuk sesi konsultasi ${appointment.pet?.name ?: "pasien"}.",
                appointment = appointment,
                clinic = clinic
            )
        }

        clinic.user?.let { clinicOwner ->
            if (clinicOwner.id != doctorUserAccount?.id) {
                notificationService.sendNotification(
                    recipient = clinicOwner,
                    actor = currentUser,
                    type = "VET_REVIEW_RECEIVED",
                    message = "Fasyankes '${clinic.name}' menerima ulasan baru bintang ${dto.rating} dari ${currentUser.name}.",
                    appointment = appointment,
                    clinic = clinic
                )
            }
        }

        return Result.success(savedReview.toDto())
    }

    @Transactional
    fun replyReview(currentUser: User, reviewId: UUID, dto: ReplyVetReviewDto): Result<VetReviewResponseDto> {
        val review = vetReviewRepository.findById(reviewId).orElse(null)
            ?: return Result.failure(IllegalArgumentException("Ulasan tidak ditemukan"))

        val doctor = doctorProfileRepository.findByUserId(currentUser.id ?: UUID.randomUUID()).orElse(null)
        val clinic = review.clinic

        val isAffiliatedDoctor = doctor != null && (doctor.clinic?.id == clinic?.id || review.doctorProfile?.id == doctor.id)
        val isAdmin = currentUser.role.equals("ADMIN", ignoreCase = true) || currentUser.role.equals("CLINIC_ADMIN", ignoreCase = true)

        if (!isAffiliatedDoctor && !isAdmin) {
            return Result.failure(IllegalStateException("Anda tidak berwenang membalas ulasan klinik ini"))
        }

        review.doctorReply = dto.reply.trim()
        review.doctorRepliedAt = OffsetDateTime.now(ZoneOffset.UTC)
        review.updatedAt = OffsetDateTime.now(ZoneOffset.UTC)
        review.updatedBy = currentUser.email

        val saved = vetReviewRepository.save(review)
        return Result.success(saved.toDto())
    }

    @Transactional(readOnly = true)
    fun getClinicReviews(clinicId: UUID): List<VetReviewResponseDto> {
        return vetReviewRepository.findByClinicIdOrderByCreatedAtDesc(clinicId).map { it.toDto() }
    }

    fun createMedicalRecordFromAppointment(
        currentUser: User,
        appointmentId: UUID,
        dto: DoctorCreateMedicalRecordDto
    ): Result<MedicalRecordResponseDto> {
        val appointment = appointmentRepository.findById(appointmentId).orElse(null)
            ?: return Result.failure(IllegalArgumentException("Janji temu tidak ditemukan."))

        val doctor = appointment.doctorProfile
            ?: return Result.failure(IllegalArgumentException("Dokter untuk janji temu ini tidak ditemukan."))

        val isDoctor = doctor.user?.id == currentUser.id
        val isClinicOwner = doctor.clinic?.let { it.user?.id == currentUser.id || it.createdBy == currentUser.email } ?: false
        val isAdmin = currentUser.role.equals("ADMIN", ignoreCase = true) || currentUser.role.equals("SUPERADMIN", ignoreCase = true)

        if (!isDoctor && !isClinicOwner && !isAdmin) {
            return Result.failure(IllegalAccessException("Hanya dokter yang bertugas atau pemilik klinik yang berhak membuat rekam medis untuk janji temu ini."))
        }

        val pet = appointment.pet
            ?: return Result.failure(IllegalArgumentException("Data hewan peliharaan tidak ditemukan."))

        val record = PetMedicalRecord(
            pet = pet,
            user = appointment.user ?: currentUser,
            appointment = appointment,
            doctorProfile = doctor,
            clinic = doctor.clinic,
            type = dto.type.trim().uppercase(),
            title = dto.title.trim(),
            diagnosis = dto.diagnosis?.trim(),
            prescription = dto.prescription?.trim(),
            clinicName = doctor.clinic?.name,
            vetName = doctor.fullName ?: currentUser.name,
            recordDate = appointment.appointmentDate,
            nextDueDate = dto.nextDueDate,
            weightKg = dto.weightKg,
            notes = dto.notes?.trim()
        )

        val saved = petMedicalRecordRepository.save(record)

        if (dto.autoSetCompleted && !appointment.status.equals("COMPLETED", ignoreCase = true)) {
            appointment.status = "COMPLETED"
            appointment.updatedBy = currentUser.email
            appointmentRepository.save(appointment)
        }

        appointment.user?.let { petOwner ->
            notificationService.sendNotification(
                recipient = petOwner,
                actor = currentUser,
                type = "MEDICAL_RECORD_ISSUED",
                message = "Dokter ${doctor.fullName ?: "hewan"} telah menerbitkan rekam medis untuk ${pet.name} (${saved.title})",
                appointment = appointment,
                clinic = doctor.clinic,
                medicalRecord = saved
            )
        }

        return Result.success(
            MedicalRecordResponseDto(
                id = saved.id ?: UUID.randomUUID(),
                petId = pet.id ?: UUID.randomUUID(),
                appointmentId = appointment.id,
                doctorProfileId = doctor.id,
                clinicId = doctor.clinic?.id,
                type = saved.type,
                title = saved.title,
                diagnosis = saved.diagnosis,
                prescription = saved.prescription,
                clinicName = saved.clinicName,
                vetName = saved.vetName,
                recordDate = saved.recordDate,
                nextDueDate = saved.nextDueDate,
                weightKg = saved.weightKg,
                notes = saved.notes,
                attachmentPath = saved.attachmentPath,
                createdAt = saved.createdAt
            )
        )
    }

    fun registerDoctor(currentUser: User, dto: DoctorProfileRegisterDto): Result<DoctorProfileResponseDto> {
        return try {
            val userId = currentUser.id ?: return Result.failure(IllegalArgumentException("ID Pengguna tidak valid."))
            val existingForUser = doctorProfileRepository.findByUserId(userId)
            if (existingForUser.isPresent) {
                return Result.failure(IllegalArgumentException("Akun Anda sudah terdaftar sebagai dokter hewan."))
            }

            val existingSip = doctorProfileRepository.findByLicenseNumber(dto.licenseNumber.trim())
            if (existingSip.isPresent) {
                return Result.failure(IllegalArgumentException("Nomor SIP ${dto.licenseNumber} sudah terdaftar di sistem."))
            }

            val doctor = DoctorProfile(
                user = currentUser,
                clinic = null,
                fullName = dto.fullName.trim(),
                title = dto.title?.trim(),
                licenseNumber = dto.licenseNumber.trim(),
                specialization = dto.specialization?.trim(),
                bio = dto.bio?.trim(),
                consultationFee = dto.consultationFee?.trim(),
                status = if (currentUser.role.equals("admin", ignoreCase = true) || currentUser.role.equals("superadmin", ignoreCase = true)) "APPROVED" else "PENDING",
                createdBy = currentUser.email,
                updatedBy = currentUser.email
            )

            val savedDoctor = doctorProfileRepository.save(doctor)

            if (dto.schedules.isNotEmpty()) {
                val scheduleEntities = dto.schedules.map { s ->
                    DoctorSchedule(
                        user = currentUser,
                        doctorProfile = savedDoctor,
                        dayOfWeek = s.dayOfWeek.uppercase(),
                        startTime = LocalTime.parse(s.startTime),
                        endTime = LocalTime.parse(s.endTime)
                    )
                }
                doctorScheduleRepository.saveAll(scheduleEntities)
                savedDoctor.schedules.addAll(scheduleEntities)
            }

            Result.success(savedDoctor.toDto())
        } catch (e: Exception) {
            Result.failure(e)
        }
    }

    @Transactional(readOnly = true)
    fun getMyDoctorProfile(currentUser: User): Result<DoctorProfileResponseDto> {
        val userId = currentUser.id ?: return Result.failure(IllegalArgumentException("ID Pengguna tidak valid."))
        val doctor = doctorProfileRepository.findByUserId(userId).orElse(null)
            ?: return Result.failure(IllegalArgumentException("Profil dokter tidak ditemukan."))
        return Result.success(doctor.toDto())
    }

    fun uploadClinicLogo(currentUser: User, clinicId: UUID, file: org.springframework.web.multipart.MultipartFile): Result<VetClinicDto> {
        val clinic = vetClinicRepository.findById(clinicId).orElse(null)
            ?: return Result.failure(IllegalArgumentException("Klinik dengan ID $clinicId tidak ditemukan."))

        val isAdmin = currentUser.role.equals("ADMIN", ignoreCase = true) || currentUser.role.equals("SUPERADMIN", ignoreCase = true)
        val isLead = clinic.leadDoctor?.user?.id == currentUser.id || clinic.user?.id == currentUser.id
        if (!isAdmin && !isLead) {
            return Result.failure(IllegalAccessException("Hanya Admin atau Lead Doctor yang dapat mengunggah foto klinik."))
        }

        val uploadResult = storageService.uploadPublicFile(file, "clinics/logos", clinicId.toString())
        val url = uploadResult.getOrElse { return Result.failure(it) }
        clinic.imageUrl = url
        clinic.updatedBy = currentUser.email
        val saved = vetClinicRepository.save(clinic)
        return Result.success(saved.toClinicDto())
    }

    fun uploadClinicBanner(currentUser: User, clinicId: UUID, file: org.springframework.web.multipart.MultipartFile): Result<VetClinicDto> {
        val clinic = vetClinicRepository.findById(clinicId).orElse(null)
            ?: return Result.failure(IllegalArgumentException("Klinik dengan ID $clinicId tidak ditemukan."))

        val isAdmin = currentUser.role.equals("ADMIN", ignoreCase = true) || currentUser.role.equals("SUPERADMIN", ignoreCase = true)
        val isLead = clinic.leadDoctor?.user?.id == currentUser.id || clinic.user?.id == currentUser.id
        if (!isAdmin && !isLead) {
            return Result.failure(IllegalAccessException("Hanya Admin atau Lead Doctor yang dapat mengunggah banner fasyankes."))
        }

        val uploadResult = storageService.uploadPublicFile(file, "clinics/banners", clinicId.toString())
        val url = uploadResult.getOrElse { return Result.failure(it) }
        clinic.bannerUrl = url
        clinic.updatedBy = currentUser.email
        val saved = vetClinicRepository.save(clinic)
        return Result.success(saved.toClinicDto())
    }

    @Transactional
    fun updateDoctorProfile(currentUser: User, dto: UpdateDoctorProfileDto): Result<DoctorProfileResponseDto> {
        val userId = currentUser.id ?: return Result.failure(IllegalArgumentException("ID Pengguna tidak valid."))
        val doctor = doctorProfileRepository.findByUserId(userId).orElse(null)
            ?: return Result.failure(IllegalArgumentException("Profil dokter hewan tidak ditemukan."))

        dto.fullName?.takeIf { it.isNotBlank() }?.let { doctor.fullName = it.trim() }
        dto.title?.let { doctor.title = it.trim() }
        dto.specialization?.let { doctor.specialization = it.trim() }
        dto.bio?.let { doctor.bio = it.trim() }
        dto.consultationFee?.let { doctor.consultationFee = it.trim() }
        dto.practiceAddress?.let { doctor.practiceAddress = it.trim() }

        val saved = doctorProfileRepository.save(doctor)
        return Result.success(saved.toDto())
    }

    @Transactional
    fun uploadDoctorPhoto(currentUser: User, file: MultipartFile): Result<DoctorProfileResponseDto> {
        val userId = currentUser.id ?: return Result.failure(IllegalArgumentException("ID Pengguna tidak valid."))
        val doctor = doctorProfileRepository.findByUserId(userId).orElse(null)
            ?: return Result.failure(IllegalArgumentException("Profil dokter hewan tidak ditemukan."))

        val uploadResult = storageService.uploadPublicFile(file, "doctors/photos", (doctor.id ?: userId).toString())
        val url = uploadResult.getOrElse { return Result.failure(it) }

        doctor.photoUrl = url
        val saved = doctorProfileRepository.save(doctor)
        return Result.success(saved.toDto())
    }

    fun uploadSipDocument(currentUser: User, file: MultipartFile): Result<DoctorProfileResponseDto> {
        val userId = currentUser.id ?: return Result.failure(IllegalArgumentException("ID Pengguna tidak valid."))
        val doctor = doctorProfileRepository.findByUserId(userId).orElse(null)
            ?: return Result.failure(IllegalArgumentException("Profil dokter tidak ditemukan. Silakan lakukan registrasi profil terlebih dahulu."))

        val uploadResult = storageService.uploadDocumentFile(file, "vet-sips", userId.toString())
        val documentUrl = uploadResult.getOrElse { return Result.failure(it) }

        doctor.sipDocumentUrl = documentUrl
        doctor.updatedBy = currentUser.email
        val updated = doctorProfileRepository.save(doctor)
        return Result.success(updated.toDto())
    }

    private fun calculateDistance(lat1: Double, lon1: Double, lat2: Double, lon2: Double): Double {
        val r = 6371.0
        val dLat = Math.toRadians(lat2 - lat1)
        val dLon = Math.toRadians(lon2 - lon1)
        val a = sin(dLat / 2).pow(2.0) + cos(Math.toRadians(lat1)) * cos(Math.toRadians(lat2)) * sin(dLon / 2).pow(2.0)
        val c = 2 * atan2(sqrt(a), sqrt(1 - a))
        return (r * c * 10.0).roundToInt() / 10.0
    }

    private fun VetClinic.toClinicDto(distanceStr: String? = null, etaStr: String? = null) = VetClinicDto(
        id = this.id ?: UUID.randomUUID(),
        name = this.name,
        tagline = this.tagline,
        address = this.address,
        city = this.city,
        phone = this.phone,
        whatsapp = this.whatsapp,
        doctorInCharge = this.doctorInCharge,
        doctorTitle = this.doctorTitle,
        leadDoctorId = this.leadDoctor?.id,
        leadDoctorSip = this.leadDoctorSip,
        operationalLicenseNumber = this.operationalLicenseNumber,
        permitDocumentUrl = this.permitDocumentUrl,
        rating = this.rating,
        totalReviews = this.totalReviews,
        isOpen = this.isOpen,
        isEmergency24h = this.isEmergency24h,
        isVerified = this.isVerified,
        facilities = this.facilities,
        imageUrl = this.imageUrl,
        bannerUrl = this.bannerUrl,
        latitude = this.latitude,
        longitude = this.longitude,
        color = this.color,
        consultationFee = this.consultationFee,
        operatingHours = this.operatingHours,
        distanceStr = distanceStr,
        etaStr = etaStr
    )

    private fun DoctorProfile.toDto(): DoctorProfileResponseDto {
        val profileId = this.id ?: UUID.randomUUID()
        val docUserId = this.user?.id ?: UUID.randomUUID()
        return DoctorProfileResponseDto(
            id = profileId,
            userId = docUserId,
            clinicId = this.clinic?.id,
            clinicName = this.clinic?.name,
            isClinicVerified = this.clinic?.isVerified ?: false,
            fullName = this.fullName ?: this.user?.name ?: "drh. Praktisi",
            title = this.title,
            licenseNumber = this.licenseNumber,
            sipDocumentUrl = this.sipDocumentUrl,
            specialization = this.specialization,
            bio = this.bio,
            photoUrl = this.photoUrl,
            consultationFee = this.consultationFee,
            isLeadDoctor = this.isLeadDoctor,
            status = this.status,
            rejectionReason = this.rejectionReason,
            schedules = this.schedules.map { it.toDto() }
        )
    }

    private fun DoctorSchedule.toDto() = DoctorScheduleDto(
        id = this.id,
        dayOfWeek = this.dayOfWeek,
        startTime = this.startTime.toString(),
        endTime = this.endTime.toString()
    )

    private fun Appointment.toDto(): AppointmentResponseDto {
        val apptId = this.id ?: UUID.randomUUID()
        val docId = this.doctorProfile?.id ?: UUID.randomUUID()
        val petEntityId = this.pet?.id ?: UUID.randomUUID()
        return AppointmentResponseDto(
            id = apptId,
            doctorProfileId = docId,
            doctorName = this.doctorProfile?.fullName ?: "drh. Praktisi",
            clinicId = this.doctorProfile?.clinic?.id,
            clinicName = this.doctorProfile?.clinic?.name,
            petId = petEntityId,
            petName = this.pet?.name ?: "Pasien Hewan",
            ownerName = this.pet?.user?.name ?: "Pemilik Hewan",
            ownerPhone = this.pet?.user?.phone,
            appointmentDate = this.appointmentDate,
            startTime = this.startTime.toString(),
            endTime = this.endTime.toString(),
            notes = this.notes,
            status = this.status,
            createdAt = this.createdAt
        )
    }

    private fun VetReview.toDto(): VetReviewResponseDto {
        val reviewId = this.id ?: UUID.randomUUID()
        val clinicEntityId = this.clinic?.id ?: UUID.randomUUID()
        val reviewUserId = this.user?.id ?: UUID.randomUUID()
        val apptEntityId = this.appointment?.id ?: UUID.randomUUID()
        return VetReviewResponseDto(
            id = reviewId,
            clinicId = clinicEntityId,
            clinicName = this.clinic?.name ?: "Klinik Hewan",
            doctorProfileId = this.doctorProfile?.id,
            doctorName = this.doctorProfile?.fullName,
            userId = reviewUserId,
            reviewerName = this.user?.name ?: "Pet Owner",
            appointmentId = apptEntityId,
            rating = this.rating,
            comment = this.comment,
            doctorReply = this.doctorReply,
            doctorRepliedAt = this.doctorRepliedAt,
            createdAt = this.createdAt
        )
    }

    @Transactional(readOnly = true)
    fun getDoctorMedicalRecords(currentUser: User): Result<List<MedicalRecordResponseDto>> {
        return try {
            val doctor = doctorProfileRepository.findByUserId(currentUser.id ?: return Result.failure(IllegalArgumentException("ID dokter tidak valid")))
                .orElse(null) ?: return Result.failure(IllegalArgumentException("Profil dokter hewan tidak ditemukan."))

            val doctorId = doctor.id ?: return Result.failure(IllegalArgumentException("ID dokter tidak valid"))
            val records = petMedicalRecordRepository.findAllByDoctorProfileIdWithPetAndUser(doctorId)

            val dtos = records.map { r ->
                val pet = r.pet
                val owner = pet.user
                MedicalRecordResponseDto(
                    id = r.id ?: UUID.randomUUID(),
                    petId = pet.id ?: UUID.randomUUID(),
                    appointmentId = r.appointment?.id,
                    doctorProfileId = doctor.id,
                    clinicId = r.clinic?.id,
                    type = r.type,
                    title = r.title,
                    diagnosis = r.diagnosis,
                    prescription = r.prescription,
                    clinicName = r.clinicName ?: doctor.clinic?.name,
                    vetName = r.vetName ?: doctor.fullName,
                    recordDate = r.recordDate,
                    nextDueDate = r.nextDueDate,
                    weightKg = r.weightKg,
                    notes = r.notes,
                    attachmentPath = r.attachmentPath,
                    createdAt = r.createdAt,
                    petName = pet.name,
                    petSpecies = pet.species,
                    petBreed = pet.breed,
                    ownerName = owner?.name,
                    ownerPhone = owner?.phone
                )
            }
            Result.success(dtos)
        } catch (e: Exception) {
            Result.failure(e)
        }
    }

}
