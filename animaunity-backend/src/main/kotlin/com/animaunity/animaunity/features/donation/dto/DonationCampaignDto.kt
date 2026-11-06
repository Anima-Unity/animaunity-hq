package com.animaunity.animaunity.features.donation.dto

import io.swagger.v3.oas.annotations.media.Schema
import jakarta.validation.constraints.NotBlank
import jakarta.validation.constraints.NotNull
import java.math.BigDecimal
import java.util.UUID

@Schema(description = "Payload untuk menerbitkan kampanye penggalangan dana baru")
data class DonationCampaignCreateDto(
    @field:NotBlank(message = "Judul kampanye wajib diisi")
    @field:Schema(description = "Judul utama kampanye donasi", example = "Bantuan Pangan Darurat 50 Kucing Terlantar", requiredMode = Schema.RequiredMode.REQUIRED)
    val title: String,

    @field:Schema(description = "Narasi latar belakang dan alokasi pemanfaatan dana donasi", example = "Kampanye ini ditujukan untuk memenuhi kebutuhan wet food dan dry food selama 3 bulan ke depan.", nullable = true)
    val description: String? = null,

    @field:NotNull(message = "Target nominal dana wajib ditentukan")
    @field:Schema(description = "Target total dana yang ingin dikumpulkan (IDR)", example = "15000000.00", requiredMode = Schema.RequiredMode.REQUIRED)
    val targetAmount: BigDecimal,

    @field:Schema(description = "Batas tanggal berakhirnya kampanye (Format: ISO-8601)", example = "2026-12-31T23:59:59Z", nullable = true)
    val endDate: String? = null
)

@Schema(description = "Representasi detail data lembar objek kampanye donasi")
data class DonationCampaignResponseDto(
    @field:Schema(description = "ID Unik Kampanye (UUID)", example = "d1122334-4183-42e1-950c-d49d97274092")
    val id: UUID,

    @field:Schema(description = "Nama shelter penyelenggara kampanye", example = "Yayasan Sahabat Satwa Jakarta")
    val shelterName: String,

    @field:Schema(description = "Judul utama kampanye donasi", example = "Bantuan Pangan Darurat 50 Kucing Terlantar")
    val title: String,

    @field:Schema(description = "Slug tautan unik URL kampanye", example = "bantuan-pangan-darurat-50-kucing-terlantar")
    val slug: String,

    @field:Schema(description = "Deskripsi detail narasi penggalangan dana", example = "Memenuhi kebutuhan wet food.")
    val description: String?,

    @field:Schema(description = "Target akumulasi nominal dana", example = "15000000.00")
    val targetAmount: BigDecimal,

    @field:Schema(description = "Total nominal dana yang telah terkumpul saat ini", example = "4500000.00")
    val currentAmount: BigDecimal,

    @field:Schema(description = "Status aktif kampanye (ACTIVE, COMPLETED, SUSPENDED)", example = "ACTIVE")
    val status: String
)
