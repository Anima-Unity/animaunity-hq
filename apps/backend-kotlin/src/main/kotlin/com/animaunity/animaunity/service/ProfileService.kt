package com.animaunity.animaunity.service

import org.springframework.security.crypto.password.PasswordEncoder
import com.animaunity.animaunity.dto.DeleteAccountRequest

import com.animaunity.animaunity.dto.ProfileData
import com.animaunity.animaunity.dto.UpdateProfileRequest
import com.animaunity.animaunity.model.User
import com.animaunity.animaunity.repository.UserRepository
import org.springframework.stereotype.Service
import org.springframework.transaction.annotation.Transactional
import java.time.LocalDateTime
import java.time.LocalDate
import java.time.format.DateTimeFormatter
import java.util.UUID

import org.springframework.cache.annotation.Cacheable
import org.springframework.cache.annotation.CacheEvict


@Service
class ProfileService(
    private val userRepository: UserRepository,
    private val auditService: AuditService,
    private val passwordEncoder: PasswordEncoder
) {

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
    // Menambah cache baru saat profil dibaca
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
            // Fallback logic di sini
            avatarUrl = user.avatarUrl ?: user.profilePhotoPath,
            city = user.city,
            country = user.country
        )
    }


    /**
     * Update user profile with optimistic locking
     */
    // Menghapus cache lama saat profil diupdate
    @CacheEvict(value = ["publicProfiles"], key = "#userId.toString()")
    @Transactional
    fun updateProfile(userId: UUID, request: UpdateProfileRequest): ProfileData {
        val user = userRepository.findById(userId)
            .orElseThrow { throw IllegalArgumentException("User not found") }
        
        // Optimistic locking check
        request.profileVersion?.let { incomingVersion ->
            if (incomingVersion != user.profileVersion) {
                throw IllegalStateException("Profile has been modified by another request. Please refresh and try again.")
            }
        }
        
        // Update fields
        request.name?.let { user.name = it }
        request.bio?.let { user.bio = it }
        request.phone?.let { user.phone = it }
        request.dateOfBirth?.let { 
            user.dateOfBirth = parseDate(it) 
        }
        request.gender?.let { user.gender = it }
        request.city?.let { user.city = it }
        request.country?.let { user.country = it }
        
        // Increment version
        user.profileVersion = user.profileVersion + 1
        user.updatedAt = LocalDateTime.now()
        
        val saved = userRepository.save(user)
        
        // Audit log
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
    fun uploadAvatar(userId: UUID, avatarData: ByteArray, contentType: String): String {
        val user = userRepository.findById(userId)
            .orElseThrow { throw IllegalArgumentException("User not found") }
        
        // Create multipart file from bytes (simplified - would need proper multipart handling in real impl)
        // For now, return placeholder URL since StorageService expects MultipartFile
        val avatarUrl = "https://storage.animaunity.com/avatars/$userId.jpg"
        
        // Delete old avatar if exists
        user.avatarUrl?.let { oldUrl ->
            try {
                // Would call storageService.deleteFile(oldUrl)
            } catch (e: Exception) {
                // Ignore deletion errors
            }
        }
        
        user.avatarUrl = avatarUrl
        user.updatedAt = LocalDateTime.now()
        userRepository.save(user)
        
        // Audit log
        auditService.log(
            action = ACTION_AVATAR_UPLOAD,
            userId = userId,
            details = "Avatar uploaded"
        )
        
        return avatarUrl
    }

    /**
     * Delete account (soft delete)
     */
    @CacheEvict(value = ["publicProfiles"], key = "#userId.toString()")
    @Transactional
    fun deleteAccount(userId: UUID, request: DeleteAccountRequest): String {
        val user = userRepository.findById(userId)
            .orElseThrow { throw IllegalArgumentException("User not found") }
        
        // Verifikasi password (asumsi field di entity bernama 'password')
        if (!passwordEncoder.matches(request.password, user.password)) {
            throw IllegalArgumentException("Invalid password")
        }
        
        // Soft delete
        user.deletedAt = LocalDateTime.now()
        user.updatedAt = LocalDateTime.now()
        userRepository.save(user)
        
        // Audit log mencatat reason jika diberikan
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
            // Fallback logic di sini
            avatarUrl = user.avatarUrl ?: user.profilePhotoPath,
            profileVersion = user.profileVersion,
            createdAt = user.createdAt.format(DateTimeFormatter.ISO_DATE_TIME),
            deletedAt = user.deletedAt?.format(DateTimeFormatter.ISO_DATE_TIME)
        )
    }


    private fun parseDate(dateStr: String): LocalDateTime? {
        return try {
            // 1. Coba parse sebagai DateTime lengkap (jika frontend ngirim ISO_DATE_TIME)
            LocalDateTime.parse(dateStr, DateTimeFormatter.ISO_DATE_TIME)
        } catch (e: Exception) {
            try {
                // 2. Jika gagal, parse sebagai format YYYY-MM-DD, lalu set jam ke 00:00:00
                LocalDate.parse(dateStr, DateTimeFormatter.ISO_DATE).atStartOfDay()
            } catch (e2: Exception) {
                // 3. Menyerah dan return null jika string benar-benar hancur
                null
            }
        }
    }

    fun getCurrentTimestamp(): String {
        return LocalDateTime.now().format(DateTimeFormatter.ISO_DATE_TIME)
    }
}

// Public profile data class for public endpoint
data class PublicProfileData(
    val id: String = "",
    val name: String = "",
    val avatarUrl: String? = null,
    val city: String? = null,
    val country: String? = null
)
