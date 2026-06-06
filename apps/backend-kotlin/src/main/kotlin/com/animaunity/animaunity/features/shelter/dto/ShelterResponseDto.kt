package com.animaunity.animaunity.features.shelter.dto

import io.swagger.v3.oas.annotations.media.Schema
import java.util.UUID

@Schema(description = "Payload balikan data entitas resmi profil shelter")
data class ShelterResponseDto(
    @field:Schema(description = "ID Unik Shelter (UUID)", example = "b1234567-4183-42e1-950c-d49d97274092")
    val id: UUID,
    
    @field:Schema(description = "ID Pemilik Shelter / Registran (UUID)", example = "a6042457-4183-42e1-950c-d49d97274092")
    val userId: UUID,
    
    @field:Schema(description = "Nama lengkap mitra shelter", example = "Yayasan Sahabat Satwa Jakarta")
    val name: String,
    
    @field:Schema(description = "Slug tautan unik URL ter-generasi", example = "yayasan-sahabat-satwa-jakarta")
    val slug: String,
    
    @field:Schema(description = "Email operasional shelter", example = "info@sahabatsatwa.org")
    val email: String,
    
    @field:Schema(description = "Nomor telepon operasional shelter", example = "0218841234", nullable = true)
    val phone: String?,
    
    @field:Schema(description = "Alamat fisik lengkap", example = "Jl. Margonda Raya No. 12, Depok", nullable = true)
    val address: String?,
    
    @field:Schema(description = "Kota lokasi", example = "Depok", nullable = true)
    val city: String?,
    
    @field:Schema(description = "Negara lokasi", example = "Indonesia", nullable = true)
    val country: String?,
    
    @field:Schema(description = "Tautan publik file akta legalitas", example = "https://bucket.supabase.co/...", nullable = true)
    val legalDocumentUrl: String?,
    
    @field:Schema(description = "Status kelayakan verifikasi dari jajaran administrator", example = "false")
    val isVerified: Boolean
)
