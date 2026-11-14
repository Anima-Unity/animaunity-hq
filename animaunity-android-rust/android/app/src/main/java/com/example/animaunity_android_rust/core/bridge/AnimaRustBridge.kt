package com.example.animaunity_android_rust.core.bridge

import com.example.animaunity_android_rust.AuthGenericResult
import com.example.animaunity_android_rust.AvatarUploadResult
import com.example.animaunity_android_rust.EmailCheckResult
import com.example.animaunity_android_rust.LoginResult
import com.example.animaunity_android_rust.MfaSetupResult
import com.example.animaunity_android_rust.MfaStatusResult
import com.example.animaunity_android_rust.ProfileResult
import com.example.animaunity_android_rust.SessionCheckResult
import com.example.animaunity_android_rust.SessionListResult
import com.example.animaunity_android_rust.authCheckEmail as uniffiAuthCheckEmail
import com.example.animaunity_android_rust.authCheckSession as uniffiAuthCheckSession
import com.example.animaunity_android_rust.authForgotPassword as uniffiAuthForgotPassword
import com.example.animaunity_android_rust.authGetEmailStatus as uniffiAuthGetEmailStatus
import com.example.animaunity_android_rust.authGetMe as uniffiAuthGetMe
import com.example.animaunity_android_rust.authGetSessions as uniffiAuthGetSessions
import com.example.animaunity_android_rust.authLogin as uniffiAuthLogin
import com.example.animaunity_android_rust.authLogout as uniffiAuthLogout
import com.example.animaunity_android_rust.authMfaDisable as uniffiAuthMfaDisable
import com.example.animaunity_android_rust.authMfaResetRequest as uniffiAuthMfaResetRequest
import com.example.animaunity_android_rust.authMfaResetVerify as uniffiAuthMfaResetVerify
import com.example.animaunity_android_rust.authMfaSetup as uniffiAuthMfaSetup
import com.example.animaunity_android_rust.authMfaStatus as uniffiAuthMfaStatus
import com.example.animaunity_android_rust.authMfaVerify as uniffiAuthMfaVerify
import com.example.animaunity_android_rust.authOauth2 as uniffiAuthOauth2
import com.example.animaunity_android_rust.authRefreshToken as uniffiAuthRefreshToken
import com.example.animaunity_android_rust.authRegister as uniffiAuthRegister
import com.example.animaunity_android_rust.authResendEmailVerification as uniffiAuthResendEmailVerification
import com.example.animaunity_android_rust.authResetPassword as uniffiAuthResetPassword
import com.example.animaunity_android_rust.authRevokeAllSessions as uniffiAuthRevokeAllSessions
import com.example.animaunity_android_rust.authRevokeOtherSessions as uniffiAuthRevokeOtherSessions
import com.example.animaunity_android_rust.authRevokeSession as uniffiAuthRevokeSession
import com.example.animaunity_android_rust.authRevokeToken as uniffiAuthRevokeToken
import com.example.animaunity_android_rust.authUploadAvatar as uniffiAuthUploadAvatar
import com.example.animaunity_android_rust.authVerifyEmail as uniffiAuthVerifyEmail
import com.example.animaunity_android_rust.authVerifyEmailLink as uniffiAuthVerifyEmailLink
import com.example.animaunity_android_rust.authVerifyPasswordResetToken as uniffiAuthVerifyPasswordResetToken
import com.example.animaunity_android_rust.greet as uniffiGreet
import com.example.animaunity_android_rust.uniffiEnsureInitialized
import com.example.animaunity_android_rust.userGetProfile as uniffiUserGetProfile

/**
 * Type-safe Kotlin gateway over the UniFFI Rust core bindings.
 * Encapsulates runtime environment parameters so UI and orchestration layers
 * do not pass storage paths, base URLs, or master keys on every call.
 */
