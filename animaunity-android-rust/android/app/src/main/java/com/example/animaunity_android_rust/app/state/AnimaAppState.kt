package com.example.animaunity_android_rust.app.state

import android.content.Context
import androidx.compose.runtime.Composable
import androidx.compose.runtime.Stable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.saveable.listSaver
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import com.example.animaunity_android_rust.BuildConfig
import com.example.animaunity_android_rust.SessionItem
import com.example.animaunity_android_rust.auth.GoogleSignInHelper
import com.example.animaunity_android_rust.auth.GoogleSignInOutcome
import com.example.animaunity_android_rust.core.bridge.AnimaRustBridge
import com.example.animaunity_android_rust.app.navigation.AppRoute
import com.example.animaunity_android_rust.app.navigation.resolveBackTarget
import com.example.animaunity_android_rust.ui.screens.home.HomeTab
import java.io.File
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.launch

@Stable
class AnimaAppState(
    private val bridge: AnimaRustBridge,
    private val coroutineScope: CoroutineScope,
    initialDarkTheme: Boolean
) {
    var darkTheme by mutableStateOf(initialDarkTheme)
    var route by mutableStateOf(AppRoute.Splash)
    var pendingEmail by mutableStateOf("")
    var loginPrefilledEmail by mutableStateOf("")
    var loginInfoMessage by mutableStateOf<String?>(null)

    var mfaPendingEmail by mutableStateOf("")
    var mfaPendingPassword by mutableStateOf("")
    var mfaLoading by mutableStateOf(false)
    var mfaError by mutableStateOf<String?>(null)
    var mfaInfo by mutableStateOf<String?>(null)
    var mfaEmergencyOtpSent by mutableStateOf(false)

    var resetEmail by mutableStateOf("")
    var resetToken by mutableStateOf("")
    var resetLoading by mutableStateOf(false)
    var resetError by mutableStateOf<String?>(null)

    var userName by mutableStateOf("")
    var userEmail by mutableStateOf("")
    var userAvatarUrl by mutableStateOf<String?>(null)

    var loginLoading by mutableStateOf(false)
    var loginError by mutableStateOf<String?>(null)

    var registerLoading by mutableStateOf(false)
    var registerError by mutableStateOf<String?>(null)

    var verifyLoading by mutableStateOf(false)
    var verifyError by mutableStateOf<String?>(null)
    var verifyInfo by mutableStateOf<String?>(null)

    var profileLoading by mutableStateOf(false)
    var profileInfo by mutableStateOf<String?>(null)
    var profileError by mutableStateOf<String?>(null)

    var securityLoading by mutableStateOf(false)
    var securityInfo by mutableStateOf<String?>(null)
    var securityError by mutableStateOf<String?>(null)
    var mfaEnabled by mutableStateOf(false)
    var mfaSetupSecret by mutableStateOf<String?>(null)
    var mfaSetupQrUrl by mutableStateOf<String?>(null)
    var activeSessions by mutableStateOf<List<SessionItem>>(emptyList())
    var maxSessions by mutableIntStateOf(3)

    var homeTab by mutableStateOf(HomeTab.Home)

    val backTarget: AppRoute?
        get() = resolveBackTarget(route)

    fun navigateTo(target: AppRoute) {
        route = target
    }

    fun enterHome() {
        homeTab = HomeTab.Home
        route = AppRoute.Home
    }

    fun handleBack() {
        val target = backTarget ?: return
        if (route == AppRoute.ResetPassword) resetToken = ""
        if (route == AppRoute.ForgotCode) resetError = null
        if (route == AppRoute.Mfa) {
            mfaPendingPassword = ""
            mfaError = null
            mfaInfo = null
            mfaEmergencyOtpSent = false
        }
        route = target
    }

    fun handleEmailVerificationDeepLink(token: String?, email: String?) {
        coroutineScope.launch {
            if (!token.isNullOrEmpty()) {
                verifyLoading = true
                verifyError = null
                try {
                    val res = bridge.authVerifyEmailLink(token)
                    verifyLoading = false
                    if (res.success) {
                        loginPrefilledEmail = email ?: pendingEmail
                        loginInfoMessage = "Email berhasil diverifikasi! Silakan masuk dengan kata sandi kamu."
                        route = AppRoute.Login
                    } else {
                        verifyError = res.message ?: "Tautan verifikasi tidak valid atau telah kadaluarsa."
                        route = AppRoute.VerifyEmail
                    }
                } catch (e: Exception) {
                    verifyLoading = false
                    verifyError = e.message ?: "Terjadi kesalahan saat memproses tautan verifikasi."
                    route = AppRoute.VerifyEmail
                }
            } else if (!email.isNullOrEmpty()) {
                loginPrefilledEmail = email
                loginInfoMessage = "Email berhasil diverifikasi! Silakan masuk."
                route = AppRoute.Login
            }
        }
    }

    suspend fun bootstrapSession() {
        try {
            val sessionCheck = bridge.authCheckSession()
            if (sessionCheck.hasSession && sessionCheck.user != null) {
                userName = sessionCheck.user!!.name
                userEmail = sessionCheck.user!!.email
                userAvatarUrl = sessionCheck.user!!.avatarUrl

                if (sessionCheck.mfaRequired) {
                    route = AppRoute.Mfa
                } else {
                    enterHome()
                    coroutineScope.launch {
                        val me = bridge.authGetMe()
                        if (me.success && me.user != null) {
                            userName = me.user!!.name
                            userEmail = me.user!!.email
                            userAvatarUrl = me.user!!.avatarUrl
                        }
                    }
                }
            } else if (route == AppRoute.Splash) {
                route = AppRoute.Onboarding
            }
        } catch (_: Exception) {
            if (route == AppRoute.Splash) {
                route = AppRoute.Onboarding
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

        coroutineScope.launch {
            when (val outcome = GoogleSignInHelper.requestIdToken(
                context = context,
                webClientId = BuildConfig.GOOGLE_WEB_CLIENT_ID
            )) {
                is GoogleSignInOutcome.Success -> {
                    try {
                        val result = bridge.authOauth2(provider = "google", idToken = outcome.idToken)
                        loginLoading = false
                        registerLoading = false

                        if (result.success && result.user != null) {
                            userName = result.user!!.name
                            userEmail = result.user!!.email
                            userAvatarUrl = result.user!!.avatarUrl
                            enterHome()
                        } else if (result.mfaRequired) {
                            mfaError = null
                            mfaInfo = null
                            mfaEmergencyOtpSent = false
                            route = AppRoute.Mfa
                        } else {
                            val msg = result.message ?: "Autentikasi Google gagal."
                            if (fromRegister) registerError = msg else loginError = msg
                        }
                    } catch (e: Exception) {
                        loginLoading = false
                        registerLoading = false
                        val msg = e.message ?: "Terjadi kesalahan saat verifikasi Google."
                        if (fromRegister) registerError = msg else loginError = msg
                    }
                }

                GoogleSignInOutcome.Cancelled -> {
                    loginLoading = false
                    registerLoading = false
                }

                is GoogleSignInOutcome.Failure -> {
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
        coroutineScope.launch {
            try {
                val result = bridge.authLogin(email = email, password = password, mfaCode = null)
                loginLoading = false
                if (result.success && result.user != null) {
                    userName = result.user!!.name
                    userEmail = result.user!!.email
                    userAvatarUrl = result.user!!.avatarUrl
                    enterHome()
                } else if (result.mfaRequired) {
                    mfaPendingEmail = email
                    mfaPendingPassword = password
                    mfaError = null
                    mfaInfo = null
                    mfaEmergencyOtpSent = false
                    route = AppRoute.Mfa
                } else {
                    loginError = result.message ?: "Login gagal. Periksa email dan kata sandi."
                }
            } catch (e: Exception) {
                loginLoading = false
                loginError = e.message ?: "Terjadi kesalahan saat login."
            }
        }
    }

    fun register(name: String, email: String, password: String) {
        if (registerLoading) return
        registerLoading = true
        registerError = null
        coroutineScope.launch {
            try {
                val res = bridge.authRegister(
                    name = name,
                    email = email,
                    password = password,
                    passwordConfirmation = password
                )
                registerLoading = false
                if (res.success) {
                    pendingEmail = email
                    verifyError = null
                    verifyInfo = res.message
                    route = AppRoute.VerifyEmail
                } else {
                    registerError = res.message ?: "Pendaftaran gagal."
                }
            } catch (e: Exception) {
                registerLoading = false
                registerError = e.message ?: "Terjadi kesalahan saat mendaftar."
            }
        }
    }

    fun checkEmailVerified(targetEmail: String) {
        if (verifyLoading) return
        verifyLoading = true
        verifyError = null
        coroutineScope.launch {
            try {
                val checkRes = bridge.authCheckEmail(targetEmail)
                if (checkRes.success && checkRes.verified) {
                    verifyLoading = false
                    loginPrefilledEmail = targetEmail
                    loginInfoMessage = "Email sudah diverifikasi! Silakan masuk."
                    route = AppRoute.Login
                } else {
                    val statusRes = bridge.authGetEmailStatus(targetEmail)
                    verifyLoading = false
                    if (statusRes.success) {
                        loginPrefilledEmail = targetEmail
                        loginInfoMessage = "Email sudah diverifikasi! Silakan masuk."
                        route = AppRoute.Login
                    } else {
                        verifyError = statusRes.message
                            ?: checkRes.message
                            ?: "Email belum diverifikasi."
                    }
                }
            } catch (e: Exception) {
                verifyLoading = false
                verifyError = e.message ?: "Gagal mengecek status email."
            }
        }
    }

    fun resendVerificationEmail(targetEmail: String) {
        verifyInfo = null
        verifyError = null
        coroutineScope.launch {
            val res = bridge.authResendEmailVerification(targetEmail)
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
        coroutineScope.launch {
            if (mfaPendingEmail.isNotBlank() && mfaPendingPassword.isNotBlank()) {
                val res = bridge.authLogin(
                    email = mfaPendingEmail,
                    password = mfaPendingPassword,
                    mfaCode = code
                )
                mfaLoading = false
                if (res.success && res.user != null) {
                    mfaPendingPassword = ""
                    userName = res.user!!.name
                    userEmail = res.user!!.email
                    userAvatarUrl = res.user!!.avatarUrl
                    enterHome()
                } else {
                    mfaError = res.message ?: "Kode MFA tidak valid."
                }
            } else {
                val res = bridge.authMfaVerify(code)
                mfaLoading = false
                if (res.success) {
                    enterHome()
                } else {
                    mfaError = res.message ?: "Verifikasi MFA gagal."
                }
            }
        }
    }

    fun requestEmergencyMfaReset(targetEmail: String) {
        if (mfaLoading) return
        mfaLoading = true
        mfaError = null
        mfaInfo = null
        coroutineScope.launch {
            val res = bridge.authMfaResetRequest(targetEmail)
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
        coroutineScope.launch {
            val resetRes = bridge.authMfaResetVerify(targetEmail, otpCode)
            if (resetRes.success) {
                mfaEmergencyOtpSent = false
                mfaInfo = null
                if (mfaPendingEmail.equals(targetEmail, ignoreCase = true) &&
                    mfaPendingPassword.isNotBlank()
                ) {
                    val loginRes = bridge.authLogin(
                        email = mfaPendingEmail,
                        password = mfaPendingPassword,
                        mfaCode = null
                    )
                    mfaLoading = false
                    if (loginRes.success && loginRes.user != null) {
                        mfaPendingPassword = ""
                        userName = loginRes.user!!.name
                        userEmail = loginRes.user!!.email
                        userAvatarUrl = loginRes.user!!.avatarUrl
                        enterHome()
                    } else {
                        mfaPendingPassword = ""
                        loginPrefilledEmail = targetEmail
                        loginInfoMessage = "2FA berhasil direset. Silakan masuk kembali."
                        route = AppRoute.Login
                    }
                } else {
                    mfaLoading = false
                    loginPrefilledEmail = targetEmail
                    loginInfoMessage = "2FA berhasil direset. Silakan masuk."
                    route = AppRoute.Login
                }
            } else {
                mfaLoading = false
                mfaError = resetRes.message ?: "Kode OTP reset 2FA tidak valid."
            }
        }
    }

    fun sendPasswordResetCode(email: String) {
        if (resetLoading) return
        resetLoading = true
        resetError = null
        coroutineScope.launch {
            val res = bridge.authForgotPassword(email)
            resetLoading = false
            if (res.success) {
                resetEmail = email
                resetError = null
                route = AppRoute.ForgotCode
            } else {
                resetError = res.message ?: "Gagal mengirim kode reset."
            }
        }
    }

    fun verifyPasswordResetCode(code: String) {
        if (resetLoading) return
        resetLoading = true
        resetError = null
        coroutineScope.launch {
            val res = bridge.authVerifyPasswordResetToken(code)
            resetLoading = false
            if (res.success) {
                resetToken = code
                resetError = null
                route = AppRoute.ResetPassword
            } else {
                resetError = res.message
                    ?: "Kode verifikasi salah atau sudah kedaluwarsa."
            }
        }
    }

    fun resendPasswordResetCode() {
        resetError = null
        coroutineScope.launch {
            bridge.authForgotPassword(resetEmail)
        }
    }

    fun submitNewPassword(newPassword: String) {
        if (resetLoading) return
        resetLoading = true
        resetError = null
        coroutineScope.launch {
            val res = bridge.authResetPassword(
                token = resetToken,
                newPassword = newPassword,
                newPasswordConfirmation = newPassword
            )
            resetLoading = false
            if (res.success) {
                resetToken = ""
                loginPrefilledEmail = resetEmail
                loginInfoMessage = "Kata sandi berhasil diperbarui! Silakan masuk."
                route = AppRoute.Login
            } else {
                resetError = res.message ?: "Gagal memperbarui kata sandi."
            }
        }
    }

    fun logout() {
        coroutineScope.launch {
            bridge.authLogout()
            loginError = null
            registerError = null
            userName = ""
            userEmail = ""
            userAvatarUrl = null
            homeTab = HomeTab.Home
            route = AppRoute.Login
        }
    }

    fun uploadAvatar(localPath: String) {
        if (profileLoading) return
        profileLoading = true
        profileInfo = null
        profileError = null
        coroutineScope.launch {
            try {
                val res = bridge.authUploadAvatar(filePath = localPath)
                profileLoading = false
                if (res.success) {
                    if (!res.avatarUrl.isNullOrBlank()) {
                        userAvatarUrl = res.avatarUrl
                    }
                    profileInfo = res.message ?: "Foto profil berhasil diperbarui."
                } else {
                    profileError = res.message ?: "Gagal mengunggah avatar."
                }
            } finally {
                runCatching { File(localPath).delete() }
            }
        }
    }

    fun refreshProfile() {
        if (profileLoading) return
        profileLoading = true
        profileInfo = null
        profileError = null
        coroutineScope.launch {
            val me = bridge.authGetMe()
            profileLoading = false
            if (me.success && me.user != null) {
                userName = me.user!!.name
                userEmail = me.user!!.email
                userAvatarUrl = me.user!!.avatarUrl
                profileInfo = "Data profil tersinkronisasi."
            } else {
                profileError = me.message ?: "Gagal menyinkronkan profil."
            }
        }
    }

    fun refreshSecurityState() {
        coroutineScope.launch {
            securityLoading = true
            securityError = null
            val mfaRes = bridge.authMfaStatus()
            if (mfaRes.success) {
                mfaEnabled = mfaRes.enabled
            }
            val sessRes = bridge.authGetSessions()
            securityLoading = false
            if (sessRes.success) {
                activeSessions = sessRes.sessions
                maxSessions = sessRes.maxSessions.toInt()
            } else {
                securityError = sessRes.message
            }
        }
    }

    fun setupMfa() {
        coroutineScope.launch {
            securityLoading = true
            securityError = null
            securityInfo = null
            val res = bridge.authMfaSetup()
            securityLoading = false
            if (res.success) {
                mfaSetupSecret = res.secret
                mfaSetupQrUrl = res.qrCodeUrl
                securityInfo = "Secret 2FA diterbitkan. Pindai QR atau masukkan kode 6 digit."
            } else {
                securityError = res.message ?: "Gagal memulai setup MFA."
            }
        }
    }

    fun verifyEnableMfa(code: String) {
        coroutineScope.launch {
            securityLoading = true
            securityError = null
            securityInfo = null
            val res = bridge.authMfaVerify(code)
            securityLoading = false
            if (res.success) {
                mfaEnabled = true
                mfaSetupSecret = null
                mfaSetupQrUrl = null
                securityInfo = res.message ?: "2FA berhasil diaktifkan."
            } else {
                securityError = res.message ?: "Kode OTP tidak valid."
            }
        }
    }

    fun disableMfa(code: String) {
        coroutineScope.launch {
            securityLoading = true
            securityError = null
            securityInfo = null
            val res = bridge.authMfaDisable(code)
            securityLoading = false
            if (res.success) {
                mfaEnabled = false
                securityInfo = res.message ?: "2FA berhasil dinonaktifkan."
            } else {
                securityError = res.message ?: "Gagal menonaktifkan 2FA."
            }
        }
    }

    fun revokeSession(sessionId: String) {
        coroutineScope.launch {
            securityLoading = true
            securityError = null
            val res = bridge.authRevokeSession(sessionId)
            securityLoading = false
            if (res.success) {
                securityInfo = res.message
                refreshSecurityState()
            } else {
                securityError = res.message
            }
        }
    }

    fun revokeOtherSessions() {
        coroutineScope.launch {
            securityLoading = true
            securityError = null
            val res = bridge.authRevokeOtherSessions()
            securityLoading = false
            if (res.success) {
                securityInfo = res.message
                refreshSecurityState()
            } else {
                securityError = res.message
            }
        }
    }

    fun revokeAllSessions() {
        coroutineScope.launch {
            securityLoading = true
            val res = bridge.authRevokeAllSessions()
            securityLoading = false
            if (res.success) {
                userName = ""
                userEmail = ""
                userAvatarUrl = null
                homeTab = HomeTab.Home
                route = AppRoute.Login
            } else {
                securityError = res.message
            }
        }
    }

    companion object {
        fun saver(
            bridge: AnimaRustBridge,
            coroutineScope: CoroutineScope,
            initialDarkTheme: Boolean
        ) = listSaver<AnimaAppState, Any?>(
            save = { state ->
                listOf(
                    state.darkTheme,
                    state.route.name,
                    state.pendingEmail,
                    state.loginPrefilledEmail,
                    state.loginInfoMessage,
                    state.mfaLoading,
                    state.mfaError,
                    state.mfaInfo,
                    state.mfaEmergencyOtpSent,
                    state.resetEmail,
                    state.resetToken,
                    state.resetLoading,
                    state.resetError,
                    state.userName,
                    state.userEmail,
                    state.userAvatarUrl,
                    state.loginLoading,
                    state.loginError,
                    state.registerLoading,
                    state.registerError,
                    state.verifyLoading,
                    state.verifyError,
                    state.verifyInfo,
                    state.profileLoading,
                    state.profileInfo,
                    state.profileError,
                    state.securityLoading,
                    state.securityInfo,
                    state.securityError,
                    state.mfaEnabled,
                    state.mfaSetupSecret,
                    state.mfaSetupQrUrl,
                    state.maxSessions,
                    state.homeTab.name
                )
            },
            restore = { saved ->
                AnimaAppState(
                    bridge = bridge,
                    coroutineScope = coroutineScope,
                    initialDarkTheme = saved[0] as Boolean
                ).apply {
                    route = AppRoute.valueOf(saved[1] as String)
                    pendingEmail = saved[2] as String
                    loginPrefilledEmail = saved[3] as String
                    loginInfoMessage = saved[4] as String?
                    mfaLoading = saved[5] as Boolean
                    mfaError = saved[6] as String?
                    mfaInfo = saved[7] as String?
                    mfaEmergencyOtpSent = saved[8] as Boolean
                    resetEmail = saved[9] as String
                    resetToken = saved[10] as String
                    resetLoading = saved[11] as Boolean
                    resetError = saved[12] as String?
                    userName = saved[13] as String
                    userEmail = saved[14] as String
                    userAvatarUrl = saved[15] as String?
                    loginLoading = saved[16] as Boolean
                    loginError = saved[17] as String?
                    registerLoading = saved[18] as Boolean
                    registerError = saved[19] as String?
                    verifyLoading = saved[20] as Boolean
                    verifyError = saved[21] as String?
                    verifyInfo = saved[22] as String?
                    profileLoading = saved[23] as Boolean
                    profileInfo = saved[24] as String?
                    profileError = saved[25] as String?
                    securityLoading = saved[26] as Boolean
                    securityInfo = saved[27] as String?
                    securityError = saved[28] as String?
                    mfaEnabled = saved[29] as Boolean
                    mfaSetupSecret = saved[30] as String?
                    mfaSetupQrUrl = saved[31] as String?
                    maxSessions = saved[32] as Int
                    homeTab = HomeTab.valueOf(saved[33] as String)
                }
            }
        )
    }
}

@Composable
fun rememberAnimaAppState(
    storageDir: String,
    initialDarkTheme: Boolean,
    coroutineScope: CoroutineScope = rememberCoroutineScope()
): AnimaAppState {
    val bridge = remember(storageDir) { AnimaRustBridge(storageDir) }
    return rememberSaveable(
        storageDir,
        saver = AnimaAppState.saver(
            bridge = bridge,
            coroutineScope = coroutineScope,
            initialDarkTheme = initialDarkTheme
        )
    ) {
        AnimaAppState(
            bridge = bridge,
            coroutineScope = coroutineScope,
            initialDarkTheme = initialDarkTheme
        )
    }
}
