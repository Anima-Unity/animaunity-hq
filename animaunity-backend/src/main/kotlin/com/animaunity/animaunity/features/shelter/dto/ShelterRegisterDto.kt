package com.animaunity.animaunity.features.shelter.dto

import io.swagger.v3.oas.annotations.media.Schema
import jakarta.validation.constraints.Email
import jakarta.validation.constraints.NotBlank
import jakarta.validation.constraints.Size

@Schema(description = "Payload untuk mengajukan pendaftaran mitra shelter baru")
data class ShelterRegisterDto(
    @field:NotBlank(message = "Nama shelter wajib diisi")
    @field:Size(max = 255, message = "Nama shelter maksimal 255 karakter")
    @field:Schema(description = "Nama resmi instansi shelter penampungan", example = "Yayasan Sahabat Satwa Jakarta", requiredMode = Schema.RequiredMode.REQUIRED)
    val name: String,

    @field:NotBlank(message = "Email instansi wajib diisi")
    @field:Email(message = "Format email tidak valid")
    @field:Size(max = 255, message = "Email maksimal 255 karakter")
    @field:Schema(description = "Alamat email operasional resmi shelter", example = "info@sahabatsatwa.org", requiredMode = Schema.RequiredMode.REQUIRED)
    val email: String,

    @field:NotBlank(message = "Nomor telepon wajib diisi")
    @field:Size(max = 50, message = "Nomor telepon maksimal 50 karakter")
    @field:Schema(description = "Nomor kontak atau hot-line shelter", example = "0218841234", requiredMode = Schema.RequiredMode.REQUIRED)
    val phone: String,

    @field:NotBlank(message = "Alamat lengkap wajib diisi")
    @field:Schema(description = "Alamat domisili fisik bangunan penampungan", example = "Jl. Margonda Raya No. 12, Depok", requiredMode = Schema.RequiredMode.REQUIRED)
    val address: String,

    @field:NotBlank(message = "Kota wajib diisi")
    @field:Size(max = 100, message = "Nama kota maksimal 100 karakter")
    @field:Schema(description = "Kota lokasi shelter berdiri", example = "Depok", requiredMode = Schema.RequiredMode.REQUIRED)
    val city: String,

    @field:NotBlank(message = "Negara wajib diisi")
    @field:Size(max = 100, message = "Nama negara maksimal 100 karakter")
    @field:Schema(description = "Negara lokasi shelter berdiri", example = "Indonesia", requiredMode = Schema.RequiredMode.REQUIRED)
    val country: String,

    @field:NotBlank(message = "URL dokumen legalitas wajib disertakan")
    @field:Schema(description = "Tautan unduh berkas hukum/akta pendirian dari Cloud Storage", example = "https://bucket.supabase.co/storage/v1/object/public/media/legals/doc_sahabat_satwa.pdf", requiredMode = Schema.RequiredMode.REQUIRED)
    val legalDocumentUrl: String
)
