package com.animaunity.animaunity.config

import com.animaunity.animaunity.model.User
import jakarta.persistence.EntityManager
import java.security.MessageDigest
import java.util.Base64
import java.util.UUID
import javax.crypto.Cipher
import javax.crypto.spec.SecretKeySpec
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Assertions.assertNotEquals
import org.junit.jupiter.api.Assertions.assertTrue
import org.junit.jupiter.api.Test
import org.springframework.beans.factory.annotation.Autowired
import org.springframework.boot.test.autoconfigure.jdbc.AutoConfigureTestDatabase
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest
import org.springframework.context.annotation.Import
import org.springframework.test.context.ActiveProfiles
import org.springframework.test.context.transaction.TestTransaction
import org.springframework.test.context.TestPropertySource

@DataJpaTest(
    properties = [
        "spring.jpa.hibernate.ddl-auto=validate"
    ]
)
@AutoConfigureTestDatabase(replace = AutoConfigureTestDatabase.Replace.NONE)
@ActiveProfiles("test")
@Import(CryptoUtils::class, AuditConfig::class)
@TestPropertySource(
    properties = ["app.security.crypto-key=animaunity-jpa-test-only-secret"]
)
class PdpAttributeConverterJpaTest {

    @Autowired
    private lateinit var entityManager: EntityManager

    @Test
    fun `persists phone as v2 ciphertext and restores plaintext when loaded`() {
        val plaintext = "+6281234567890"
        val user = persistUser(plaintext)
        val userId = requireNotNull(user.id)

        val storedValue = readStoredPhone(userId)

        assertTrue(storedValue.startsWith("v2:"))
        assertNotEquals(plaintext, storedValue)

        entityManager.clear()

        val reloaded = entityManager.find(User::class.java, userId)
        assertEquals(plaintext, reloaded.phone)
    }

    @Test
    fun `stores encrypted phone in Envers audit history`() {
        val plaintext = "+6281122233344"
        val user = persistUser(plaintext)
        val userId = requireNotNull(user.id)

        // Envers writes audit records at transaction completion.
        TestTransaction.flagForCommit()
        TestTransaction.end()
        TestTransaction.start()

        val auditedValue = entityManager.createNativeQuery(
            "SELECT phone FROM users_aud WHERE id = :id ORDER BY rev DESC LIMIT 1"
        )
            .setParameter("id", userId)
            .singleResult as String

        assertTrue(auditedValue.startsWith("v2:"))
        assertNotEquals(plaintext, auditedValue)
    }

    @Test
    fun `loads legacy ciphertext and rewrites it as v2 on entity update`() {
        val plaintext = "+6289876543210"
        val user = persistUser(null)
        val userId = requireNotNull(user.id)

        entityManager.createNativeQuery(
            "UPDATE users SET phone = :phone WHERE id = :id"
        )
            .setParameter("phone", encryptLegacy(plaintext))
            .setParameter("id", userId)
            .executeUpdate()

        entityManager.clear()

        val reloaded = entityManager.find(User::class.java, userId)
        assertEquals(plaintext, reloaded.phone)

        reloaded.name = "Updated integration-test user"
        entityManager.flush()

        val rewrittenValue = readStoredPhone(userId)
        assertTrue(rewrittenValue.startsWith("v2:"))
        assertNotEquals(plaintext, rewrittenValue)

        entityManager.clear()
        val reloadedAgain = entityManager.find(User::class.java, userId)
        assertEquals(plaintext, reloadedAgain.phone)
    }

    private fun persistUser(phone: String?): User {
        val user = User(
            name = "PDP integration test",
            email = "pdp-${UUID.randomUUID()}@example.test",
            phone = phone
        )
        entityManager.persist(user)
        entityManager.flush()
        return user
    }

    private fun readStoredPhone(userId: UUID): String {
        return entityManager.createNativeQuery(
            "SELECT phone FROM users WHERE id = :id"
        )
            .setParameter("id", userId)
            .singleResult as String
    }

    private fun encryptLegacy(plaintext: String): String {
        val keyBytes = MessageDigest.getInstance("SHA-256")
            .digest(TEST_SECRET.toByteArray(Charsets.UTF_8))
        val key = SecretKeySpec(keyBytes, "AES")
        val cipher = Cipher.getInstance("AES/ECB/PKCS5Padding")
        cipher.init(Cipher.ENCRYPT_MODE, key)
        return Base64.getEncoder().encodeToString(
            cipher.doFinal(plaintext.toByteArray(Charsets.UTF_8))
        )
    }

    companion object {
        private const val TEST_SECRET = "animaunity-jpa-test-only-secret"
    }
}
