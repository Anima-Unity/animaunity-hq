package com.example.animaunity_android_rust

import android.app.Activity
import android.content.Intent
import android.net.Uri
import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.BackHandler
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.animation.Crossfade
import androidx.compose.animation.core.tween
import androidx.compose.foundation.background
import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.MaterialTheme
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.SideEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.LocalView
import androidx.core.splashscreen.SplashScreen.Companion.installSplashScreen
import androidx.core.view.WindowCompat
import com.example.animaunity_android_rust.auth.GoogleSignInHelper
import com.example.animaunity_android_rust.auth.GoogleSignInOutcome
import com.example.animaunity_android_rust.ui.screens.DesignSystemShowcase
import com.example.animaunity_android_rust.ui.screens.OnboardingScreen
import com.example.animaunity_android_rust.ui.screens.auth.ForgotPasswordCodeScreen
import com.example.animaunity_android_rust.ui.screens.auth.ForgotPasswordScreen
import com.example.animaunity_android_rust.ui.screens.auth.LoginScreen
import com.example.animaunity_android_rust.ui.screens.auth.MfaScreen
import com.example.animaunity_android_rust.ui.screens.auth.RegisterScreen
import com.example.animaunity_android_rust.ui.screens.auth.ResetPasswordScreen
import com.example.animaunity_android_rust.ui.screens.auth.VerifyEmailScreen
import com.example.animaunity_android_rust.ui.screens.home.AccountSecurityScreen
import com.example.animaunity_android_rust.ui.screens.home.EditProfileScreen
import com.example.animaunity_android_rust.ui.screens.home.HomeTab
import com.example.animaunity_android_rust.ui.screens.home.MainShell
import com.example.animaunity_android_rust.core.designsystem.theme.AnimaUnityTheme
import java.io.File
import kotlinx.coroutines.launch

private enum class AppRoute {
    Splash, Onboarding, Login, Register, VerifyEmail, Mfa,
    ForgotPassword, ForgotCode, ResetPassword,
    Home, EditProfile, Security, Showcase
}

private const val API_BASE_URL = "http://127.0.0.1:8080"
private const val MVP_MASTER_KEY_HEX = "0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef"

class MainActivity : ComponentActivity() {

    private var onDeepLinkReceived: ((token: String?, email: String?) -> Unit)? = null

    override fun onNewIntent(intent: Intent) {
        super.onNewIntent(intent)
        handleDeepLink(intent)
    }

    private fun handleDeepLink(intent: Intent?) {
        val uri: Uri? = intent?.data
        if (uri != null) {
            val token = uri.getQueryParameter("token")
            val email = uri.getQueryParameter("email")
            if (!token.isNullOrEmpty() || !email.isNullOrEmpty()) {
                onDeepLinkReceived?.invoke(token, email)
            }
        }
    }

