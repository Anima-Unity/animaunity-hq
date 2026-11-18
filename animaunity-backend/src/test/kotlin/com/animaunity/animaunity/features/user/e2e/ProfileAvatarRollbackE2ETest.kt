package com.animaunity.animaunity.features.user.e2e

import com.animaunity.animaunity.model.User
import com.animaunity.animaunity.repository.UserRepository
import com.animaunity.animaunity.service.AuditService
import com.animaunity.animaunity.service.JwtService
import com.animaunity.animaunity.service.StorageService
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.BeforeEach
import org.junit.jupiter.api.Test
import org.mockito.kotlin.any
import org.mockito.kotlin.anyOrNull
import org.mockito.kotlin.doThrow
import org.mockito.kotlin.eq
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
import org.springframework.test.web.servlet.result.MockMvcResultMatchers.status
import java.util.UUID

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.MOCK)
@AutoConfigureMockMvc
@ActiveProfiles("e2e")
class ProfileAvatarRollbackE2ETest {

    @Autowired
    private lateinit var mockMvc: MockMvc

    @Autowired
    private lateinit var userRepository: UserRepository

    @Autowired
    private lateinit var jwtService: JwtService

    @field:MockitoBean
    private lateinit var storageService: StorageService

    @field:MockitoBean
    private lateinit var auditService: AuditService

    private lateinit var userId: UUID
    private lateinit var token: String

    @BeforeEach
    fun setUp() {
        val user = userRepository.saveAndFlush(
            User(
                name = "Avatar Rollback User",
                email = "avatar-rollback-${UUID.randomUUID()}@animaunity.test",
                role = "user"
            )
        )

        userId = requireNotNull(user.id)
        token = jwtService.generateToken(userId, user.email, user.role)
    }

    @Test
    fun `failed database transaction deletes newly uploaded avatar and preserves previous url`() {
        val oldAvatarUrl =
            "https://e2e-project.supabase.co/storage/v1/object/public/" +
                "animaunity-e2e-bucket/avatars/$userId/previous-avatar.jpg"

        val newObjectKey = "avatars/$userId/rollback-avatar.jpg"
        val newAvatarUrl =
            "https://e2e-project.supabase.co/storage/v1/object/public/" +
                "animaunity-e2e-bucket/$newObjectKey"

        val user = userRepository.findById(userId).orElseThrow()
        user.avatarUrl = oldAvatarUrl
        userRepository.saveAndFlush(user)

        whenever(
            storageService.uploadPublicFile(
                any(),
                eq("avatars"),
                eq(userId.toString())
            )
        ).thenReturn(Result.success(newAvatarUrl))

        whenever(storageService.deleteFile(newObjectKey))
            .thenReturn(Result.success(Unit))

        doThrow(IllegalStateException("Simulated audit persistence failure"))
            .whenever(auditService)
            .log(
                any(),
                anyOrNull(),
                anyOrNull(),
                anyOrNull(),
                anyOrNull(),
                anyOrNull(),
                anyOrNull()
            )

        val file = MockMultipartFile(
            "file",
            "rollback-avatar.jpg",
            MediaType.IMAGE_JPEG_VALUE,
            byteArrayOf(1, 2, 3, 4)
        )

        mockMvc.perform(
            multipart("/api/v1/users/me/avatar")
                .file(file)
                .header("Authorization", "Bearer $token")
        )
            .andExpect(status().isInternalServerError)

        val persistedUser = userRepository.findById(userId).orElseThrow()
        assertEquals(oldAvatarUrl, persistedUser.avatarUrl)

        verify(storageService).uploadPublicFile(
            any(),
            eq("avatars"),
            eq(userId.toString())
        )
        verify(storageService).deleteFile(newObjectKey)
    }
}
