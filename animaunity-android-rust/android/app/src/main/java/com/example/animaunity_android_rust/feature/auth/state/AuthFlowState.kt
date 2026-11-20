package com.example.animaunity_android_rust.feature.auth.state

import android.content.Context
import androidx.compose.runtime.Composable
import androidx.compose.runtime.Stable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.saveable.listSaver
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import com.example.animaunity_android_rust.BuildConfig
import com.example.animaunity_android_rust.feature.auth.GoogleSignInHelper
import com.example.animaunity_android_rust.feature.auth.GoogleSignInOutcome
import com.example.animaunity_android_rust.core.bridge.AnimaRustBridge
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.launch

@Stable
class AuthFlowState(
    private val bridge: AnimaRustBridge,
    private val coroutineScope: CoroutineScope,
    private val onAuthenticated: (name: String, email: String, avatarUrl: String?) -> Unit,
    private val onNavigateToMfa: () -> Unit,
    private val onNavigateToVerifyEmail: () -> Unit,
    private val onNavigateToLogin: () -> Unit,
    private val onNavigateToForgotCode: () -> Unit,
    private val onNavigateToResetPassword: () -> Unit
) {
    var pendingEmail by mutableStateOf("")
    var loginPrefilledEmail by mutableStateOf("")
    var loginInfoMessage by mutableStateOf<String?>(null)

    var loginLoading by mutableStateOf(false)
    var loginError by mutableStateOf<String?>(null)

    var registerLoading by mutableStateOf(false)
    var registerError by mutableStateOf<String?>(null)

    var verifyLoading by mutableStateOf(false)
    var verifyError by mutableStateOf<String?>(null)
    var verifyInfo by mutableStateOf<String?>(null)

    var mfaPendingEmail by mutableStateOf("")
    var mfaPendingPassword by mutableStateOf("")
    private var mfaPendingGoogleIdToken: String? = null
    var mfaLoading by mutableStateOf(false)
    var mfaError by mutableStateOf<String?>(null)
    var mfaInfo by mutableStateOf<String?>(null)
    var mfaEmergencyOtpSent by mutableStateOf(false)

    var resetEmail by mutableStateOf("")
    var resetToken by mutableStateOf("")
    var resetLoading by mutableStateOf(false)
    var resetError by mutableStateOf<String?>(null)

    private var authSessionEpoch: Long = 0L

    fun clearMfaChallengeState() {
        authSessionEpoch++
        mfaPendingEmail = ""
        mfaPendingPassword = ""
        mfaPendingGoogleIdToken = null
        mfaLoading = false
        mfaError = null
        mfaInfo = null
        mfaEmergencyOtpSent = false
    }

    fun clearResetToken() {
        resetToken = ""
    }

    fun resetAll() {
        authSessionEpoch++
        pendingEmail = ""
        loginPrefilledEmail = ""
        loginInfoMessage = null
        loginLoading = false
        loginError = null
        registerLoading = false
        registerError = null
        verifyLoading = false
        verifyError = null
        verifyInfo = null
        mfaPendingEmail = ""
        mfaPendingPassword = ""
        mfaPendingGoogleIdToken = null
        mfaLoading = false
        mfaError = null
        mfaInfo = null
        mfaEmergencyOtpSent = false
        resetEmail = ""
        resetToken = ""
        resetLoading = false
        resetError = null
    }

    fun handleEmailVerificationDeepLink(token: String?, email: String?) {
        val epoch = authSessionEpoch
        coroutineScope.launch {
            if (!token.isNullOrEmpty()) {
                verifyLoading = true
                verifyError = null
                try {
                    val res = bridge.authVerifyEmailLink(token)
                    if (epoch != authSessionEpoch) return@launch
                    verifyLoading = false
                    if (res.success) {
                        loginPrefilledEmail = email ?: pendingEmail
                        loginInfoMessage = "Email berhasil diverifikasi! Silakan masuk dengan kata sandi kamu."
                        onNavigateToLogin()
                    } else {
                        verifyError = res.message ?: "Tautan verifikasi tidak valid atau telah kadaluarsa."
                        onNavigateToVerifyEmail()
                    }
                } catch (e: Exception) {
                    if (epoch != authSessionEpoch) return@launch
                    verifyLoading = false
                    verifyError = e.message ?: "Terjadi kesalahan saat memproses tautan verifikasi."
                    onNavigateToVerifyEmail()
                }
            } else if (!email.isNullOrEmpty()) {
                loginPrefilledEmail = email
                loginInfoMessage = "Email berhasil diverifikasi! Silakan masuk."
                onNavigateToLogin()
            }
        }
    }

    fun startGoogleOAuth(context: Context, fromRegister: Boolean) {
        if (loginLoading || registerLoading) return
        if (fromRegister) {
            registerLoading = true
            registerError = null
        } else {
            loginLoading = true
            loginError = null
        }
        val epoch = authSessionEpoch

        coroutineScope.launch {
            when (val outcome = GoogleSignInHelper.requestIdToken(
                context = context,
                webClientId = BuildConfig.GOOGLE_WEB_CLIENT_ID
            )) {
                is GoogleSignInOutcome.Success -> {
                    try {
                        val result = bridge.authOauth2(provider = "google", idToken = outcome.idToken)
                        if (epoch != authSessionEpoch) return@launch
                        loginLoading = false
                        registerLoading = false

                        if (result.success && result.user != null) {
                            onAuthenticated(
                                result.user!!.name,
                                result.user!!.email,
                                result.user!!.avatarUrl
                            )
                        } else if (result.mfaRequired) {
                            mfaPendingEmail = result.user?.email.orEmpty()
                            mfaPendingPassword = ""
                            mfaPendingGoogleIdToken = outcome.idToken
                            mfaError = null
                            mfaInfo = null
                            mfaEmergencyOtpSent = false
                            onNavigateToMfa()
                        } else {
                            val msg = result.message ?: "Autentikasi Google gagal."
                            if (fromRegister) registerError = msg else loginError = msg
                        }
                    } catch (e: Exception) {
                        if (epoch != authSessionEpoch) return@launch
                        loginLoading = false
                        registerLoading = false
                        val msg = e.message ?: "Terjadi kesalahan saat verifikasi Google."
                        if (fromRegister) registerError = msg else loginError = msg
                    }
                }

                GoogleSignInOutcome.Cancelled -> {
                    if (epoch != authSessionEpoch) return@launch
                    loginLoading = false
                    registerLoading = false
                }

                is GoogleSignInOutcome.Failure -> {
                    if (epoch != authSessionEpoch) return@launch
                    loginLoading = false
                    registerLoading = false
                    if (fromRegister) {
                        registerError = outcome.message
                    } else {
                        loginError = outcome.message
                    }
                }
            }
        }
    }

    fun login(email: String, password: String) {
        if (loginLoading) return
        loginLoading = true
        loginError = null
        loginInfoMessage = null
        val epoch = authSessionEpoch
        coroutineScope.launch {
            try {
                val result = bridge.authLogin(email = email, password = password, mfaCode = null)
                if (epoch != authSessionEpoch) return@launch
                loginLoading = false
                if (result.success && result.user != null) {
                    onAuthenticated(
                        result.user!!.name,
                        result.user!!.email,
                        result.user!!.avatarUrl
                    )
                } else if (result.mfaRequired) {
                    mfaPendingEmail = email
                    mfaPendingPassword = password
                    mfaError = null
                    mfaInfo = null
                    mfaEmergencyOtpSent = false
                    onNavigateToMfa()
                } else {
                    loginError = result.message ?: "Login gagal. Periksa email dan kata sandi."
                }
            } catch (e: Exception) {
                if (epoch != authSessionEpoch) return@launch
                loginLoading = false
                loginError = e.message ?: "Terjadi kesalahan saat login."
            }
        }
    }

    fun register(name: String, email: String, password: String) {
        if (registerLoading) return
        registerLoading = true
        registerError = null
        val epoch = authSessionEpoch
        coroutineScope.launch {
            try {
                val res = bridge.authRegister(
                    name = name,
                    email = email,
                    password = password,
                    passwordConfirmation = password
                )
                if (epoch != authSessionEpoch) return@launch
                registerLoading = false
                if (res.success) {
                    pendingEmail = email
                    verifyError = null
                    verifyInfo = res.message
                    onNavigateToVerifyEmail()
                } else {
                    registerError = res.message ?: "Pendaftaran gagal."
                }
            } catch (e: Exception) {
                if (epoch != authSessionEpoch) return@launch
                registerLoading = false
                registerError = e.message ?: "Terjadi kesalahan saat mendaftar."
            }
        }
    }

    fun checkEmailVerified(targetEmail: String) {
        if (verifyLoading) return
        verifyLoading = true
        verifyError = null
        val epoch = authSessionEpoch
        coroutineScope.launch {
            try {
                val checkRes = bridge.authCheckEmail(targetEmail)
                if (epoch != authSessionEpoch) return@launch
                if (checkRes.success && checkRes.verified) {
                    verifyLoading = false
                    loginPrefilledEmail = targetEmail
                    loginInfoMessage = "Email sudah diverifikasi! Silakan masuk."
                    onNavigateToLogin()
                } else {
                    val statusRes = bridge.authGetEmailStatus(targetEmail)
                    if (epoch != authSessionEpoch) return@launch
                    verifyLoading = false
                    if (statusRes.success) {
                        loginPrefilledEmail = targetEmail
                        loginInfoMessage = "Email sudah diverifikasi! Silakan masuk."
                        onNavigateToLogin()
                    } else {
                        verifyError = statusRes.message
                            ?: checkRes.message
                            ?: "Email belum diverifikasi."
                    }
                }
            } catch (e: Exception) {
                if (epoch != authSessionEpoch) return@launch
                verifyLoading = false
                verifyError = e.message ?: "Gagal mengecek status email."
            }
        }
    }

    fun resendVerificationEmail(targetEmail: String) {
        verifyInfo = null
        verifyError = null
        val epoch = authSessionEpoch
        coroutineScope.launch {
            val res = bridge.authResendEmailVerification(targetEmail)
            if (epoch != authSessionEpoch) return@launch
            if (res.success) {
                verifyInfo = "Email verifikasi baru berhasil dikirim!"
            } else {
                verifyError = res.message ?: "Gagal mengirim ulang email."
            }
        }
    }

    fun submitMfaChallenge(code: String) {
        if (mfaLoading) return
        mfaLoading = true
        mfaError = null
        mfaInfo = null
        val epoch = authSessionEpoch
        val emailSnapshot = mfaPendingEmail
        val passwordSnapshot = mfaPendingPassword
        val googleTokenSnapshot = mfaPendingGoogleIdToken

        coroutineScope.launch {
            try {
                when {
                    emailSnapshot.isNotBlank() && passwordSnapshot.isNotBlank() -> {
                        val res = bridge.authLogin(
                            email = emailSnapshot,
                            password = passwordSnapshot,
                            mfaCode = code
                        )
                        if (epoch != authSessionEpoch) return@launch
                        mfaLoading = false
                        if (res.success && res.user != null) {
                            clearMfaChallengeState()
                            onAuthenticated(
                                res.user!!.name,
                                res.user!!.email,
                                res.user!!.avatarUrl
                            )
                        } else {
                            mfaError = res.message ?: "Kode MFA tidak valid."
                        }
                    }
                    !googleTokenSnapshot.isNullOrBlank() -> {
                        val res = bridge.authOauth2(
                            provider = "google",
                            idToken = googleTokenSnapshot,
                            mfaCode = code
                        )
                        if (epoch != authSessionEpoch) return@launch
                        mfaLoading = false
                        if (res.success && res.user != null) {
                            clearMfaChallengeState()
                            onAuthenticated(
                                res.user!!.name,
                                res.user!!.email,
                                res.user!!.avatarUrl
                            )
                        } else {
                            mfaError = res.message ?: "Kode MFA tidak valid."
                        }
                    }
                    emailSnapshot.isNotBlank() -> {
                        mfaLoading = false
                        mfaError = "Sesi login telah berakhir. Silakan kembali dan masuk lagi."
                    }
                    else -> {
                        val res = bridge.authMfaVerify(code)
                        if (epoch != authSessionEpoch) return@launch
                        mfaLoading = false
                        if (res.success) {
                            clearMfaChallengeState()
                            onAuthenticated("", "", null)
                        } else {
                            mfaError = res.message ?: "Verifikasi MFA gagal."
                        }
                    }
                }
            } catch (e: Exception) {
                if (epoch != authSessionEpoch) return@launch
                mfaLoading = false
                mfaError = e.message ?: "Terjadi kesalahan saat verifikasi MFA."
            }
        }
    }

    fun requestEmergencyMfaReset(targetEmail: String) {
        if (mfaLoading) return
        mfaLoading = true
        mfaError = null
        mfaInfo = null
        val epoch = authSessionEpoch
        coroutineScope.launch {
            val res = bridge.authMfaResetRequest(targetEmail)
            if (epoch != authSessionEpoch) return@launch
            mfaLoading = false
            if (res.success) {
                mfaEmergencyOtpSent = true
                mfaInfo = res.message ?: "Kode OTP reset 2FA telah dikirim ke email."
            } else {
                mfaError = res.message ?: "Gagal mengirim OTP reset 2FA."
            }
        }
    }

    fun verifyEmergencyMfaReset(targetEmail: String, otpCode: String) {
        if (mfaLoading) return
        mfaLoading = true
        mfaError = null
        val epoch = authSessionEpoch
        val emailSnapshot = mfaPendingEmail
        val passwordSnapshot = mfaPendingPassword
        val googleTokenSnapshot = mfaPendingGoogleIdToken

        coroutineScope.launch {
            try {
                val resetRes = bridge.authMfaResetVerify(targetEmail, otpCode)
                if (epoch != authSessionEpoch) return@launch
                if (!resetRes.success) {
                    mfaLoading = false
                    mfaError = resetRes.message ?: "Kode OTP reset 2FA tidak valid."
                    return@launch
                }

                mfaEmergencyOtpSent = false
                mfaInfo = null
                when {
                    emailSnapshot.equals(targetEmail, ignoreCase = true) &&
                        passwordSnapshot.isNotBlank() -> {
                        val loginRes = bridge.authLogin(
                            email = emailSnapshot,
                            password = passwordSnapshot,
                            mfaCode = null
                        )
                        if (epoch != authSessionEpoch) return@launch
                        mfaLoading = false
                        clearMfaChallengeState()
                        if (loginRes.success && loginRes.user != null) {
                            onAuthenticated(
                                loginRes.user!!.name,
                                loginRes.user!!.email,
                                loginRes.user!!.avatarUrl
                            )
                        } else {
                            loginPrefilledEmail = targetEmail
                            loginInfoMessage = "2FA berhasil direset. Silakan masuk kembali."
                            onNavigateToLogin()
                        }
                    }
                    emailSnapshot.equals(targetEmail, ignoreCase = true) &&
                        !googleTokenSnapshot.isNullOrBlank() -> {
                        try {
                            val oauthRes = bridge.authOauth2(
                                provider = "google",
                                idToken = googleTokenSnapshot,
                                mfaCode = null
                            )
                            if (epoch != authSessionEpoch) return@launch
                            mfaLoading = false
                            clearMfaChallengeState()
                            if (oauthRes.success && oauthRes.user != null) {
                                onAuthenticated(
                                    oauthRes.user!!.name,
                                    oauthRes.user!!.email,
                                    oauthRes.user!!.avatarUrl
                                )
                            } else {
                                loginPrefilledEmail = targetEmail
                                loginInfoMessage = "2FA berhasil direset. Silakan masuk kembali dengan Google."
                                onNavigateToLogin()
                            }
                        } catch (_: Exception) {
                            if (epoch != authSessionEpoch) return@launch
                            mfaLoading = false
                            clearMfaChallengeState()
                            loginPrefilledEmail = targetEmail
                            loginInfoMessage = "2FA berhasil direset. Silakan masuk kembali dengan Google."
                            onNavigateToLogin()
                        }
                    }
                    else -> {
                        mfaLoading = false
                        clearMfaChallengeState()
                        loginPrefilledEmail = targetEmail
                        loginInfoMessage = "2FA berhasil direset. Silakan masuk."
                        onNavigateToLogin()
                    }
                }
            } catch (e: Exception) {
                if (epoch != authSessionEpoch) return@launch
                mfaLoading = false
                mfaError = e.message ?: "Terjadi kesalahan saat mereset 2FA."
            }
        }
    }

    fun sendPasswordResetCode(email: String) {
        if (resetLoading) return
        resetLoading = true
        resetError = null
        val epoch = authSessionEpoch
        coroutineScope.launch {
            val res = bridge.authForgotPassword(email)
            if (epoch != authSessionEpoch) return@launch
            resetLoading = false
            if (res.success) {
                resetEmail = email
                resetError = null
                onNavigateToForgotCode()
            } else {
                resetError = res.message ?: "Gagal mengirim kode reset."
            }
        }
    }

    fun verifyPasswordResetCode(code: String) {
        if (resetLoading) return
        resetLoading = true
        resetError = null
        val epoch = authSessionEpoch
        coroutineScope.launch {
            val res = bridge.authVerifyPasswordResetToken(code)
            if (epoch != authSessionEpoch) return@launch
            resetLoading = false
            if (res.success) {
                resetToken = code
                resetError = null
                onNavigateToResetPassword()
            } else {
                resetError = res.message
                    ?: "Kode verifikasi salah atau sudah kedaluwarsa."
            }
        }
    }

    fun resendPasswordResetCode() {
        resetError = null
        val epoch = authSessionEpoch
        val targetEmail = resetEmail
        coroutineScope.launch {
            if (epoch != authSessionEpoch) return@launch
            bridge.authForgotPassword(targetEmail)
        }
    }

    fun submitNewPassword(newPassword: String) {
        if (resetLoading) return
        resetLoading = true
        resetError = null
        val epoch = authSessionEpoch
        val tokenSnapshot = resetToken
        coroutineScope.launch {
            val res = bridge.authResetPassword(
                token = tokenSnapshot,
                newPassword = newPassword,
                newPasswordConfirmation = newPassword
            )
            if (epoch != authSessionEpoch) return@launch
            resetLoading = false
            if (res.success) {
                resetToken = ""
                loginPrefilledEmail = resetEmail
                loginInfoMessage = "Kata sandi berhasil diperbarui! Silakan masuk."
                onNavigateToLogin()
            } else {
                resetError = res.message ?: "Gagal memperbarui kata sandi."
            }
        }
    }

    companion object {
        fun saver(
            bridge: AnimaRustBridge,
            coroutineScope: CoroutineScope,
            onAuthenticated: (name: String, email: String, avatarUrl: String?) -> Unit,
            onNavigateToMfa: () -> Unit,
            onNavigateToVerifyEmail: () -> Unit,
            onNavigateToLogin: () -> Unit,
            onNavigateToForgotCode: () -> Unit,
            onNavigateToResetPassword: () -> Unit
        ) = listSaver<AuthFlowState, Any?>(
            save = { state ->
                listOf(
                    state.pendingEmail,
                    state.loginPrefilledEmail,
                    state.loginInfoMessage,
                    state.loginError,
                    state.registerError,
                    state.verifyError,
                    state.verifyInfo,
                    state.mfaPendingEmail,
                    state.mfaError,
                    state.mfaInfo,
                    state.mfaEmergencyOtpSent,
                    state.resetEmail,
                    state.resetError
                )
            },
            restore = { saved ->
                AuthFlowState(
                    bridge = bridge,
                    coroutineScope = coroutineScope,
                    onAuthenticated = onAuthenticated,
                    onNavigateToMfa = onNavigateToMfa,
                    onNavigateToVerifyEmail = onNavigateToVerifyEmail,
                    onNavigateToLogin = onNavigateToLogin,
                    onNavigateToForgotCode = onNavigateToForgotCode,
                    onNavigateToResetPassword = onNavigateToResetPassword
                ).apply {
                    pendingEmail = saved[0] as String
                    loginPrefilledEmail = saved[1] as String
                    loginInfoMessage = saved[2] as String?
                    loginError = saved[3] as String?
                    registerError = saved[4] as String?
                    verifyError = saved[5] as String?
                    verifyInfo = saved[6] as String?
                    mfaPendingEmail = saved[7] as String
                    mfaError = saved[8] as String?
                    mfaInfo = saved[9] as String?
                    mfaEmergencyOtpSent = saved[10] as Boolean
                    resetEmail = saved[11] as String
                    resetError = saved[12] as String?
                }
            }
        )
    }
}