    override fun onCreate(savedInstanceState: Bundle?) {
        installSplashScreen()
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()

        setContent {
            val systemDarkTheme = isSystemInDarkTheme()
            val context = LocalContext.current
            val coroutineScope = rememberCoroutineScope()
            val storageDir = context.filesDir.absolutePath

            var darkTheme by rememberSaveable { mutableStateOf(systemDarkTheme) }
            var route by rememberSaveable { mutableStateOf(AppRoute.Splash) }
            var pendingEmail by rememberSaveable { mutableStateOf("") }
            var loginPrefilledEmail by rememberSaveable { mutableStateOf("") }
            var loginInfoMessage by rememberSaveable { mutableStateOf<String?>(null) }

            // Kredensial sementara untuk tahap ke-2 login MFA & emergency reset
            var mfaPendingEmail by remember { mutableStateOf("") }
            var mfaPendingPassword by remember { mutableStateOf("") }
            var mfaLoading by rememberSaveable { mutableStateOf(false) }
            var mfaError by rememberSaveable { mutableStateOf<String?>(null) }
            var mfaInfo by rememberSaveable { mutableStateOf<String?>(null) }
            var mfaEmergencyOtpSent by rememberSaveable { mutableStateOf(false) }

            var resetEmail by rememberSaveable { mutableStateOf("") }
            var resetToken by rememberSaveable { mutableStateOf("") }
            var resetLoading by rememberSaveable { mutableStateOf(false) }
            var resetError by rememberSaveable { mutableStateOf<String?>(null) }

            var userName by rememberSaveable { mutableStateOf("") }
            var userEmail by rememberSaveable { mutableStateOf("") }
            var userAvatarUrl by rememberSaveable { mutableStateOf<String?>(null) }

            var loginLoading by rememberSaveable { mutableStateOf(false) }
            var loginError by rememberSaveable { mutableStateOf<String?>(null) }

            var registerLoading by rememberSaveable { mutableStateOf(false) }
            var registerError by rememberSaveable { mutableStateOf<String?>(null) }

            var verifyLoading by rememberSaveable { mutableStateOf(false) }
            var verifyError by rememberSaveable { mutableStateOf<String?>(null) }
            var verifyInfo by rememberSaveable { mutableStateOf<String?>(null) }

            // State Edit Profil & Keamanan (MFA + Sesi Aktif)
            var profileLoading by rememberSaveable { mutableStateOf(false) }
            var profileInfo by rememberSaveable { mutableStateOf<String?>(null) }
            var profileError by rememberSaveable { mutableStateOf<String?>(null) }

            var securityLoading by rememberSaveable { mutableStateOf(false) }
            var securityInfo by rememberSaveable { mutableStateOf<String?>(null) }
            var securityError by rememberSaveable { mutableStateOf<String?>(null) }
            var mfaEnabled by rememberSaveable { mutableStateOf(false) }
            var mfaSetupSecret by rememberSaveable { mutableStateOf<String?>(null) }
            var mfaSetupQrUrl by rememberSaveable { mutableStateOf<String?>(null) }
            var activeSessions by remember { mutableStateOf<List<SessionItem>>(emptyList()) }
            var maxSessions by rememberSaveable { mutableIntStateOf(3) }

            var homeTab by rememberSaveable { mutableStateOf(HomeTab.Home) }

            val enterHome: () -> Unit = {
                homeTab = HomeTab.Home
                route = AppRoute.Home
            }

            val refreshSecurityState: () -> Unit = {
                coroutineScope.launch {
                    securityLoading = true
                    securityError = null
                    val mfaRes = authMfaStatus(API_BASE_URL, storageDir, MVP_MASTER_KEY_HEX)
                    if (mfaRes.success) {
                        mfaEnabled = mfaRes.enabled
                    }
                    val sessRes = authGetSessions(API_BASE_URL, storageDir, MVP_MASTER_KEY_HEX)
                    securityLoading = false
                    if (sessRes.success) {
                        activeSessions = sessRes.sessions
                        maxSessions = sessRes.maxSessions.toInt()
                    } else {
                        securityError = sessRes.message
                    }
                }
            }

            val startGoogleOAuth: (fromRegister: Boolean) -> Unit = { fromRegister ->
                if (!loginLoading && !registerLoading) {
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
                                    val result = authOauth2(
                                        apiBaseUrl = API_BASE_URL,
                                        provider = "google",
                                        idToken = outcome.idToken,
                                        storageDir = storageDir,
                                        masterKeyHex = MVP_MASTER_KEY_HEX
                                    )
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
            }

            onDeepLinkReceived = { token, email ->
                coroutineScope.launch {
                    if (!token.isNullOrEmpty()) {
                        verifyLoading = true
                        verifyError = null
                        try {
                            val res = authVerifyEmailLink(API_BASE_URL, token)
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

            LaunchedEffect(Unit) {
                handleDeepLink(intent)
                try {
                    val sessionCheck = authCheckSession(storageDir, MVP_MASTER_KEY_HEX)
                    if (sessionCheck.hasSession && sessionCheck.user != null) {
                        userName = sessionCheck.user!!.name
                        userEmail = sessionCheck.user!!.email
                        userAvatarUrl = sessionCheck.user!!.avatarUrl

                        if (sessionCheck.mfaRequired) {
                            route = AppRoute.Mfa
                        } else {
                            enterHome()
                            coroutineScope.launch {
                                val me = authGetMe(API_BASE_URL, storageDir, MVP_MASTER_KEY_HEX)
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

            val backTarget = when (route) {
                AppRoute.Register, AppRoute.Mfa,
                AppRoute.ForgotPassword, AppRoute.ResetPassword -> AppRoute.Login
                AppRoute.VerifyEmail -> AppRoute.Register
                AppRoute.ForgotCode -> AppRoute.ForgotPassword
                AppRoute.EditProfile, AppRoute.Security, AppRoute.Showcase -> AppRoute.Home
                else -> null
            }
            BackHandler(enabled = backTarget != null) {
                if (route == AppRoute.ResetPassword) resetToken = ""
                if (route == AppRoute.ForgotCode) resetError = null
                if (route == AppRoute.Mfa) {
                    mfaPendingPassword = ""
                    mfaError = null
                    mfaInfo = null
                    mfaEmergencyOtpSent = false
                }
                backTarget?.let { route = it }
            }

            SystemBarsEffect(route = route, darkTheme = darkTheme)

            AnimaUnityTheme(darkTheme = darkTheme) {
                Crossfade(
                    targetState = route,
                    animationSpec = tween(durationMillis = 300),
                    label = "routeCrossfade"
                ) { current ->
                    when (current) {
                        AppRoute.Splash -> {
                            Box(
                                modifier = Modifier
                                    .fillMaxSize()
                                    .background(MaterialTheme.colorScheme.background),
                                contentAlignment = Alignment.Center
                            ) {
                                CircularProgressIndicator(
                                    color = MaterialTheme.colorScheme.primary
                                )
                            }
                        }

                        AppRoute.Onboarding -> OnboardingScreen(
                            onSkip = { route = AppRoute.Login },
                            onFinished = { route = AppRoute.Register }
                        )

                        AppRoute.Login -> LoginScreen(
                            onLogin = { email, password ->
                                if (!loginLoading) {
                                    loginLoading = true
                                    loginError = null

                                    coroutineScope.launch {
                                        try {
                                            val result = authLogin(
                                                apiBaseUrl = API_BASE_URL,
                                                email = email,
                                                password = password,
                                                mfaCode = null,
                                                storageDir = storageDir,
                                                masterKeyHex = MVP_MASTER_KEY_HEX
                                            )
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
                                                loginError = result.message ?: "Login gagal."
                                            }
                                        } catch (error: Exception) {
                                            loginLoading = false
                                            loginError = error.message ?: "Terjadi kesalahan saat login."
                                        }
                                    }
                                }
                            },
                            onGoToRegister = {
                                registerError = null
                                route = AppRoute.Register
                            },
                            onForgotPassword = {
                                resetError = null
                                route = AppRoute.ForgotPassword
                            },
                            onResendVerification = { email ->
                                pendingEmail = email
                                verifyError = null
                                verifyInfo = null
                                route = AppRoute.VerifyEmail
                            },
                            onGoogleSignIn = { startGoogleOAuth(false) },
                            initialEmail = loginPrefilledEmail,
                            infoMessage = loginInfoMessage,
                            isLoading = loginLoading,
                            errorMessage = loginError
                        )

                        AppRoute.Register -> RegisterScreen(
                            onRegister = { name, email, password ->
                                if (!registerLoading) {
                                    registerLoading = true
                                    registerError = null

                                    coroutineScope.launch {
                                        try {
                                            val res = authRegister(
                                                apiBaseUrl = API_BASE_URL,
                                                name = name,
                                                email = email,
                                                password = password,
                                                passwordConfirmation = password
                                            )
                                            registerLoading = false
                                            if (res.success) {
                                                userName = name
                                                userEmail = email
                                                pendingEmail = email
                                                verifyError = null
                                                verifyInfo = null
                                                route = AppRoute.VerifyEmail
                                            } else {
                                                registerError = res.message ?: "Registrasi gagal."
                                            }
                                        } catch (error: Exception) {
                                            registerLoading = false
                                            registerError = error.message ?: "Terjadi kesalahan saat registrasi."
                                        }
                                    }
                                }
                            },
                            onGoToLogin = {
                                loginError = null
                                route = AppRoute.Login
                            },
                            onResendVerification = { email ->
                                pendingEmail = email
                                verifyError = null
                                verifyInfo = null
                                route = AppRoute.VerifyEmail
                            },
                            onGoogleSignIn = { startGoogleOAuth(true) },
                            isLoading = registerLoading,
                            errorMessage = registerError
                        )

                        AppRoute.VerifyEmail -> VerifyEmailScreen(
                            email = pendingEmail,
                            onCheckStatus = { targetEmail ->
                                if (!verifyLoading) {
                                    verifyLoading = true
                                    verifyError = null
                                    coroutineScope.launch {
                                        try {
                                            val checkRes = authCheckEmail(API_BASE_URL, targetEmail)
                                            if (checkRes.success && checkRes.verified) {
                                                verifyLoading = false
                                                loginPrefilledEmail = targetEmail
                                                loginInfoMessage = "Email sudah diverifikasi! Silakan masuk."
                                                route = AppRoute.Login
                                            } else {
                                                val statusRes = authGetEmailStatus(
                                                    API_BASE_URL,
                                                    targetEmail,
                                                    storageDir,
                                                    MVP_MASTER_KEY_HEX
                                                )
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
                            },
                            onResend = { targetEmail ->
                                verifyInfo = null
                                verifyError = null
                                coroutineScope.launch {
                                    val res = authResendEmailVerification(API_BASE_URL, targetEmail)
                                    if (res.success) {
                                        verifyInfo = "Email verifikasi baru berhasil dikirim!"
                                    } else {
                                        verifyError = res.message ?: "Gagal mengirim ulang email."
                                    }
                                }
                            },
                            onChangeEmail = {
                                if (pendingEmail.isNotBlank()) {
                                    route = AppRoute.Register
                                } else {
                                    route = AppRoute.Login
                                }
                            },
                            isLoading = verifyLoading,
                            errorMessage = verifyError,
                            infoMessage = verifyInfo
                        )

                        AppRoute.Mfa -> MfaScreen(
                            onVerify = { code ->
                                if (!mfaLoading) {
                                    mfaLoading = true
                                    mfaError = null
                                    coroutineScope.launch {
                                        if (mfaPendingEmail.isNotBlank() && mfaPendingPassword.isNotBlank()) {
                                            val res = authLogin(
                                                apiBaseUrl = API_BASE_URL,
                                                email = mfaPendingEmail,
                                                password = mfaPendingPassword,
                                                mfaCode = code,
                                                storageDir = storageDir,
                                                masterKeyHex = MVP_MASTER_KEY_HEX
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
                                            val res = authMfaVerify(
                                                API_BASE_URL,
                                                code,
                                                storageDir,
                                                MVP_MASTER_KEY_HEX
                                            )
                                            mfaLoading = false
                                            if (res.success) {
                                                enterHome()
                                            } else {
                                                mfaError = res.message ?: "Verifikasi MFA gagal."
                                            }
                                        }
                                    }
                                }
                            },
                            onBackToLogin = {
                                mfaPendingPassword = ""
                                mfaError = null
                                mfaInfo = null
                                mfaEmergencyOtpSent = false
                                route = AppRoute.Login
                            },
                            initialEmail = mfaPendingEmail.ifBlank { userEmail },
                            onRequestEmergencyReset = { targetEmail ->
                                if (!mfaLoading) {
                                    mfaLoading = true
                                    mfaError = null
                                    mfaInfo = null
                                    coroutineScope.launch {
                                        val res = authMfaResetRequest(API_BASE_URL, targetEmail)
                                        mfaLoading = false
                                        if (res.success) {
                                            mfaEmergencyOtpSent = true
                                            mfaInfo = res.message ?: "Kode OTP reset 2FA telah dikirim ke email."
                                        } else {
                                            mfaError = res.message ?: "Gagal mengirim OTP reset 2FA."
                                        }
                                    }
                                }
                            },
                            onVerifyEmergencyReset = { targetEmail, otpCode ->
                                if (!mfaLoading) {
                                    mfaLoading = true
                                    mfaError = null
                                    coroutineScope.launch {
                                        val resetRes = authMfaResetVerify(API_BASE_URL, targetEmail, otpCode)
                                        if (resetRes.success) {
                                            mfaEmergencyOtpSent = false
                                            mfaInfo = null
                                            if (mfaPendingEmail.equals(targetEmail, ignoreCase = true) &&
                                                mfaPendingPassword.isNotBlank()
                                            ) {
                                                val loginRes = authLogin(
                                                    apiBaseUrl = API_BASE_URL,
                                                    email = mfaPendingEmail,
                                                    password = mfaPendingPassword,
                                                    mfaCode = null,
                                                    storageDir = storageDir,
                                                    masterKeyHex = MVP_MASTER_KEY_HEX
                                                )
                                                mfaLoading = false
                                                mfaPendingPassword = ""
                                                if (loginRes.success && loginRes.user != null) {
                                                    userName = loginRes.user!!.name
                                                    userEmail = loginRes.user!!.email
                                                    userAvatarUrl = loginRes.user!!.avatarUrl
                                                    enterHome()
                                                } else {
                                                    loginPrefilledEmail = targetEmail
                                                    loginInfoMessage = "2FA berhasil dinonaktifkan. Silakan masuk."
                                                    route = AppRoute.Login
                                                }
                                            } else {
                                                mfaLoading = false
                                                mfaPendingPassword = ""
                                                loginPrefilledEmail = targetEmail
                                                loginInfoMessage = "2FA berhasil dinonaktifkan. Silakan masuk."
                                                route = AppRoute.Login
                                            }
                                        } else {
                                            mfaLoading = false
                                            mfaError = resetRes.message ?: "Kode OTP reset 2FA tidak valid."
                                        }
                                    }
                                }
                            },
                            emergencyOtpSent = mfaEmergencyOtpSent,
                            onResetEmergencyFlow = {
                                mfaEmergencyOtpSent = false
                                mfaInfo = null
                            },
                            isLoading = mfaLoading,
                            errorMessage = mfaError,
                            infoMessage = mfaInfo,
                            onCodeEdited = { mfaError = null }
                        )

                        AppRoute.ForgotPassword -> ForgotPasswordScreen(
                            onSendCode = { email ->
                                if (!resetLoading) {
                                    resetLoading = true
                                    resetError = null
                                    coroutineScope.launch {
                                        val res = authForgotPassword(API_BASE_URL, email)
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
                            },
                            onBackToLogin = { route = AppRoute.Login },
                            isLoading = resetLoading,
                            errorMessage = resetError
                        )

                        AppRoute.ForgotCode -> ForgotPasswordCodeScreen(
                            email = resetEmail,
                            onVerify = { code ->
                                if (!resetLoading) {
                                    resetLoading = true
                                    resetError = null
                                    coroutineScope.launch {
                                        val res = authVerifyPasswordResetToken(API_BASE_URL, code)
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
                            },
                            onResend = {
                                resetError = null
                                coroutineScope.launch {
                                    authForgotPassword(API_BASE_URL, resetEmail)
                                }
                            },
                            onChangeEmail = {
                                resetError = null
                                route = AppRoute.ForgotPassword
                            },
                            isLoading = resetLoading,
                            errorMessage = resetError,
                            onCodeEdited = { resetError = null }
                        )

                        AppRoute.ResetPassword -> ResetPasswordScreen(
                            onSubmit = { newPassword ->
                                if (!resetLoading) {
                                    resetLoading = true
                                    resetError = null
                                    coroutineScope.launch {
                                        val res = authResetPassword(
                                            apiBaseUrl = API_BASE_URL,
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
                                            resetError = res.message ?: "Reset kata sandi gagal."
                                        }
                                    }
                                }
                            },
                            onBackToLogin = {
                                resetToken = ""
                                resetError = null
                                route = AppRoute.Login
                            },
                            isLoading = resetLoading,
                            errorMessage = resetError
                        )

                        AppRoute.Home -> MainShell(
                            selectedTab = homeTab,
                            onTabSelected = { homeTab = it },
                            darkTheme = darkTheme,
                            onDarkThemeChange = { darkTheme = it },
                            onOpenEditProfile = {
                                profileInfo = null
                                profileError = null
                                route = AppRoute.EditProfile
                            },
                            onOpenSecurity = {
                                securityInfo = null
                                securityError = null
                                mfaSetupSecret = null
                                mfaSetupQrUrl = null
                                route = AppRoute.Security
                                refreshSecurityState()
                            },
                            onOpenDesignSystem = { route = AppRoute.Showcase },
                            onLogout = {
                                coroutineScope.launch {
                                    authLogout(API_BASE_URL, storageDir, MVP_MASTER_KEY_HEX)
                                    loginError = null
                                    registerError = null
                                    userName = ""
                                    userEmail = ""
                                    userAvatarUrl = null
                                    homeTab = HomeTab.Home
                                    route = AppRoute.Login
                                }
                            },
                            userName = userName,
                            userEmail = userEmail,
                            userAvatarUrl = userAvatarUrl
                        )

                        AppRoute.EditProfile -> EditProfileScreen(
                            userName = userName.ifBlank { "Sahabat" },
                            userEmail = userEmail,
                            avatarUrl = userAvatarUrl,
                            isUploading = profileLoading,
                            infoMessage = profileInfo,
                            errorMessage = profileError,
                            onUploadAvatarFile = { localPath ->
                                if (!profileLoading) {
                                    profileLoading = true
                                    profileInfo = null
                                    profileError = null
                                    coroutineScope.launch {
                                        try {
                                            val res = authUploadAvatar(
                                                apiBaseUrl = API_BASE_URL,
                                                filePath = localPath,
                                                storageDir = storageDir,
                                                masterKeyHex = MVP_MASTER_KEY_HEX
                                            )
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
                            },
                            onRefreshProfile = {
                                if (!profileLoading) {
                                    profileLoading = true
                                    profileInfo = null
                                    profileError = null
                                    coroutineScope.launch {
                                        val me = authGetMe(API_BASE_URL, storageDir, MVP_MASTER_KEY_HEX)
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
                            },
                            onBack = { route = AppRoute.Home }
                        )

                        AppRoute.Security -> AccountSecurityScreen(
                            mfaEnabled = mfaEnabled,
                            mfaSetupSecret = mfaSetupSecret,
                            mfaSetupQrUrl = mfaSetupQrUrl,
                            sessions = activeSessions,
                            maxSessions = maxSessions,
                            isLoading = securityLoading,
                            infoMessage = securityInfo,
                            errorMessage = securityError,
                            onSetupMfa = {
                                coroutineScope.launch {
                                    securityLoading = true
                                    securityError = null
                                    securityInfo = null
                                    val res = authMfaSetup(API_BASE_URL, storageDir, MVP_MASTER_KEY_HEX)
                                    securityLoading = false
                                    if (res.success) {
                                        mfaSetupSecret = res.secret
                                        mfaSetupQrUrl = res.qrCodeUrl
                                        securityInfo = "Secret 2FA diterbitkan. Pindai QR atau masukkan kode 6 digit."
                                    } else {
                                        securityError = res.message ?: "Gagal memulai setup MFA."
                                    }
                                }
                            },
                            onVerifyEnableMfa = { code ->
                                coroutineScope.launch {
                                    securityLoading = true
                                    securityError = null
                                    securityInfo = null
                                    val res = authMfaVerify(API_BASE_URL, code, storageDir, MVP_MASTER_KEY_HEX)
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
                            },
                            onDisableMfa = { code ->
                                coroutineScope.launch {
                                    securityLoading = true
                                    securityError = null
                                    securityInfo = null
                                    val res = authMfaDisable(API_BASE_URL, code, storageDir, MVP_MASTER_KEY_HEX)
                                    securityLoading = false
                                    if (res.success) {
                                        mfaEnabled = false
                                        securityInfo = res.message ?: "2FA berhasil dinonaktifkan."
                                    } else {
                                        securityError = res.message ?: "Gagal menonaktifkan 2FA."
                                    }
                                }
                            },
                            onRefreshSessions = { refreshSecurityState() },
                            onRevokeSession = { sessionId ->
                                coroutineScope.launch {
                                    securityLoading = true
                                    securityError = null
                                    val res = authRevokeSession(API_BASE_URL, sessionId, storageDir, MVP_MASTER_KEY_HEX)
                                    securityLoading = false
                                    if (res.success) {
                                        securityInfo = res.message
                                        refreshSecurityState()
                                    } else {
                                        securityError = res.message
                                    }
                                }
                            },
                            onRevokeOtherSessions = {
                                coroutineScope.launch {
                                    securityLoading = true
                                    securityError = null
                                    val res = authRevokeOtherSessions(API_BASE_URL, storageDir, MVP_MASTER_KEY_HEX)
                                    securityLoading = false
                                    if (res.success) {
                                        securityInfo = res.message
                                        refreshSecurityState()
                                    } else {
                                        securityError = res.message
                                    }
                                }
                            },
                            onRevokeAllSessions = {
                                coroutineScope.launch {
                                    securityLoading = true
                                    val res = authRevokeAllSessions(API_BASE_URL, storageDir, MVP_MASTER_KEY_HEX)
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
                            },
                            onBack = { route = AppRoute.Home }
                        )

                        AppRoute.Showcase -> DesignSystemShowcase(
                            darkTheme = darkTheme,
                            onDarkThemeChange = { darkTheme = it }
                        )
                    }
                }
            }
        }
    }
}

@Composable
private fun SystemBarsEffect(route: AppRoute, darkTheme: Boolean) {
    val view = LocalView.current
    SideEffect {
        val window = (view.context as? Activity)?.window ?: return@SideEffect
        val controller = WindowCompat.getInsetsController(window, view)
        when (route) {
            AppRoute.Splash, AppRoute.Onboarding -> {
                controller.isAppearanceLightStatusBars = true
                controller.isAppearanceLightNavigationBars = true
            }
            AppRoute.Login, AppRoute.Register, AppRoute.VerifyEmail, AppRoute.Mfa,
            AppRoute.ForgotPassword, AppRoute.ForgotCode, AppRoute.ResetPassword,
            AppRoute.Home, AppRoute.EditProfile, AppRoute.Security -> {
                controller.isAppearanceLightStatusBars = true
                controller.isAppearanceLightNavigationBars = !darkTheme
            }
            AppRoute.Showcase -> {
                controller.isAppearanceLightStatusBars = !darkTheme
                controller.isAppearanceLightNavigationBars = !darkTheme
            }
        }
    }
}
