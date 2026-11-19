package com.animaunity.animaunity.features.user.service

import com.animaunity.animaunity.dto.UpdateProfileRequest
import com.animaunity.animaunity.model.User
import com.animaunity.animaunity.repository.UserRepository
import com.animaunity.animaunity.service.AuditService
import com.animaunity.animaunity.service.StorageService
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Assertions.assertNotNull
import org.junit.jupiter.api.Assertions.assertThrows
import org.junit.jupiter.api.BeforeEach
import org.junit.jupiter.api.Test
import org.mockito.Mockito
import org.mockito.Mockito.never
import org.mockito.Mockito.verify
import org.springframework.security.crypto.password.PasswordEncoder
import java.util.Optional
import java.util.UUID

class ProfileServiceUpdateTest {

    private lateinit var userRepository: UserRepository
    private lateinit var auditService: AuditService
    private lateinit var service: ProfileService

    private val userId = UUID.randomUUID()

    @BeforeEach
    fun setUp() {
        userRepository = Mockito.mock(UserRepository::class.java)
        auditService = Mockito.mock(AuditService::class.java)

        service = ProfileService(
            userRepository,
            auditService,
            Mockito.mock(StorageService::class.java),
            emptyList(),
            Mockito.mock(PasswordEncoder::class.java)
        )
    }

    @Test
    fun `successful update persists fields and writes audit log`() {
        val user = existingUser()
        Mockito.`when`(userRepository.findById(userId))
            .thenReturn(Optional.of(user))
        Mockito.`when`(userRepository.saveAndFlush(user)).thenReturn(user)

        val result = service.updateProfile(
            userId,
            UpdateProfileRequest(
                name = "Updated Name",
                bio = "Updated bio",
                phone = "+628123456789",
                dateOfBirth = "1995-04-23",
                gender = "other",
                city = "Bekasi",
                country = "Indonesia",
                profileVersion = 7L
            )
        )

        assertEquals("Updated Name", user.name)
        assertEquals("Updated bio", user.bio)
        assertEquals("+628123456789", user.phone)
        assertEquals("1995-04-23", result.dateOfBirth)
        assertEquals("Bekasi", result.city)
        assertEquals("Indonesia", result.country)
        assertEquals(7L, result.profileVersion)
        assertNotNull(user.updatedAt)

        verify(userRepository).saveAndFlush(user)
        verify(auditService).log(
            "PROFILE_UPDATE", userId, null, null, "Profile updated", null, null
        )
    }

    @Test
    fun `stale profile version rejects update without persistence or audit`() {
        val user = existingUser()
        Mockito.`when`(userRepository.findById(userId))
            .thenReturn(Optional.of(user))

        assertThrows(ProfileVersionConflictException::class.java) {
            service.updateProfile(
                userId,
                UpdateProfileRequest(name = "Stale Name", profileVersion = 6L)
            )
        }

        assertEquals("Original Name", user.name)
        verify(userRepository, never()).saveAndFlush(Mockito.any(User::class.java))
        verify(auditService, never()).log(
            Mockito.anyString(),
            Mockito.any(),
            Mockito.any(),
            Mockito.any(),
            Mockito.any(),
            Mockito.any(),
            Mockito.any()
        )
    }

    @Test
    fun `missing profile version rejects update without persistence`() {
        val user = existingUser()
        Mockito.`when`(userRepository.findById(userId))
            .thenReturn(Optional.of(user))

        assertThrows(ProfileVersionConflictException::class.java) {
            service.updateProfile(
                userId,
                UpdateProfileRequest(name = "Missing Version")
            )
        }

        assertEquals("Original Name", user.name)
        verify(userRepository, never()).saveAndFlush(Mockito.any(User::class.java))
    }

    @Test
    fun `invalid date rejects update before persistence and audit`() {
        val user = existingUser()
        Mockito.`when`(userRepository.findById(userId))
            .thenReturn(Optional.of(user))

        assertThrows(IllegalArgumentException::class.java) {
            service.updateProfile(
                userId,
                UpdateProfileRequest(
                    dateOfBirth = "2025-02-30",
                    profileVersion = 7L
                )
            )
        }

        assertEquals(null, user.dateOfBirth)
        verify(userRepository, never()).saveAndFlush(Mockito.any(User::class.java))
        verify(auditService, never()).log(
            Mockito.anyString(),
            Mockito.any(),
            Mockito.any(),
            Mockito.any(),
            Mockito.any(),
            Mockito.any(),
            Mockito.any()
        )
    }

    private fun existingUser() = User(
        id = userId,
        name = "Original Name",
        email = "profile-update-test@example.com",
        profileVersion = 7L
    )
}
