package com.animaunity.animaunity.features.user.service

import com.animaunity.animaunity.dto.ProfileData
import com.animaunity.animaunity.dto.UpdateProfileRequest
import com.animaunity.animaunity.features.user.dto.DeactivateAccountDto
import com.animaunity.animaunity.features.user.service.verification.DeactivationVerifier
import com.animaunity.animaunity.model.User
import com.animaunity.animaunity.repository.UserRepository
import com.animaunity.animaunity.service.AuditService
import com.animaunity.animaunity.service.StorageService
import org.springframework.stereotype.Service
import org.springframework.transaction.annotation.Transactional
import org.springframework.web.multipart.MultipartFile
import java.time.LocalDateTime
import java.time.LocalDate
import java.time.format.DateTimeFormatter
import java.util.UUID
import java.net.URI
import org.slf4j.LoggerFactory
import org.springframework.transaction.support.TransactionSynchronization
import org.springframework.transaction.support.TransactionSynchronizationManager
import org.springframework.cache.annotation.Cacheable
import org.springframework.cache.annotation.CacheEvict
import org.springframework.beans.factory.annotation.Value
import org.springframework.security.crypto.password.PasswordEncoder
import org.springframework.security.authentication.BadCredentialsException
import com.animaunity.animaunity.features.user.dto.ChangePasswordRequest

