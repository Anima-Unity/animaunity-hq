package com.animaunity.animaunity.config

import java.security.MessageDigest
import java.security.SecureRandom
import java.util.Base64
import javax.crypto.Cipher
import javax.crypto.spec.GCMParameterSpec
import javax.crypto.spec.SecretKeySpec
import org.springframework.beans.factory.annotation.Value
import org.springframework.stereotype.Component
import org.springframework.core.env.Environment

@Component
class CryptoUtils(
    @Value("\${app.security.crypto-key:}") secretKey: String,
    private val environment: Environment? = null
) {
    companion object {
        private const val VERSION_PREFIX = "v2:"
        private const val NONCE_LENGTH = 12
        private const val TAG_LENGTH_BITS = 128
        private const val TAG_LENGTH_BYTES = TAG_LENGTH_BITS / 8
        private const val LEGACY_TRANSFORMATION = "AES/ECB/PKCS5Padding"
        private const val GCM_TRANSFORMATION = "AES/GCM/NoPadding"
    }

    private val random = SecureRandom()

    private val keySpec: SecretKeySpec

    init {
        val resolvedSecretKey = secretKey.takeIf { it.isNotBlank() }
            ?: when {
                environment?.activeProfiles?.contains("development") == true ->
                    "AnimaUnityPdpProtectionSecretKey!"
                environment?.activeProfiles?.contains("test") == true ->
                    "animaunity-test-only-secret"
                else -> throw IllegalArgumentException(
                    "Crypto key must not be blank outside development/test profiles"
                )
            }

        // Preserve the existing SHA-256 derivation for legacy ciphertext.
        val keyBytes = MessageDigest.getInstance("SHA-256")
            .digest(resolvedSecretKey.toByteArray(Charsets.UTF_8))

        keySpec = SecretKeySpec(keyBytes, "AES")
    }

    fun encrypt(unencryptedString: String?): String? {
        if (unencryptedString.isNullOrBlank()) return null

        val nonce = ByteArray(NONCE_LENGTH)
        random.nextBytes(nonce)

        val cipher = Cipher.getInstance(GCM_TRANSFORMATION)
        cipher.init(
            Cipher.ENCRYPT_MODE,
            keySpec,
            GCMParameterSpec(TAG_LENGTH_BITS, nonce)
        )

        val encryptedBytes = cipher.doFinal(
            unencryptedString.toByteArray(Charsets.UTF_8)
        )

        val payload = nonce + encryptedBytes

        return VERSION_PREFIX + Base64.getEncoder().encodeToString(payload)
    }

    fun decrypt(encryptedString: String?): String? {
        if (encryptedString.isNullOrBlank()) return null

        return if (encryptedString.startsWith(VERSION_PREFIX)) {
            decryptV2(encryptedString.removePrefix(VERSION_PREFIX))
        } else {
            decryptLegacy(encryptedString)
        }
    }

    private fun decryptV2(encodedPayload: String): String {
        val payload = Base64.getDecoder().decode(encodedPayload)

        require(payload.size >= NONCE_LENGTH + TAG_LENGTH_BYTES) {
            "Invalid AES-GCM payload"
        }

        val nonce = payload.copyOfRange(0, NONCE_LENGTH)
        val ciphertext = payload.copyOfRange(NONCE_LENGTH, payload.size)

        val cipher = Cipher.getInstance(GCM_TRANSFORMATION)
        cipher.init(
            Cipher.DECRYPT_MODE,
            keySpec,
            GCMParameterSpec(TAG_LENGTH_BITS, nonce)
        )

        // Authentication failures must propagate. Never fall back to legacy
        // decryption for a payload explicitly marked as v2.
        val plaintext = cipher.doFinal(ciphertext)

        return String(plaintext, Charsets.UTF_8)
    }

    private fun decryptLegacy(encodedPayload: String): String {
        val cipher = Cipher.getInstance(LEGACY_TRANSFORMATION)
        cipher.init(Cipher.DECRYPT_MODE, keySpec)

        val plaintext = cipher.doFinal(
            Base64.getDecoder().decode(encodedPayload)
        )

        return String(plaintext, Charsets.UTF_8)
    }
}
