package com.animaunity.animaunity.features.pet.dto

import io.swagger.v3.oas.annotations.media.Schema
import jakarta.validation.constraints.NotBlank
import java.math.BigDecimal
import java.time.LocalDate
import java.time.OffsetDateTime
import java.util.UUID

@Schema(description = "Payload pembuatan listing hewan baru")
data class PetCreateDto(
    @field:NotBlank(message = "Nama hewan wajib diisi")
    @field:Schema(description = "Nama panggilan hewan", example = "Bruno", requiredMode = Schema.RequiredMode.REQUIRED)
    val name: String,

    @field:Schema(description = "Spesies hewan (Cat, Dog, Rabbit, dll)", example = "Dog", nullable = true)
    val species: String? = null,
    @field:Schema(description = "Ras atau jenis hewan", example = "Golden Retriever", nullable = true)
    val breed: String? = null,
    @field:Schema(description = "Warna bulu / kulit hewan", example = "Golden Brown", nullable = true)
    val color: String? = null,
    @field:Schema(description = "Tanggal lahir estimasi (YYYY-MM-DD)", example = "2024-01-15", nullable = true)
    val dateOfBirth: LocalDate? = null,
    @field:Schema(description = "Estimasi umur hewan dalam satuan bulan", example = "14", nullable = true)
    val ageMonths: Int? = null,
    @field:Schema(description = "Jenis kelamin (MALE, FEMALE)", example = "MALE", nullable = true)
    val gender: String? = null,

    @field:Schema(description = "Ukuran fisik tubuh (SMALL, MEDIUM, LARGE)", example = "LARGE", nullable = true)
    val size: String? = null,

    @field:Schema(description = "Ciri-ciri khusus hewan", example = "Telinga kanan ada bekas luka kecil", nullable = true)
    val distinctiveFeatures: String? = null,

    @field:Schema(description = "ID Microchip resmi hewan", example = "ID-985141002341234", nullable = true)
    val microchipId: String? = null,

    @field:Schema(description = "Deskripsi latar belakang atau riwayat hewan", example = "Sangat ramah dan sudah vaksin.", nullable = true)
    val description: String? = null
)

@Schema(description = "Payload pembaruan data hewan")
data class PetUpdateDto(
    @field:Schema(description = "Nama panggilan hewan", example = "Bruno")
    val name: String? = null,

    @field:Schema(description = "Spesies hewan", example = "Dog")
    val species: String? = null,

    @field:Schema(description = "Ras atau jenis hewan", example = "Golden Retriever")
    val breed: String? = null,

    @field:Schema(description = "Warna bulu / kulit hewan", example = "Golden")
    val color: String? = null,

    @field:Schema(description = "Tanggal lahir estimasi", example = "2024-01-15")
    val dateOfBirth: LocalDate? = null,

    @field:Schema(description = "Estimasi umur dalam bulan", example = "16")
    val ageMonths: Int? = null,

    @field:Schema(description = "Jenis kelamin", example = "MALE")
    val gender: String? = null,

    @field:Schema(description = "Ukuran fisik", example = "LARGE")
    val size: String? = null,

    @field:Schema(description = "Ciri-ciri khusus", example = "Telinga kanan ada bekas luka")
    val distinctiveFeatures: String? = null,

    @field:Schema(description = "Status adopsi (AVAILABLE, PENDING, ADOPTED, SUSPENDED)", example = "AVAILABLE")
    val status: String? = null,

    @field:Schema(description = "Deskripsi profil hewan", example = "Sudah selesai vaksin kedua.")
    val description: String? = null
)

@Schema(description = "Detail informasi foto hewan peliharaan")
data class PetPhotoDto(
    val id: UUID,
    val photoUrl: String,
    val isPrimary: Boolean,
    val sortOrder: Int
)

