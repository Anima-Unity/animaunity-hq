package com.animaunity.animaunity.features.vet.dto

import io.swagger.v3.oas.annotations.media.Schema
import jakarta.validation.Valid
import jakarta.validation.constraints.Max
import jakarta.validation.constraints.Min
import jakarta.validation.constraints.NotBlank
import jakarta.validation.constraints.NotNull
import java.math.BigDecimal
import java.time.LocalDate
import java.time.OffsetDateTime
import java.util.UUID

@Schema(description = "Representasi entitas klinik dokter hewan selaras dengan UI Mobile")
data class VetClinicDto(
    val id: UUID,
    val name: String,
    val tagline: String?,
    val address: String,
    val city: String,
    val phone: String,
    val whatsapp: String?,
    val doctorInCharge: String,
    val doctorTitle: String,
    val leadDoctorId: UUID?,
    val leadDoctorSip: String?,
    val operationalLicenseNumber: String?,
    val permitDocumentUrl: String?,
    val rating: BigDecimal,
    val totalReviews: Int,
    val isOpen: Boolean,
    val isEmergency24h: Boolean,
    val isVerified: Boolean,
    val facilities: List<String>,
    val imageUrl: String?,
    val bannerUrl: String? = null,
    val latitude: BigDecimal,
    val longitude: BigDecimal,
    val color: String,
    val consultationFee: String?,
    val operatingHours: String?,
    val distanceStr: String? = null,
    val etaStr: String? = null
)

@Schema(description = "Payload pembuatan data klinik dokter hewan dengan validasi SIP / Dokter Penanggung Jawab")
data class CreateVetClinicDto(
    @field:NotBlank(message = "Nama klinik wajib diisi")
    val name: String,
    val tagline: String? = null,
    @field:NotBlank(message = "Alamat klinik wajib diisi")
    val address: String,
    @field:NotBlank(message = "Kota klinik wajib diisi")
    val city: String,
    @field:NotBlank(message = "Nomor telepon wajib diisi")
    val phone: String,
    val whatsapp: String? = null,

    @Schema(description = "ID Dokter jika profil sudah terdaftar di sistem")
    val leadDoctorId: UUID? = null,

    @Schema(description = "Nomor SIP Dokter Penanggung Jawab (wajib diisi jika leadDoctorId tidak dikirim)")
    val leadDoctorSip: String? = null,

    @Schema(description = "Nomor Izin Operasional Fasyankes Hewan")
    val operationalLicenseNumber: String? = null,
    val permitDocumentUrl: String? = null,

    val isEmergency24h: Boolean? = false,
    val facilities: List<String>? = emptyList(),
    val imageUrl: String? = null,
    val bannerUrl: String? = null,
    @field:NotNull(message = "Latitude wajib diisi")
    val latitude: BigDecimal,
    @field:NotNull(message = "Longitude wajib diisi")
    val longitude: BigDecimal,
    val color: String? = "#059669",
    val consultationFee: String? = null,
    val operatingHours: String? = null
)

@Schema(description = "Payload update / edit data klinik dokter hewan")
data class UpdateVetClinicDto(
    val name: String? = null,
    val tagline: String? = null,
    val address: String? = null,
    val city: String? = null,
    val phone: String? = null,
    val whatsapp: String? = null,
    val operationalLicenseNumber: String? = null,
    val isEmergency24h: Boolean? = null,
    val facilities: List<String>? = null,
    val imageUrl: String? = null,
    val bannerUrl: String? = null,
    val latitude: BigDecimal? = null,
    val longitude: BigDecimal? = null,
    val color: String? = null,
    val consultationFee: String? = null,
    val operatingHours: String? = null
)

@Schema(description = "Payload booking reservasi janji temu konsultasi dokter hewan")
data class BookingSubmissionDto(
    @field:NotNull(message = "ID Dokter wajib diisi")
    val doctorProfileId: UUID,
    @field:NotNull(message = "ID Hewan wajib diisi")
    val petId: UUID,
    @field:NotNull(message = "Tanggal reservasi wajib diisi")
    val appointmentDate: LocalDate,
    @field:NotBlank(message = "Jam mulai wajib diisi (HH:mm)")
    val startTime: String,
    @field:NotBlank(message = "Jam selesai wajib diisi (HH:mm)")
    val endTime: String,
    val notes: String? = null
)

@Schema(description = "Response detail booking janji temu klinik")
data class AppointmentResponseDto(
    val id: UUID,
    val doctorProfileId: UUID,
    val doctorName: String,
    val clinicId: UUID?,
    val clinicName: String?,
    val petId: UUID,
    val petName: String,
    val ownerName: String? = null,
    val ownerPhone: String? = null,
    val appointmentDate: LocalDate,
    val startTime: String,
    val endTime: String,
    val notes: String?,
    val status: String,
    val createdAt: OffsetDateTime
)

@Schema(description = "Payload pembaruan status janji temu oleh Pet Owner atau Dokter")
data class UpdateAppointmentStatusDto(
    @field:NotBlank(message = "Status baru wajib diisi (CONFIRMED, CANCELLED, COMPLETED)")
    val status: String
)

@Schema(description = "Jadwal operasional mingguan dokter")
data class DoctorScheduleDto(
    val id: UUID? = null,
    @field:NotBlank(message = "Hari operasional wajib diisi")
    val dayOfWeek: String,
    @field:NotBlank(message = "Jam mulai wajib diisi (HH:mm)")
    val startTime: String,
    @field:NotBlank(message = "Jam selesai wajib diisi (HH:mm)")
    val endTime: String
)

