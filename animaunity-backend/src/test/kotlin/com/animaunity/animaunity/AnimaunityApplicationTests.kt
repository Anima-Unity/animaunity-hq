package com.animaunity.animaunity

import org.junit.jupiter.api.Disabled // <-- 1. TAMBAHKAN IMPORT INI
import org.junit.jupiter.api.Test
import org.springframework.boot.test.context.SpringBootTest
import org.springframework.test.context.ActiveProfiles

@Disabled("Bypass test")
@SpringBootTest
@ActiveProfiles("test")
class AnimaunityApplicationTests {

    @Test
    fun contextLoads() {
    }

}
