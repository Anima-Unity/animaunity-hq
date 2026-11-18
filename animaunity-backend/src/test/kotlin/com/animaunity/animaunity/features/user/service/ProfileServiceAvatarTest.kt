package com.animaunity.animaunity.features.user.service

import com.animaunity.animaunity.model.User
import com.animaunity.animaunity.repository.UserRepository
import com.animaunity.animaunity.service.AuditService
import com.animaunity.animaunity.service.StorageService
import org.junit.jupiter.api.AfterEach
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.BeforeEach
import org.junit.jupiter.api.Test
import org.mockito.Mockito
import org.mockito.Mockito.never
import org.mockito.Mockito.verify
import org.springframework.mock.web.MockMultipartFile
import org.springframework.security.crypto.password.PasswordEncoder
import org.springframework.transaction.support.TransactionSynchronization
import org.springframework.transaction.support.TransactionSynchronizationManager
import java.util.Optional
import java.util.UUID

class ProfileServiceAvatarTest {

    private lateinit var userRepository: UserRepository
    private lateinit var auditService: AuditService
    private lateinit var storageService: StorageService
    private lateinit var service: ProfileService

    private val userId = UUID.randomUUID()
    private val bucket = "media"
    private val endpoint = "https://project.supabase.co/storage/v1/s3"

    private val oldKey = "avatars/$userId/old-avatar.jpg"
    private val newKey = "avatars/$userId/new-avatar.jpg"

    private val oldUrl =
        "https://project.supabase.co/storage/v1/object/public/$bucket/$oldKey"

    private val newUrl =
        "https://project.supabase.co/storage/v1/object/public/$bucket/$newKey"

    private val file = MockMultipartFile(
        "avatar",
        "avatar.jpg",
        "image/jpeg",
        byteArrayOf(1, 2, 3)
    )

    @BeforeEach
    fun setUp() {
        userRepository = Mockito.mock(UserRepository::class.java)
        auditService = Mockito.mock(AuditService::class.java)
        storageService = Mockito.mock(StorageService::class.java)

        service = ProfileService(
            userRepository,
            auditService,
            storageService,
            emptyList(),
            Mockito.mock(PasswordEncoder::class.java)
        )

        setPrivateField(service, "bucketName", bucket)
        setPrivateField(service, "storageEndpoint", endpoint)
    }

    @AfterEach
    fun tearDown() {
        if (TransactionSynchronizationManager.isSynchronizationActive()) {
            TransactionSynchronizationManager.clearSynchronization()
        }
    }

    @Test
    fun `successful upload updates canonical avatar and deletes old object only after commit`() {
        val user = User(
            id = userId,
            email = "avatar-test@example.com",
            avatarUrl = oldUrl
        )

        prepareUpload(user)
        beginTransactionSynchronization()

        val result = service.uploadAvatar(userId, file)

        assertEquals(newUrl, result)
        assertEquals(newUrl, user.avatarUrl)
        verify(userRepository).save(user)
        verify(storageService, never()).deleteFile(oldKey)

        completeCommit()

        verify(storageService).deleteFile(oldKey)
        verify(storageService, never()).deleteFile(newKey)
    }

    @Test
    fun `rollback deletes new object and preserves old object`() {
        val user = User(
            id = userId,
            email = "avatar-test@example.com",
            avatarUrl = oldUrl
        )

        prepareUpload(user)
        beginTransactionSynchronization()

        service.uploadAvatar(userId, file)

        completeRollback()

        verify(storageService).deleteFile(newKey)
        verify(storageService, never()).deleteFile(oldKey)
    }

    @Test
    fun `failed upload does not modify user avatar or delete old object`() {
        val user = User(
            id = userId,
            email = "avatar-test@example.com",
            avatarUrl = oldUrl
        )

        Mockito.`when`(userRepository.findById(userId))
            .thenReturn(Optional.of(user))

        Mockito.`when`(
            storageService.uploadPublicFile(file, "avatars", userId.toString())
        ).thenReturn(Result.failure(IllegalStateException("Storage unavailable")))

        beginTransactionSynchronization()

        try {
            service.uploadAvatar(userId, file)
            throw AssertionError("Expected upload failure")
        } catch (exception: IllegalArgumentException) {
            assertEquals("Storage unavailable", exception.message)
        }

        assertEquals(oldUrl, user.avatarUrl)
        verify(userRepository, never()).save(user)
        verify(storageService, never()).deleteFile(oldKey)
        verify(storageService, never()).deleteFile(newKey)
    }

    @Test
    fun `external old avatar URL is never deleted`() {
        val externalUrl = "https://external.example.com/avatar.jpg"

        val user = User(
            id = userId,
            email = "avatar-test@example.com",
            avatarUrl = externalUrl
        )

        prepareUpload(user)
        beginTransactionSynchronization()

        service.uploadAvatar(userId, file)

        completeCommit()

        verify(storageService, never()).deleteFile(oldKey)
        verify(storageService, never()).deleteFile(newKey)
    }

    @Test
    fun `old avatar belonging to another user is never deleted`() {
        val anotherUserId = UUID.randomUUID()
        val foreignKey = "avatars/$anotherUserId/foreign-avatar.jpg"
        val foreignUrl =
            "https://project.supabase.co/storage/v1/object/public/$bucket/$foreignKey"

        val user = User(
            id = userId,
            email = "avatar-test@example.com",
            avatarUrl = foreignUrl
        )

        prepareUpload(user)
        beginTransactionSynchronization()

        service.uploadAvatar(userId, file)

        completeCommit()

        verify(storageService, never()).deleteFile(foreignKey)
        verify(storageService, never()).deleteFile(newKey)
    }

    @Test
    fun `legacy profile photo path is used as old avatar fallback`() {
        val user = User(
            id = userId,
            email = "avatar-test@example.com",
            profilePhotoPath = oldUrl,
            avatarUrl = null
        )

        prepareUpload(user)
        beginTransactionSynchronization()

        service.uploadAvatar(userId, file)

        assertEquals(oldUrl, user.profilePhotoPath)
        assertEquals(newUrl, user.avatarUrl)

        completeCommit()

        verify(storageService).deleteFile(oldKey)
    }

    private fun prepareUpload(user: User) {
        Mockito.`when`(userRepository.findById(userId))
            .thenReturn(Optional.of(user))

        Mockito.`when`(
            storageService.uploadPublicFile(file, "avatars", userId.toString())
        ).thenReturn(Result.success(newUrl))

        Mockito.`when`(userRepository.save(user)).thenReturn(user)
    }

    private fun beginTransactionSynchronization() {
        TransactionSynchronizationManager.initSynchronization()
    }

    private fun completeCommit() {
        val synchronizations = TransactionSynchronizationManager.getSynchronizations()

        synchronizations.forEach { it.afterCommit() }
        synchronizations.forEach {
            it.afterCompletion(TransactionSynchronization.STATUS_COMMITTED)
        }

        TransactionSynchronizationManager.clearSynchronization()
    }

    private fun completeRollback() {
        val synchronizations = TransactionSynchronizationManager.getSynchronizations()

        synchronizations.forEach {
            it.afterCompletion(TransactionSynchronization.STATUS_ROLLED_BACK)
        }

        TransactionSynchronizationManager.clearSynchronization()
    }

    private fun setPrivateField(target: Any, name: String, value: Any) {
        val field = target.javaClass.getDeclaredField(name)
        field.isAccessible = true
        field.set(target, value)
    }
}