@Composable
fun rememberAuthFlowState(
    bridge: AnimaRustBridge,
    onAuthenticated: (name: String, email: String, avatarUrl: String?) -> Unit,
    onNavigateToMfa: () -> Unit,
    onNavigateToVerifyEmail: () -> Unit,
    onNavigateToLogin: () -> Unit,
    onNavigateToForgotCode: () -> Unit,
    onNavigateToResetPassword: () -> Unit,
    coroutineScope: CoroutineScope = rememberCoroutineScope()
): AuthFlowState {
    return rememberSaveable(
        bridge,
        saver = AuthFlowState.saver(
            bridge = bridge,
            coroutineScope = coroutineScope,
            onAuthenticated = onAuthenticated,
            onNavigateToMfa = onNavigateToMfa,
            onNavigateToVerifyEmail = onNavigateToVerifyEmail,
            onNavigateToLogin = onNavigateToLogin,
            onNavigateToForgotCode = onNavigateToForgotCode,
            onNavigateToResetPassword = onNavigateToResetPassword
        )
    ) {
        AuthFlowState(
            bridge = bridge,
            coroutineScope = coroutineScope,
            onAuthenticated = onAuthenticated,
            onNavigateToMfa = onNavigateToMfa,
            onNavigateToVerifyEmail = onNavigateToVerifyEmail,
            onNavigateToLogin = onNavigateToLogin,
            onNavigateToForgotCode = onNavigateToForgotCode,
            onNavigateToResetPassword = onNavigateToResetPassword
        )
    }
}