@Schema(description = "Payload pembaruan seluruh jadwal operasional praktik dokter")
data class UpdateDoctorSchedulesDto(
    @field:NotNull(message = "Daftar jadwal wajib disertakan")
    @field:Valid
    val schedules: List<DoctorScheduleDto> = emptyList()
)

@Schema(description = "Detail profil lengkap dokter hewan")
data class DoctorProfileResponseDto(
    val id: UUID,
    val userId: UUID,
    val clinicId: UUID?,
    val clinicName: String?,
    val isClinicVerified: Boolean = false,
    val fullName: String,
    val title: String?,
    val licenseNumber: String,
    val specialization: String?,
    val bio: String?,
    val photoUrl: String?,
    val consultationFee: String?,
    val isLeadDoctor: Boolean,
    val status: String,
    val sipDocumentUrl: String?,
    val rejectionReason: String? = null,
    val schedules: List<DoctorScheduleDto> = emptyList()
)

@Schema(description = "Payload pendaftaran profil dokter hewan baru (Raw JSON)")
data class UpdateDoctorProfileDto(
    val fullName: String? = null,
    val title: String? = null,
    val specialization: String? = null,
    val bio: String? = null,
    val consultationFee: String? = null,
    val practiceAddress: String? = null
)

data class DoctorProfileRegisterDto(
    val clinicId: UUID? = null,
    @field:NotBlank(message = "Nama lengkap wajib diisi")
    val fullName: String,
    val title: String? = null,
    @field:NotBlank(message = "Nomor SIP (Surat Izin Praktik) wajib diisi")
    val licenseNumber: String,
    val specialization: String? = null,
    val bio: String? = null,
    val consultationFee: String? = null,
    val schedules: List<DoctorScheduleDto> = emptyList()
)

@Schema(description = "Payload serah terima / pergantian Dokter Penanggung Jawab (Lead Doctor) klinik")
data class HandoverLeadDoctorDto(
    @field:NotNull(message = "ID Dokter penanggung jawab baru wajib diisi")
    @Schema(description = "UUID Dokter yang sudah terdaftar di klinik ini untuk diangkat menjadi Lead Doctor")
    val newLeadDoctorId: UUID
)

@Schema(description = "Payload verifikasi / audit status SIP dokter oleh Admin")
data class VerifyDoctorDto(
    @field:NotBlank(message = "Status verifikasi wajib diisi (APPROVED atau REJECTED)")
    @Schema(description = "Status audit: APPROVED atau REJECTED")
    val status: String,

    @Schema(description = "Alasan penolakan jika status REJECTED")
    val rejectionReason: String? = null
)

@Schema(description = "Payload pembuatan ulasan dan rating fasyankes klinik / dokter hewan")
data class CreateVetReviewDto(
    @field:NotNull(message = "ID Appointment wajib diisi")
    @Schema(description = "UUID janji temu yang sudah berstatus COMPLETED")
    val appointmentId: UUID,

    @field:NotNull(message = "Rating wajib diisi")
    @field:Min(value = 1, message = "Rating minimal bernilai 1")
    @field:Max(value = 5, message = "Rating maksimal bernilai 5")
    @Schema(description = "Nilai rating bintang antara 1 sampai 5", example = "5")
    val rating: Int,

    @Schema(description = "Komentar atau ulasan pelayanan fasyankes dan dokter")
    val comment: String? = null
)

@Schema(description = "Response detail ulasan fasyankes klinik / dokter hewan")
data class VetReviewResponseDto(
    val id: UUID,
    val clinicId: UUID,
    val clinicName: String,
    val doctorProfileId: UUID?,
    val doctorName: String?,
    val userId: UUID,
    val reviewerName: String,
    val appointmentId: UUID,
    val rating: Int,
    val comment: String?,
    val doctorReply: String? = null,
    val doctorRepliedAt: OffsetDateTime? = null,
    val createdAt: OffsetDateTime
)

@Schema(description = "Payload balasan dokter atau fasyankes terhadap ulasan pasien")
data class ReplyVetReviewDto(
    @field:NotBlank(message = "Balasan ulasan tidak boleh kosong")
    @Schema(description = "Tanggapan resmi fasyankes / dokter hewan", example = "Terima kasih atas kepercayaannya.")
    val reply: String
)

@Schema(description = "Payload pembuatan rekam medis klinis oleh dokter pasca konsultasi janji temu")
data class DoctorCreateMedicalRecordDto(
    @field:NotBlank(message = "Tipe tindakan medis wajib diisi (VACCINE, CHECKUP, SURGERY, TREATMENT, WEIGHT)")
    val type: String,

    @field:NotBlank(message = "Judul tindakan rekam medis wajib diisi")
    val title: String,

    @field:Schema(description = "Diagnosa medis hasil pemeriksaan", example = "Flu kucing ringan (Feline Upper Respiratory Tract Infection)")
    val diagnosis: String? = null,

    @field:Schema(description = "Resep obat atau instruksi perawatan", example = "Amoxicillin drops 0.5ml 2x sehari selama 5 hari")
    val prescription: String? = null,

    @field:Schema(description = "Berat badan pasien saat diperiksa (kg)", example = "3.85")
    val weightKg: BigDecimal? = null,

    @field:Schema(description = "Tanggal jadwal kontrol atau vaksin berikutnya (YYYY-MM-DD)", example = "2026-09-15")
    val nextDueDate: LocalDate? = null,

    @field:Schema(description = "Catatan tambahan dokter")
    val notes: String? = null,

    @field:Schema(description = "Otomatis ubah status janji temu menjadi COMPLETED jika belum selesai", example = "true")
    val autoSetCompleted: Boolean = true
)