class AnimaRustBridge(
    private val storageDir: String,
    private val apiBaseUrl: String = DEFAULT_API_BASE_URL,
    private val masterKeyHex: String = DEFAULT_MASTER_KEY_HEX
) {
    suspend fun authCheckEmail(email: String): EmailCheckResult =
        uniffiAuthCheckEmail(apiBaseUrl = apiBaseUrl, email = email)

    suspend fun authCheckSession(): SessionCheckResult =
        uniffiAuthCheckSession(storageDir = storageDir, masterKeyHex = masterKeyHex)

    suspend fun authForgotPassword(email: String): AuthGenericResult =
        uniffiAuthForgotPassword(apiBaseUrl = apiBaseUrl, email = email)

    suspend fun authGetEmailStatus(email: String): AuthGenericResult =
        uniffiAuthGetEmailStatus(
            apiBaseUrl = apiBaseUrl,
            email = email,
            storageDir = storageDir,
            masterKeyHex = masterKeyHex
        )

    suspend fun authGetMe(): ProfileResult =
        uniffiAuthGetMe(
            apiBaseUrl = apiBaseUrl,
            storageDir = storageDir,
            masterKeyHex = masterKeyHex
        )

    suspend fun authGetSessions(): SessionListResult =
        uniffiAuthGetSessions(
            apiBaseUrl = apiBaseUrl,
            storageDir = storageDir,
            masterKeyHex = masterKeyHex
        )

    suspend fun authLogin(
        email: String,
        password: String,
        mfaCode: String? = null
    ): LoginResult =
        uniffiAuthLogin(
            apiBaseUrl = apiBaseUrl,
            email = email,
            password = password,
            mfaCode = mfaCode,
            storageDir = storageDir,
            masterKeyHex = masterKeyHex
        )

    suspend fun authLogout(): AuthGenericResult =
        uniffiAuthLogout(
            apiBaseUrl = apiBaseUrl,
            storageDir = storageDir,
            masterKeyHex = masterKeyHex
        )

    suspend fun authMfaDisable(code: String): MfaStatusResult =
        uniffiAuthMfaDisable(
            apiBaseUrl = apiBaseUrl,
            code = code,
            storageDir = storageDir,
            masterKeyHex = masterKeyHex
        )

    suspend fun authMfaResetRequest(email: String): AuthGenericResult =
        uniffiAuthMfaResetRequest(apiBaseUrl = apiBaseUrl, email = email)

    suspend fun authMfaResetVerify(email: String, otpCode: String): AuthGenericResult =
        uniffiAuthMfaResetVerify(
            apiBaseUrl = apiBaseUrl,
            email = email,
            otpCode = otpCode
        )

    suspend fun authMfaSetup(): MfaSetupResult =
        uniffiAuthMfaSetup(
            apiBaseUrl = apiBaseUrl,
            storageDir = storageDir,
            masterKeyHex = masterKeyHex
        )

    suspend fun authMfaStatus(): MfaStatusResult =
        uniffiAuthMfaStatus(
            apiBaseUrl = apiBaseUrl,
            storageDir = storageDir,
            masterKeyHex = masterKeyHex
        )

    suspend fun authMfaVerify(code: String): MfaStatusResult =
        uniffiAuthMfaVerify(
            apiBaseUrl = apiBaseUrl,
            code = code,
            storageDir = storageDir,
            masterKeyHex = masterKeyHex
        )

    suspend fun authOauth2(provider: String, idToken: String): LoginResult =
        uniffiAuthOauth2(
            apiBaseUrl = apiBaseUrl,
            provider = provider,
            idToken = idToken,
            storageDir = storageDir,
            masterKeyHex = masterKeyHex
        )

    suspend fun authRefreshToken(): LoginResult =
        uniffiAuthRefreshToken(
            apiBaseUrl = apiBaseUrl,
            storageDir = storageDir,
            masterKeyHex = masterKeyHex
        )

    suspend fun authRegister(
        name: String,
        email: String,
        password: String,
        passwordConfirmation: String
    ): AuthGenericResult =
        uniffiAuthRegister(
            apiBaseUrl = apiBaseUrl,
            name = name,
            email = email,
            password = password,
            passwordConfirmation = passwordConfirmation
        )

    suspend fun authResendEmailVerification(email: String): AuthGenericResult =
        uniffiAuthResendEmailVerification(apiBaseUrl = apiBaseUrl, email = email)

    suspend fun authResetPassword(
        token: String,
        newPassword: String,
        newPasswordConfirmation: String
    ): AuthGenericResult =
        uniffiAuthResetPassword(
            apiBaseUrl = apiBaseUrl,
            token = token,
            newPassword = newPassword,
            newPasswordConfirmation = newPasswordConfirmation
        )

    suspend fun authRevokeAllSessions(): AuthGenericResult =
        uniffiAuthRevokeAllSessions(
            apiBaseUrl = apiBaseUrl,
            storageDir = storageDir,
            masterKeyHex = masterKeyHex
        )

    suspend fun authRevokeOtherSessions(): AuthGenericResult =
        uniffiAuthRevokeOtherSessions(
            apiBaseUrl = apiBaseUrl,
            storageDir = storageDir,
            masterKeyHex = masterKeyHex
        )

    suspend fun authRevokeSession(sessionId: String): AuthGenericResult =
        uniffiAuthRevokeSession(
            apiBaseUrl = apiBaseUrl,
            sessionId = sessionId,
            storageDir = storageDir,
            masterKeyHex = masterKeyHex
        )

    suspend fun authRevokeToken(refreshToken: String?): AuthGenericResult =
        uniffiAuthRevokeToken(
            apiBaseUrl = apiBaseUrl,
            refreshToken = refreshToken,
            storageDir = storageDir,
            masterKeyHex = masterKeyHex
        )

    suspend fun authUploadAvatar(filePath: String): AvatarUploadResult =
        uniffiAuthUploadAvatar(
            apiBaseUrl = apiBaseUrl,
            filePath = filePath,
            storageDir = storageDir,
            masterKeyHex = masterKeyHex
        )

    suspend fun authVerifyEmail(token: String): AuthGenericResult =
        uniffiAuthVerifyEmail(apiBaseUrl = apiBaseUrl, token = token)

    suspend fun authVerifyEmailLink(token: String): AuthGenericResult =
        uniffiAuthVerifyEmailLink(apiBaseUrl = apiBaseUrl, token = token)

    suspend fun authVerifyPasswordResetToken(token: String): AuthGenericResult =
        uniffiAuthVerifyPasswordResetToken(apiBaseUrl = apiBaseUrl, token = token)

    suspend fun userGetProfile(): ProfileResult =
        uniffiUserGetProfile(
            apiBaseUrl = apiBaseUrl,
            storageDir = storageDir,
            masterKeyHex = masterKeyHex
        )

    companion object {
        const val DEFAULT_API_BASE_URL = "http://127.0.0.1:8080"

        // SECURITY FINDING: Hardcoded MVP master key preserved for parity; migrate to Android Keystore.
        const val DEFAULT_MASTER_KEY_HEX =
            "0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef"

        fun ensureInitialized() {
            uniffiEnsureInitialized()
        }

        fun greet(name: String): String = uniffiGreet(name)
    }
}
