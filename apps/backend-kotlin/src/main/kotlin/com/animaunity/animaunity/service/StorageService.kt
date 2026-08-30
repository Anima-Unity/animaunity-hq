package com.animaunity.animaunity.service

import org.springframework.beans.factory.annotation.Value
import org.springframework.stereotype.Service
import org.springframework.web.multipart.MultipartFile
import software.amazon.awssdk.core.sync.RequestBody
import software.amazon.awssdk.services.s3.S3Client
import software.amazon.awssdk.services.s3.model.DeleteObjectRequest
import software.amazon.awssdk.services.s3.model.PutObjectRequest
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
     * Upload gambar publik (Avatar, Foto Pet, Foto Klinik)
     * Maksimal 5MB, format: jpg, jpeg, png, webp
     */
    fun uploadPublicFile(file: MultipartFile, directory: String, identifier: String): Result<String> {
        return try {
            val extension = file.originalFilename?.substringAfterLast('.', "jpg")?.lowercase() ?: "jpg"
            val validExtensions = listOf("jpg", "jpeg", "png", "webp")
            
            if (extension !in validExtensions) {
                return Result.failure(Exception("Format file tidak didukung. Harus berupa jpg, jpeg, png, atau webp."))
            }

            if (file.size > 5 * 1024 * 1024) {
                return Result.failure(Exception("File terlalu besar. Maksimal 5MB."))
            }

            val rawContentType = file.contentType
            val contentType = if (rawContentType == null || rawContentType == "application/octet-stream") {
                "image/$extension"
            } else {
                rawContentType
            }

            val objectKey = "$directory/$identifier/${UUID.randomUUID()}.$extension"

            val putObjectRequest = PutObjectRequest.builder()
                .bucket(bucketName)
                .key(objectKey)
                .contentType(contentType)
                .build()

            s3Client.putObject(
                putObjectRequest,
                RequestBody.fromBytes(file.bytes)
            )

            val baseUrl = endpoint.substringBefore("/storage/v1/s3")
            val publicUrl = "$baseUrl/storage/v1/object/public/$bucketName/$objectKey"

            Result.success(publicUrl)
        } catch (e: Exception) {
            Result.failure(Exception("Gagal mengunggah file ke cloud storage: ${e.message}"))
        }
    }

    /**
     * Upload dokumen legalitas resmi (SIP Dokter, Izin Operasional Fasyankes)
     * Maksimal 10MB, format: pdf, jpg, jpeg, png, webp
     */
    fun uploadDocumentFile(file: MultipartFile, directory: String, identifier: String): Result<String> {
        return try {
            val extension = file.originalFilename?.substringAfterLast('.', "pdf")?.lowercase() ?: "pdf"
            val validExtensions = listOf("pdf", "jpg", "jpeg", "png", "webp")
            
            if (extension !in validExtensions) {
                return Result.failure(Exception("Format dokumen tidak didukung. Harus berupa PDF, JPG, PNG, atau WebP."))
            }

            if (file.size > 10 * 1024 * 1024) {
                return Result.failure(Exception("Ukuran dokumen terlalu besar. Maksimal 10MB."))
            }

            val rawContentType = file.contentType
            val contentType = when {
                extension == "pdf" -> "application/pdf"
                rawContentType == null || rawContentType == "application/octet-stream" -> "image/$extension"
                else -> rawContentType
            }

            val objectKey = "$directory/$identifier/${UUID.randomUUID()}.$extension"

            val putObjectRequest = PutObjectRequest.builder()
                .bucket(bucketName)
                .key(objectKey)
                .contentType(contentType)
                .build()

            s3Client.putObject(
                putObjectRequest,
                RequestBody.fromBytes(file.bytes)
            )

            val baseUrl = endpoint.substringBefore("/storage/v1/s3")
            val publicUrl = "$baseUrl/storage/v1/object/public/$bucketName/$objectKey"

            Result.success(publicUrl)
        } catch (e: Exception) {
            Result.failure(Exception("Gagal mengunggah dokumen audit: ${e.message}"))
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
