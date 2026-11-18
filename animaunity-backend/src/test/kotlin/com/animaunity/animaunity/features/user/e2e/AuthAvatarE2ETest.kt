package com.animaunity.animaunity.features.user.e2e

import com.animaunity.animaunity.model.User
import com.animaunity.animaunity.repository.UserRepository
import com.animaunity.animaunity.service.JwtService
import org.junit.jupiter.api.BeforeEach
import org.junit.jupiter.api.Test
import org.springframework.beans.factory.annotation.Autowired
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc
import org.springframework.boot.test.context.SpringBootTest
import org.springframework.http.MediaType
import org.springframework.mock.web.MockMultipartFile
import org.springframework.test.context.ActiveProfiles
import org.springframework.test.web.servlet.MockMvc
import org.springframework.test.web.servlet.request.MockMvcRequestBuilders.multipart
import org.springframework.test.web.servlet.result.MockMvcResultMatchers.status
import java.util.UUID

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.MOCK)
@AutoConfigureMockMvc
@ActiveProfiles("e2e")
class AuthAvatarE2ETest {

    @Autowired
    private lateinit var mockMvc: MockMvc

    @Autowired
    private lateinit var userRepository: UserRepository

    @Autowired
    private lateinit var jwtService: JwtService

    private lateinit var token: String

    @BeforeEach
    fun setUp() {
        val user = userRepository.saveAndFlush(
            User(
                name = "Legacy Avatar E2E User",
                email = "legacy-avatar-${UUID.randomUUID()}@animaunity.test",
                role = "user"
            )
        )

        val userId = requireNotNull(user.id)
        token = jwtService.generateToken(userId, user.email, user.role)
    }

    @Test
    fun `legacy auth avatar endpoint is no longer available`() {
        val file = MockMultipartFile(
            "avatar",
            "legacy-avatar.jpg",
            MediaType.IMAGE_JPEG_VALUE,
            byteArrayOf(1, 2, 3, 4)
        )

        mockMvc.perform(
            multipart("/api/v1/auth/me/avatar")
                .file(file)
                .header("Authorization", "Bearer $token")
        )
            .andExpect(status().isUnprocessableEntity)
            .andExpect(
                org.springframework.test.web.servlet.result.MockMvcResultMatchers
                    .jsonPath("$.message")
                    .value("No static resource api/v1/auth/me/avatar.")
            )
    }
}
