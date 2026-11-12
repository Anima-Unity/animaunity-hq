package com.animaunity.animaunity.config

import java.security.MessageDigest
import java.util.Base64
import javax.crypto.Cipher
import javax.crypto.spec.SecretKeySpec
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertNotEquals
import kotlin.test.assertNull
import kotlin.test.assertFails
import kotlin.test.assertTrue

class CryptoUtilsTest {

    private val secret = "crypto-unit-test-key-never-use-in-production"
    private val cryptoUtils = CryptoUtils(secret)

    @Test
    fun `encrypt and decrypt round trip with GCM`() {
        val plaintext = "+6281234567890"

        val encrypted = cryptoUtils.encrypt(plaintext)

        assertTrue(encrypted!!.startsWith("v2:"))
        assertEquals(plaintext, cryptoUtils.decrypt(encrypted))
    }

    @Test
    fun `encrypt uses a fresh nonce for each operation`() {
        val plaintext = "+6281234567890"

        val first = cryptoUtils.encrypt(plaintext)
        val second = cryptoUtils.encrypt(plaintext)

        assertNotEquals(first, second)
        assertEquals(plaintext, cryptoUtils.decrypt(first))
        assertEquals(plaintext, cryptoUtils.decrypt(second))
    }

    @Test
    fun `decrypt remains compatible with legacy AES ECB ciphertext`() {
        val plaintext = "+6281234567890"
        val legacyCiphertext = encryptLegacy(plaintext)

        assertEquals(plaintext, cryptoUtils.decrypt(legacyCiphertext))
    }

    @Test
    fun `GCM authentication rejects modified ciphertext`() {
        val encrypted = cryptoUtils.encrypt("+6281234567890")!!
        val encodedPayload = encrypted.removePrefix("v2:")
        val payload = Base64.getDecoder().decode(encodedPayload)

        payload[payload.lastIndex] = (payload.last().toInt() xor 1).toByte()

        val tampered = "v2:" + Base64.getEncoder().encodeToString(payload)

        assertFails {
            cryptoUtils.decrypt(tampered)
        }
    }

    @Test
    fun `blank values remain null`() {
        assertNull(cryptoUtils.encrypt(null))
        assertNull(cryptoUtils.encrypt(""))
        assertNull(cryptoUtils.encrypt("   "))
        assertNull(cryptoUtils.decrypt(null))
        assertNull(cryptoUtils.decrypt(""))
    }

    private fun encryptLegacy(plaintext: String): String {
        val keyBytes = MessageDigest.getInstance("SHA-256")
            .digest(secret.toByteArray(Charsets.UTF_8))

        val key = SecretKeySpec(keyBytes, "AES")
        val cipher = Cipher.getInstance("AES/ECB/PKCS5Padding")
        cipher.init(Cipher.ENCRYPT_MODE, key)

        return Base64.getEncoder().encodeToString(
            cipher.doFinal(plaintext.toByteArray(Charsets.UTF_8))
        )
    }
}
