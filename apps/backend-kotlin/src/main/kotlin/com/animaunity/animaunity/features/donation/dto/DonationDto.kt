package com.animaunity.animaunity.features.donation.dto

import io.swagger.v3.oas.annotations.media.Schema
import jakarta.validation.constraints.NotNull
import java.math.BigDecimal
import java.util.UUID

@Schema(description = "Payload untuk menginisiasi niat berdonasi lewat gerbang pembayaran")
data class DonationCreateDto(
    @field:NotNull(message = "Nominal donasi wajib diisi")
    @field:Schema(description = "Nominal uang yang akan didonasikan (IDR)", example = "100000.00", requiredMode = Schema.RequiredMode.REQUIRED)
    val amount: BigDecimal
)

@Schema(description = "Payload balikan status tagihan pembayaran donasi resmi")
data class DonationResponseDto(
    @field:Schema(description = "ID Unik Transaksi Donasi internal (UUID)", example = "f9988776-4183-42e1-950c-d49d97274092")
    val id: UUID,

    @field:Schema(description = "Judul target kampanye donasi", example = "Bantuan Pangan Darurat 50 Kucing Terlantar")
    val campaignTitle: String,

    @field:Schema(description = "Nama lengkap donatur (Mengembalikan 'Anonim' jika user kosong)", example = "Akhmad Fauzi")
    val donorName: String,

    @field:Schema(description = "Nominal uang donasi", example = "100000.00")
    val amount: BigDecimal,

    @field:Schema(description = "Status verifikasi invoice Midtrans (PENDING, SETTLEMENT, EXPIRED, FAILED)", example = "PENDING")
    val status: String,

    @field:Schema(description = "Token transaksi Snap resmi dari Midtrans SDK untuk memicu UI pop-up pembayaran di mobile/web frontend", example = "7a8b9c0d-e1f2-3a4b-5c6d-7e8f9a0b1c2d", nullable = true)
    val snapToken: String?
)
