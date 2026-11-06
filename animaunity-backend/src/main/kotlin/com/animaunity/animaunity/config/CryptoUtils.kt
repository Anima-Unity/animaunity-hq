package com.animaunity.animaunity.config

import java.security.MessageDigest
import java.util.Base64
import javax.crypto.Cipher
import javax.crypto.spec.SecretKeySpec
import org.springframework.beans.factory.annotation.Value
import org.springframework.stereotype.Component

@Component
class CryptoUtils(
    @Value("\${app.security.crypto-key}") private val secretKey: String
) {
    private val algorithm = "AES"

    /**
     * Menghasilkan SecretKeySpec yang valid (Pasti 32 Bytes / 256-bit)
     * Menggunakan SHA-256 Hashing untuk menjamin ukuran bytes yang presisi.
     */
    private fun getSecretKeySpec(): SecretKeySpec {
        val digest = MessageDigest.getInstance("SHA-256")
        val keyBytes = digest.digest(secretKey.toByteArray(Charsets.UTF_8))
        return SecretKeySpec(keyBytes, algorithm)
    }

    fun encrypt(unencryptedString: String?): String? {
        if (unencryptedString.isNullOrBlank()) return null
        val cipher = Cipher.getInstance(algorithm)
        cipher.init(Cipher.ENCRYPT_MODE, getSecretKeySpec())
        val encryptedBytes = cipher.doFinal(unencryptedString.toByteArray(Charsets.UTF_8))
        return Base64.getEncoder().encodeToString(encryptedBytes)
    }

    fun decrypt(encryptedString: String?): String? {
        if (encryptedString.isNullOrBlank()) return null
        val cipher = Cipher.getInstance(algorithm)
        cipher.init(Cipher.DECRYPT_MODE, getSecretKeySpec())
        val decryptedBytes = cipher.doFinal(Base64.getDecoder().decode(encryptedString))
        return String(decryptedBytes, Charsets.UTF_8)
    }
}