@Service
class ProfileService(
    private val userRepository: UserRepository,
    private val auditService: AuditService,
    private val storageService: StorageService,
    private val deactivationVerifiers: List<DeactivationVerifier>,
    private val passwordEncoder: PasswordEncoder
) {

    @Value("\${supabase.s3.bucket}")
    private lateinit var bucketName: String

    @Value("\${supabase.s3.endpoint}")
    private lateinit var storageEndpoint: String

    companion object {
        private const val ACTION_PROFILE_UPDATE = "PROFILE_UPDATE"
        private const val ACTION_AVATAR_UPLOAD = "AVATAR_UPLOAD"
        private const val ACTION_ACCOUNT_DELETE = "ACCOUNT_DELETE"
        private const val ACTION_PASSWORD_CHANGE = "PASSWORD_CHANGE"
        private val logger = LoggerFactory.getLogger(ProfileService::class.java)
    }
    
      /**
     * Change user password (with OAuth restriction)
     */
    @Transactional
    fun changePassword(userId: UUID, request: ChangePasswordRequest) {
        // 1. Validasi konfirmasi password
        if (request.newPassword != request.confirmPassword) {
            throw IllegalArgumentException("Password baru dan konfirmasi password tidak cocok.")
        }

        // 2. Ambil data user
        val user = userRepository.findById(userId)
            .orElseThrow { IllegalArgumentException("User not found") }

        // 3. Blokir pengguna OAuth yang tidak memiliki password lokal
        if (user.password == null) {
            throw IllegalArgumentException("Akun Anda terhubung menggunakan otentikasi sosial (OAuth). Fitur ubah sandi tidak berlaku untuk akun ini.")
        }

        // 4. Verifikasi kecocokan password lama
        if (!passwordEncoder.matches(request.oldPassword, user.password)) {
            throw BadCredentialsException("Password lama yang Anda masukkan salah.")
        }

        // 5. Cegah penggunaan password yang sama dengan yang lama
        if (passwordEncoder.matches(request.newPassword, user.password)) {
            throw IllegalArgumentException("Password baru tidak boleh sama dengan password saat ini.")
        }

        // 6. Update dan simpan
        user.password = passwordEncoder.encode(request.newPassword)
        user.updatedAt = LocalDateTime.now()
        userRepository.save(user)

        // 7. Catat ke Audit Log
        auditService.log(
            action = "PASSWORD_CHANGE", // Pastikan konstanta ini didaftarkan di companion object
            userId = userId,
            details = "User successfully changed their password"
        )
    }


    /**
     * Get current user profile
     */
    fun getProfile(userId: UUID): ProfileData {
        val user = userRepository.findById(userId)
            .orElseThrow { IllegalArgumentException("User not found") }

        return mapToProfileData(user)
    }

    /**
     * Get public profile by ID
     */
    @Cacheable(value = ["publicProfiles"], key = "#userId.toString()")
    fun getPublicProfile(userId: UUID): PublicProfileData {
        val user = userRepository.findById(userId)
            .orElseThrow { IllegalArgumentException("User not found") }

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
            .orElseThrow { IllegalArgumentException("User not found") }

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
     * Upload avatar with transaction-aware storage cleanup.
     *
     * The previous object is deleted only after the database transaction commits.
     * The newly uploaded object is deleted if the transaction rolls back.
     */
    @CacheEvict(value = ["publicProfiles"], key = "#userId.toString()")
    @Transactional
    fun uploadAvatar(userId: UUID, file: MultipartFile): String {
        val user = userRepository.findById(userId)
            .orElseThrow { IllegalArgumentException("User not found") }

        val oldUrl = user.avatarUrl ?: user.profilePhotoPath
        val oldObjectKey = extractAvatarObjectKey(oldUrl, userId)

        val uploadResult = storageService.uploadPublicFile(
            file = file,
            directory = "avatars",
            identifier = userId.toString()
        )

        val newAvatarUrl = uploadResult.getOrElse { exception ->
            throw IllegalArgumentException(
                exception.message ?: "Gagal mengunggah avatar"
            )
        }

        val newObjectKey = extractAvatarObjectKey(newAvatarUrl, userId)
            ?: run {
                logger.error("Generated avatar URL did not match the configured storage location for user {}", userId)
                throw IllegalStateException("URL avatar hasil upload tidak sesuai konfigurasi storage")
            }

        if (!TransactionSynchronizationManager.isSynchronizationActive()) {
            deleteObjectBestEffort(newObjectKey, "new avatar after missing transaction synchronization")
            throw IllegalStateException("Avatar upload requires an active database transaction")
        }

        TransactionSynchronizationManager.registerSynchronization(
            object : TransactionSynchronization {
                override fun afterCommit() {
                    if (oldObjectKey != null && oldObjectKey != newObjectKey) {
                        deleteObjectBestEffort(oldObjectKey, "previous avatar after transaction commit")
                    }
                }

                override fun afterCompletion(status: Int) {
                    if (status == TransactionSynchronization.STATUS_ROLLED_BACK) {
                        deleteObjectBestEffort(newObjectKey, "new avatar after transaction rollback")
                    }
                }
            }
        )

        // avatar_url is canonical. Keep profile_photo_path intact for legacy compatibility.
        user.avatarUrl = newAvatarUrl
        user.updatedAt = LocalDateTime.now()
        userRepository.save(user)

        auditService.log(
            action = ACTION_AVATAR_UPLOAD,
            userId = userId,
            details = "Avatar updated successfully"
        )

        return newAvatarUrl
    }

    /**
     * Extract an avatar object key only from this application's configured
     * Supabase endpoint, bucket, and the authenticated user's avatar directory.
     */
    private fun extractAvatarObjectKey(url: String?, userId: UUID): String? {
        if (url.isNullOrBlank()) return null

        return try {
            val configuredBaseUrl = storageEndpoint
                .substringBefore("/storage/v1/s3")
                .trimEnd('/')
            val baseUri = URI(configuredBaseUrl)
            val avatarUri = URI(url)

            if (
                avatarUri.scheme != baseUri.scheme ||
                !avatarUri.host.equals(baseUri.host, ignoreCase = true) ||
                avatarUri.port != baseUri.port ||
                avatarUri.rawQuery != null ||
                avatarUri.rawFragment != null ||
                avatarUri.rawUserInfo != null
            ) {
                return null
            }

            val basePath = baseUri.path.trimEnd('/')
            val expectedPathPrefix =
                "$basePath/storage/v1/object/public/$bucketName/"
            val avatarPath = avatarUri.path ?: return null

            if (!avatarPath.startsWith(expectedPathPrefix)) return null

            val objectKey = avatarPath.removePrefix(expectedPathPrefix)
            val expectedUserPrefix = "avatars/$userId/"

            if (
                !objectKey.startsWith(expectedUserPrefix) ||
                objectKey.endsWith("/") ||
                objectKey.contains('\\') ||
                objectKey.split('/').any { it.isBlank() || it == "." || it == ".." }
            ) {
                return null
            }

            objectKey
        } catch (exception: Exception) {
            logger.warn("Unable to parse avatar storage URL for user {}", userId, exception)
            null
        }
    }

    /**
     * Storage cleanup is best-effort and must never undo a committed profile update.
     */
    private fun deleteObjectBestEffort(objectKey: String, reason: String) {
        try {
            val result = storageService.deleteFile(objectKey)
            result.exceptionOrNull()?.let { exception ->
                logger.warn("Failed to delete {} (object key: {})", reason, objectKey, exception)
            }
        } catch (exception: Exception) {
            logger.warn("Unexpected error while deleting {} (object key: {})", reason, objectKey, exception)
        }
    }

    /**
     * Delete account (soft delete) - supports both regular and OAuth users
     */
    @CacheEvict(value = ["publicProfiles"], key = "#userId.toString()")
    @Transactional
    fun deleteAccount(userId: UUID, request: DeactivateAccountDto): String {
        val user = userRepository.findById(userId)
            .orElseThrow { IllegalArgumentException("User not found") }

        // Pilih verifier yang cocok berdasarkan tipe user
        val verifier = deactivationVerifiers.firstOrNull { it.supports(user) }
            ?: throw IllegalStateException("No verifier found for user type")

        // Jalankan verifikasi
        verifier.verify(user, request)

        // Soft delete
        user.deletedAt = LocalDateTime.now()
        user.deactivationReason = request.reason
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