@Schema(description = "Response detail data objek hewan peliharaan")
data class PetResponseDto(
    @field:Schema(description = "ID Unik Hewan (UUID)", example = "c7890123-4183-42e1-950c-d49d97274092")
    val id: UUID,

    @field:Schema(description = "ID Shelter pengasuh (null jika U2U)", example = "b1234567-4183-42e1-950c-d49d97274092", nullable = true)
    val shelterId: UUID?,

    @field:Schema(description = "Nama shelter pengasuh", example = "Yayasan Sahabat Satwa")
    val shelterName: String,

    @field:Schema(description = "ID Pemilik User (jika listing mandiri)", nullable = true)
    val userId: UUID?,

    @field:Schema(description = "Nama panggilan hewan", example = "Bruno")
    val name: String,

    @field:Schema(description = "Spesies hewan", example = "Dog")
    val species: String?,

    @field:Schema(description = "Ras hewan", example = "Golden Retriever")
    val breed: String?,

    @field:Schema(description = "Warna bulu", example = "Golden")
    val color: String?,

    @field:Schema(description = "Tanggal lahir", example = "2024-01-15")
    val dateOfBirth: LocalDate?,

    @field:Schema(description = "Umur dalam satuan bulan", example = "14")
    val ageMonths: Int?,

    @field:Schema(description = "Jenis kelamin", example = "MALE")
    val gender: String?,

    @field:Schema(description = "Ukuran tubuh", example = "LARGE")
    val size: String?,

    @field:Schema(description = "Ciri khusus", example = "Telinga kanan bertanda")
    val distinctiveFeatures: String?,

    @field:Schema(description = "ID Microchip", example = "ID-985141002341234")
    val microchipId: String?,

    @field:Schema(description = "URL Foto utama hewan (Legacy fallback)")
    val photoPath: String?,

    @field:Schema(description = "Daftar URL foto hewan (maksimal 4 foto)")
    val photoUrls: List<String> = emptyList(),

    @field:Schema(description = "Daftar objek foto hewan lengkap")
    val photos: List<PetPhotoDto> = emptyList(),

    @field:Schema(description = "Deskripsi profil", example = "Sangat ramah.")
    val description: String?,

    @field:Schema(description = "Status ketersediaan", example = "AVAILABLE")
    val status: String,

    @field:Schema(description = "Waktu pembuatan record UTC")
    val createdAt: OffsetDateTime
)

@Schema(description = "Payload pencatatan rekam medis baru")
data class CreateMedicalRecordDto(
    @field:NotBlank(message = "Tipe tindakan medis wajib diisi (VACCINE, CHECKUP, SURGERY, TREATMENT, WEIGHT)")
    val type: String,

    @field:NotBlank(message = "Judul tindakan rekam medis wajib diisi")
    val title: String,

    @field:Schema(description = "Tanggal tindakan rekam medis (YYYY-MM-DD)", example = "2026-08-29")
    val recordDate: LocalDate = LocalDate.now(),

    @field:Schema(description = "Diagnosis medis dokter", example = "Gastritis ringan", nullable = true)
    val diagnosis: String? = null,

    @field:Schema(description = "Resep obat atau instruksi perawatan", example = "Antibiotik 2x sehari pasca makan", nullable = true)
    val prescription: String? = null,

    @field:Schema(description = "Nama klinik atau RS hewan", example = "Klinik Satwa Sejahtera", nullable = true)
    val clinicName: String? = null,

    @field:Schema(description = "Nama dokter hewan penanggung jawab", example = "drh. Sarah Amelia", nullable = true)
    val vetName: String? = null,

    @field:Schema(description = "Catatan resep, diagnosa, atau anjuran", example = "Vaksin rabies tahunan booster", nullable = true)
    val notes: String? = null,

    @field:Schema(description = "Berat badan hewan saat diperiksa (kg)", example = "4.20", nullable = true)
    val weightKg: BigDecimal? = null,

    @field:Schema(description = "Tanggal jadwal vaksin atau kontrol ulang berikutnya (YYYY-MM-DD)", example = "2027-08-29", nullable = true)
    val nextDueDate: LocalDate? = null,

    @field:Schema(description = "ID Janji Temu konsultasi (jika diterbitkan oleh dokter lewat appointment)", nullable = true)
    val appointmentId: UUID? = null
)

@Schema(description = "Response item rekam medis hewan untuk publik (Basic Health Verification)")
data class PublicMedicalRecordDto(
    val id: UUID,
    val type: String,
    val title: String,
    val recordDate: LocalDate,
    val nextDueDate: LocalDate?
)

@Schema(description = "Response item rekam medis hewan")
data class MedicalRecordResponseDto(
    val id: UUID,
    val petId: UUID,
    val appointmentId: UUID? = null,
    val doctorProfileId: UUID? = null,
    val clinicId: UUID? = null,
    val type: String,
    val title: String,
    val diagnosis: String? = null,
    val prescription: String? = null,
    val clinicName: String?,
    val vetName: String?,
    val recordDate: LocalDate,
    val nextDueDate: LocalDate?,
    val weightKg: BigDecimal?,
    val notes: String?,
    val attachmentPath: String?,
    val createdAt: OffsetDateTime,
    val petName: String? = null,
    val petSpecies: String? = null,
    val petBreed: String? = null,
    val ownerName: String? = null,
    val ownerPhone: String? = null
)
