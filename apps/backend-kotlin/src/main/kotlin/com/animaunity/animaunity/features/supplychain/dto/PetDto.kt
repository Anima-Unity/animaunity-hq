package com.animaunity.animaunity.features.supplychain.dto

import io.swagger.v3.oas.annotations.media.Schema
import jakarta.validation.constraints.NotBlank
import jakarta.validation.constraints.NotNull
import java.util.UUID

@Schema(description = "Payload untuk mendaftarkan atau memperbarui data hewan peliharaan")
data class PetCreateDto(
    @field:NotBlank(message = "Nama hewan wajib diisi")
    @field:Schema(description = "Nama panggilan hewan", example = "Bruno", requiredMode = Schema.RequiredMode.REQUIRED)
    val name: String,

    @field:Schema(description = "Ras atau jenis hewan", example = "Golden Retriever", nullable = true)
    val breed: String? = null,

    @field:Schema(description = "Estimasi umur hewan dalam satuan bulan", example = "14", nullable = true)
    val ageMonths: Int? = null,

    @field:Schema(description = "Jenis kelamin hewan", example = "MALE", nullable = true)
    val gender: String? = null,

    @field:Schema(description = "Ukuran fisik tubuh hewan (SMALL, MEDIUM, LARGE)", example = "LARGE", nullable = true)
    val size: String? = null,

    @field:Schema(description = "Deskripsi latar belakang, riwayat medis, atau sifat hewan", example = "Sangat ramah, sudah divaksin tahap pertama, suka bermain bola.", nullable = true)
    val description: String? = null
)

@Schema(description = "Representasi detail data objek hewan peliharaan")
data class PetResponseDto(
    @field:Schema(description = "ID Unik Hewan (UUID)", example = "c7890123-4183-42e1-950c-d49d97274092")
    val id: UUID,

    @field:Schema(description = "ID Shelter yang mengasuh hewan ini (UUID)", example = "b1234567-4183-42e1-950c-d49d97274092")
    val shelterId: UUID?,

    @field:Schema(description = "Nama shelter pengasuh", example = "Yayasan Sahabat Satwa Jakarta")
    val shelterName: String,

    @field:Schema(description = "Nama panggilan hewan", example = "Bruno")
    val name: String,

    @field:Schema(description = "Ras atau jenis hewan", example = "Golden Retriever")
    val breed: String?,

    @field:Schema(description = "Umur hewan dalam satuan bulan", example = "14")
    val ageMonths: Int?,

    @field:Schema(description = "Jenis kelamin hewan", example = "MALE")
    val gender: String?,

    @field:Schema(description = "Ukuran fisik tubuh hewan", example = "LARGE")
    val size: String?,

    @field:Schema(description = "Deskripsi profil hewan", example = "Sangat ramah, sudah divaksin tahap pertama.")
    val description: String?,

    @field:Schema(description = "Status adopsi saat ini (AVAILABLE, PENDING, ADOPTED)", example = "AVAILABLE")
    val status: String
)
