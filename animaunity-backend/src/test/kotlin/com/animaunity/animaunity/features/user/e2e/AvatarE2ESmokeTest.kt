package com.animaunity.animaunity.features.user.e2e

import org.junit.jupiter.api.Test
import org.springframework.boot.test.context.SpringBootTest
import org.springframework.test.context.ActiveProfiles

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.MOCK)
@ActiveProfiles("e2e")
class AvatarE2ESmokeTest {

    @Test
    fun `application context starts with e2e profile`() {
        // Context startup validates database connectivity, Flyway migrations,
        // application wiring, and the isolated E2E configuration.
    }
}
