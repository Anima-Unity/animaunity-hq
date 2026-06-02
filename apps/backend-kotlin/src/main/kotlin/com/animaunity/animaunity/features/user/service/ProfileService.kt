package com.animaunity.animaunity.service

import org.springframework.security.crypto.password.PasswordEncoder
import com.animaunity.animaunity.dto.DeleteAccountRequest
import com.animaunity.animaunity.dto.ProfileData
import com.animaunity.animaunity.dto.UpdateProfileRequest
import com.animaunity.animaunity.model.User
import com.animaunity.animaunity.repository.UserRepository
import org.springframework.stereotype.Service
import org.springframework.transaction.annotation.Transactional
import org.springframework.web.multipart.MultipartFile // <-- PENTING
import java.time.LocalDateTime
import java.time.LocalDate
import java.time.format.DateTimeFormatter
import java.util.UUID

import org.springframework.cache.annotation.Cacheable
import org.springframework.cache.annotation.CacheEvict
import org.springframework.beans.factory.annotation.Value

@Service
class ProfileService(
    private val userRepository: UserRepository,
    private val auditService: AuditService,
    private val passwordEncoder: PasswordEncoder,
    private val storageService: StorageService
) {

    @Value("\${supabase.s3.bucket}")
    private lateinit var bucketName: String

    companion object {
        private const val ACTION_PROFILE_UPDATE = "PROFILE_UPDATE"
        private const val ACTION_AVATAR_UPLOAD = "AVATAR_UPLOAD"
        private const val ACTION_ACCOUNT_DELETE = "ACCOUNT_DELETE"
    }

    /**
     * Get current user profile
     */
    fun getProfile(userId: UUID): ProfileData {
        val user = userRepository.findById(userId)
            .orElseThrow { throw IllegalArgumentException("User not found") }
        
        return mapToProfileData(user)
    }

    /**
     * Get public profile by ID
     */
    @Cacheable(value = ["publicProfiles"], key = "#userId.toString()")
    fun getPublicProfile(userId: UUID): PublicProfileData {
        val user = userRepository.findById(userId)
            .orElseThrow { throw IllegalArgumentException("User not found") }
        
        if (user.deletedAt != null) {
            throw IllegalArgumentException("User not found")
        }
        
        return PublicProfileData(
            id = user.id.toString(),
            name = user.name,
            avatarUrl = user.avatarUrl ?: user.profilePhotoPath,
            city = user.city,
            country = user.country
        )
    }

    /**
     * Update user profile with optimistic locking
     */
    @CacheEvict(value = ["publicProfiles"], key = "#userId.toString()")
    @Transactional
    fun updateProfile(userId: UUID, request: UpdateProfileRequest): ProfileData {
        val user = userRepository.findById(userId)
            .orElseThrow { throw IllegalArgumentException("User not found") }
        
        request.profileVersion?.let { incomingVersion ->
            if (incomingVersion != user.profileVersion) {
                throw IllegalStateException("Profile has been modified by another request. Please refresh and try again.")
            }
        }
        
        request.name?.let { user.name = it }
        request.bio?.let { user.bio = it }
        request.phone?.let { user.phone = it }
        request.dateOfBirth?.let { 
            user.dateOfBirth = parseDate(it) 
        }
        request.gender?.let { user.gender = it }
        request.city?.let { user.city = it }
        request.country?.let { user.country = it }
        
        user.profileVersion = user.profileVersion + 1
        user.updatedAt = LocalDateTime.now()
        
        val saved = userRepository.save(user)
        
        auditService.log(
            action = ACTION_PROFILE_UPDATE,
            userId = userId,
            details = "Profile updated"
        )
        
        return mapToProfileData(saved)
    }

    /**
     * Upload avatar
     */
    @CacheEvict(value = ["publicProfiles"], key = "#userId.toString()")
    @Transactional
    fun uploadAvatar(userId: UUID, file: MultipartFile): String { // <-- Diubah menjadi MultipartFile
        val user = userRepository.findById(userId)
            .orElseThrow { throw IllegalArgumentException("User not found") }
        
        // 1. HAPUS FOTO LAMA (JIKA ADA)
        // Mengecek avatarUrl dulu. Kalau kosong, ambil dari profilePhotoPath (kolom lama)
        val oldUrl = user.avatarUrl ?: user.profilePhotoPath
        
        oldUrl?.let { url ->
            try {
                val prefix = "/storage/v1/object/public/$bucketName/"
                val objectKey = url.substringAfter(prefix)
                
                if (objectKey.isNotBlank() && objectKey != url) {
                    println("\n🚀 [DEBUG-S3] Mencoba menghapus file lama dengan Object Key: $objectKey")
                    
                    val deleteResult = storageService.deleteFile(objectKey)
                    
                    if (deleteResult.isFailure) {
                        println("❌ [ERROR-S3] Gagal menghapus file: ${deleteResult.exceptionOrNull()?.message}\n")
                    } else {
                        println("✅ [SUCCESS-S3] File lama berhasil dimusnahkan dari Storage!\n")
                    }
                } else {
                    println("⚠️ [WARN-S3] Format URL aneh, gagal mengekstrak S3 Key dari: $url\n")
                }
            } catch (e: Exception) {
                println("❌ [ERROR-S3] Kesalahan sistem saat proses delete: ${e.message}\n")
            }
        }

        // Hapus jejak legacy, paksa sistem pindah sepenuhnya ke avatarUrl
        user.profilePhotoPath = null

        
        // 2 & 3. UPLOAD FOTO BARU
        // StorageService sudah menangani pembuatan path "avatars/{userId}/..."
        val uploadResult = storageService.uploadPublicFile(
            file = file,
            directory = "avatars",
            identifier = userId.toString()
        )
        
        // Ambil URL sukses atau lemparkan exception ke client jika gagal (misal file kebesaran)
        val newAvatarUrl = uploadResult.getOrElse { exception -> 
            throw IllegalArgumentException(exception.message) 
        }
        
        // 4. UPDATE DATABASE
        user.avatarUrl = newAvatarUrl
        user.updatedAt = LocalDateTime.now()
        userRepository.save(user)
        
        // 5. CATAT LOG AUDIT
        auditService.log(
            action = ACTION_AVATAR_UPLOAD,
            userId = userId,
            details = "Avatar updated successfully"
        )
        
        return newAvatarUrl
    }

    /**
     * Delete account (soft delete)
     */
    @CacheEvict(value = ["publicProfiles"], key = "#userId.toString()")
    @Transactional
    fun deleteAccount(userId: UUID, request: DeleteAccountRequest): String {
        val user = userRepository.findById(userId)
            .orElseThrow { throw IllegalArgumentException("User not found") }
        
        if (!passwordEncoder.matches(request.password, user.password)) {
            throw IllegalArgumentException("Invalid password")
        }
        
        user.deletedAt = LocalDateTime.now()
        user.updatedAt = LocalDateTime.now()
        userRepository.save(user)
        
        val auditDetails = if (!request.reason.isNullOrBlank()) {
            "Account deleted. Reason: ${request.reason}"
        } else {
            "Account deleted"
        }
        
        auditService.log(
            action = ACTION_ACCOUNT_DELETE,
            userId = userId,
            details = auditDetails
        )
        
        return user.deletedAt!!.format(DateTimeFormatter.ISO_DATE_TIME)
    }

    private fun mapToProfileData(user: User): ProfileData {
        return ProfileData(
            id = user.id.toString(),
            name = user.name,
            email = user.email,
            role = user.role,
            emailVerifiedAt = user.emailVerifiedAt?.format(DateTimeFormatter.ISO_DATE_TIME),
            bio = user.bio,
            phone = user.phone,
            dateOfBirth = user.dateOfBirth?.format(DateTimeFormatter.ISO_DATE),
            gender = user.gender,
            city = user.city,
            country = user.country,
            avatarUrl = user.avatarUrl ?: user.profilePhotoPath,
            profileVersion = user.profileVersion,
            createdAt = user.createdAt.format(DateTimeFormatter.ISO_DATE_TIME),
            deletedAt = user.deletedAt?.format(DateTimeFormatter.ISO_DATE_TIME)
        )
    }

    private fun parseDate(dateStr: String): LocalDateTime? {
        return try {
            LocalDateTime.parse(dateStr, DateTimeFormatter.ISO_DATE_TIME)
        } catch (e: Exception) {
            try {
                LocalDate.parse(dateStr, DateTimeFormatter.ISO_DATE).atStartOfDay()
            } catch (e2: Exception) {
                null
            }
        }
    }

    fun getCurrentTimestamp(): String {
        return LocalDateTime.now().format(DateTimeFormatter.ISO_DATE_TIME)
    }
}

data class PublicProfileData(
    val id: String = "",
    val name: String = "",
    val avatarUrl: String? = null,
    val city: String? = null,
    val country: String? = null
)
