package com.animaunity.animaunity.service

import org.springframework.beans.factory.annotation.Value
import org.springframework.stereotype.Service
import org.springframework.web.multipart.MultipartFile
import software.amazon.awssdk.core.sync.RequestBody
import software.amazon.awssdk.services.s3.S3Client
import software.amazon.awssdk.services.s3.model.PutObjectRequest
import software.amazon.awssdk.services.s3.model.DeleteObjectRequest // <-- INI IMPORT YANG KETINGGALAN
import java.util.UUID

@Service
class StorageService(
    private val s3Client: S3Client
) {

    @Value("\${supabase.s3.bucket}")
    lateinit var bucketName: String

    @Value("\${supabase.s3.endpoint}")
    lateinit var endpoint: String

    /**
     * @param file File multipart dari form-data React Native / Postman
     * @param directory Nama folder tujuan (contoh: "avatars", "pets", "reports")
     * @param identifier ID unik pemilik file (User ID atau Pet ID)
     */
    fun uploadPublicFile(file: MultipartFile, directory: String, identifier: String): Result<String> {
        return try {
            // 1. Ambil ekstensi asli dari nama file (misal: "foto.jpg" -> "jpg")
            val extension = file.originalFilename?.substringAfterLast('.', "jpg")?.lowercase() ?: "jpg"
            val validExtensions = listOf("jpg", "jpeg", "png", "webp")
            
            // 2. Validasi Ekstensi File
            if (extension !in validExtensions) {
                return Result.failure(Exception("Format file tidak didukung. Harus berupa jpg, jpeg, png, atau webp."))
            }

            // 3. Maksimal ukuran file (2MB)
            if (file.size > 2 * 1024 * 1024) {
                return Result.failure(Exception("File terlalu besar. Maksimal 2MB."))
            }

            // 4. Fallback Tipe Konten
            val rawContentType = file.contentType
            val contentType = if (rawContentType == null || rawContentType == "application/octet-stream") {
                "image/$extension"
            } else {
                rawContentType
            }
            
            // 5. Bikin "Folder" Otomatis via Object Key
            val objectKey = "$directory/$identifier/${UUID.randomUUID()}.$extension"

            // 6. Setup Metadata
            val putObjectRequest = PutObjectRequest.builder()
                .bucket(bucketName)
                .key(objectKey)
                .contentType(contentType)
                .build()

            // 7. Tembak langsung ke Supabase
            s3Client.putObject(
                putObjectRequest,
                RequestBody.fromInputStream(file.inputStream, file.size)
            )

            // 8. Generate URL Publik
            val baseUrl = endpoint.substringBefore("/storage/v1/s3")
            val publicUrl = "$baseUrl/storage/v1/object/public/$bucketName/$objectKey"

            Result.success(publicUrl)
        } catch (e: Exception) {
            Result.failure(Exception("Gagal mengunggah file ke cloud storage: ${e.message}"))
        }
    }

    /**
     * Menghapus file dari S3 bucket berdasarkan Object Key
     */
    fun deleteFile(objectKey: String): Result<Unit> {
        return try {
            val deleteRequest = DeleteObjectRequest.builder()
                .bucket(bucketName)
                .key(objectKey)
                .build()

            s3Client.deleteObject(deleteRequest)
            Result.success(Unit)
        } catch (e: Exception) {
            Result.failure(Exception("Gagal menghapus file lama dari cloud: ${e.message}"))
        }
    }
}
