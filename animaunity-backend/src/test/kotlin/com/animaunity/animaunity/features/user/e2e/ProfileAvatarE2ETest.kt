package com.animaunity.animaunity.features.user.e2e

import com.animaunity.animaunity.model.User
import com.animaunity.animaunity.repository.UserRepository
import com.animaunity.animaunity.service.JwtService
import com.animaunity.animaunity.service.StorageService
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Assertions.assertNotNull
import org.junit.jupiter.api.BeforeEach
import org.junit.jupiter.api.Test
import org.mockito.kotlin.any
import org.mockito.kotlin.eq
import org.mockito.kotlin.never
import org.mockito.kotlin.verify
import org.mockito.kotlin.whenever
import org.springframework.beans.factory.annotation.Autowired
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc
import org.springframework.boot.test.context.SpringBootTest
import org.springframework.http.MediaType
import org.springframework.mock.web.MockMultipartFile
import org.springframework.test.context.ActiveProfiles
import org.springframework.test.context.bean.override.mockito.MockitoBean
import org.springframework.test.web.servlet.MockMvc
import org.springframework.test.web.servlet.request.MockMvcRequestBuilders.multipart
import org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath
import org.springframework.test.web.servlet.result.MockMvcResultMatchers.status
import java.time.LocalDateTime
import java.util.UUID

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.MOCK)
@AutoConfigureMockMvc
@ActiveProfiles("e2e")
class ProfileAvatarE2ETest {

    @Autowired
    private lateinit var mockMvc: MockMvc

    @Autowired
    private lateinit var userRepository: UserRepository

    @Autowired
    private lateinit var jwtService: JwtService

    @field:MockitoBean
    private lateinit var storageService: StorageService

    private lateinit var user: User
    private lateinit var userId: UUID
    private lateinit var token: String

    @BeforeEach
    fun setUp() {
        user = userRepository.saveAndFlush(
            User(
                name = "Avatar E2E User",
                email = "avatar-e2e-${UUID.randomUUID()}@animaunity.test",
                role = "user"
            )
        )

        userId = requireNotNull(user.id)
        token = jwtService.generateToken(userId, user.email, user.role)
    }

    @Test
    fun `upload avatar persists canonical url and deletes previous object after commit`() {
        val oldObjectKey = "avatars/$userId/previous-avatar.jpg"
        val oldAvatarUrl =
            "https://e2e-project.supabase.co/storage/v1/object/public/" +
                "animaunity-e2e-bucket/$oldObjectKey"

        val newObjectKey = "avatars/$userId/new-avatar.jpg"
        val newAvatarUrl =
            "https://e2e-project.supabase.co/storage/v1/object/public/" +
                "animaunity-e2e-bucket/$newObjectKey"

        user.avatarUrl = oldAvatarUrl
        userRepository.saveAndFlush(user)

        whenever(
            storageService.uploadPublicFile(
                any(),
                eq("avatars"),
                eq(userId.toString())
            )
        ).thenReturn(Result.success(newAvatarUrl))

        whenever(storageService.deleteFile(oldObjectKey))
            .thenReturn(Result.success(Unit))

        val file = MockMultipartFile(
            "file",
            "new-avatar.jpg",
            MediaType.IMAGE_JPEG_VALUE,
            byteArrayOf(1, 2, 3, 4)
        )

        mockMvc.perform(
            multipart("/api/v1/users/me/avatar")
                .file(file)
                .header("Authorization", "Bearer $token")
        )
            .andExpect(status().isOk)
            .andExpect(jsonPath("$.data.avatar_url").value(newAvatarUrl))
            .andExpect(jsonPath("$.meta.version").value("1.0"))

        val persistedUser = userRepository.findById(userId).orElseThrow()

        assertEquals(newAvatarUrl, persistedUser.avatarUrl)
        verify(storageService).uploadPublicFile(
            any(),
            eq("avatars"),
            eq(userId.toString())
        )
        verify(storageService).deleteFile(oldObjectKey)
    }

    @Test
    fun `upload rejects unsupported content type without calling storage`() {
        val file = MockMultipartFile(
            "file",
            "avatar.gif",
            MediaType.IMAGE_GIF_VALUE,
            byteArrayOf(1, 2, 3)
        )

        mockMvc.perform(
            multipart("/api/v1/users/me/avatar")
                .file(file)
                .header("Authorization", "Bearer $token")
        )
            .andExpect(status().isBadRequest)
            .andExpect(jsonPath("$.status").value(400))

        verify(storageService, never()).uploadPublicFile(
            any(),
            any(),
            any()
        )
    }

    @Test
    fun `upload requires authentication`() {
        val file = MockMultipartFile(
            "file",
            "avatar.jpg",
            MediaType.IMAGE_JPEG_VALUE,
            byteArrayOf(1, 2, 3)
        )

        mockMvc.perform(
            multipart("/api/v1/users/me/avatar")
                .file(file)
        )
            .andExpect(status().is4xxClientError)

        verify(storageService, never()).uploadPublicFile(
            any(),
            any(),
            any()
        )
    }

    @Test
    fun `upload rejects files larger than five megabytes`() {
        val file = MockMultipartFile(
            "file",
            "oversized-avatar.jpg",
            MediaType.IMAGE_JPEG_VALUE,
            ByteArray(5 * 1024 * 1024 + 1)
        )

        mockMvc.perform(
            multipart("/api/v1/users/me/avatar")
                .file(file)
                .header("Authorization", "Bearer $token")
        )
            .andExpect(status().isPayloadTooLarge)

        verify(storageService, never()).uploadPublicFile(
            any(),
            any(),
            any()
        )
    }

    @Test
    fun `upload rejects deactivated account`() {
        user.deletedAt = LocalDateTime.now()
        userRepository.saveAndFlush(user)

        val file = MockMultipartFile(
            "file",
            "avatar.jpg",
            MediaType.IMAGE_JPEG_VALUE,
            byteArrayOf(1, 2, 3)
        )

        mockMvc.perform(
            multipart("/api/v1/users/me/avatar")
                .file(file)
                .header("Authorization", "Bearer $token")
        )
            .andExpect(status().isUnauthorized)

        verify(storageService, never()).uploadPublicFile(
            any(),
            any(),
            any()
        )
    }

}
