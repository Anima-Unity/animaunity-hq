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
import androidx.compose.runtime.mutableStateOf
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
import com.example.animaunity_android_rust.ui.screens.home.HomeTab
import com.example.animaunity_android_rust.ui.screens.home.MainShell
import com.example.animaunity_android_rust.ui.theme.AnimaUnityTheme
import kotlinx.coroutines.launch

private enum class AppRoute {
    Splash, Onboarding, Login, Register, VerifyEmail, Mfa,
    ForgotPassword, ForgotCode, ResetPassword,
    Home, Showcase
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

            var resetEmail by rememberSaveable { mutableStateOf("") }
            var resetToken by rememberSaveable { mutableStateOf("") }
            var userName by rememberSaveable { mutableStateOf("") }
            var userEmail by rememberSaveable { mutableStateOf("") }

            var loginLoading by rememberSaveable { mutableStateOf(false) }
            var loginError by rememberSaveable { mutableStateOf<String?>(null) }

            var registerLoading by rememberSaveable { mutableStateOf(false) }
            var registerError by rememberSaveable { mutableStateOf<String?>(null) }

            var verifyLoading by rememberSaveable { mutableStateOf(false) }
            var verifyError by rememberSaveable { mutableStateOf<String?>(null) }
            var verifyInfo by rememberSaveable { mutableStateOf<String?>(null) }

            var homeTab by rememberSaveable { mutableStateOf(HomeTab.Home) }

            val enterHome: () -> Unit = {
                homeTab = HomeTab.Home
                route = AppRoute.Home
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
                                        enterHome()
                                    } else if (result.mfaRequired) {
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

                        if (sessionCheck.mfaRequired) {
                            route = AppRoute.Mfa
                        } else {
                            enterHome()
                            coroutineScope.launch {
                                val prof = userGetProfile(API_BASE_URL, storageDir, MVP_MASTER_KEY_HEX)
                                if (prof.success && prof.user != null) {
                                    userName = prof.user!!.name
                                    userEmail = prof.user!!.email
                                }
                            }
                        }
                    } else {
                        if (route == AppRoute.Splash) {
                            route = AppRoute.Onboarding
                        }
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
                AppRoute.Showcase -> AppRoute.Home
                else -> null
            }
            BackHandler(enabled = backTarget != null) {
                if (route == AppRoute.ResetPassword) resetToken = ""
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
                                                storageDir = storageDir,
                                                masterKeyHex = MVP_MASTER_KEY_HEX
                                            )
                                            loginLoading = false

                                            if (result.success && result.user != null) {
                                                userName = result.user!!.name
                                                userEmail = result.user!!.email
                                                enterHome()
                                            } else if (result.mfaRequired) {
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
                            onForgotPassword = { route = AppRoute.ForgotPassword },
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
                                            val res = authRegister(API_BASE_URL, name, email, password)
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
                                            val res = authGetEmailStatus(API_BASE_URL, targetEmail)
                                            verifyLoading = false
                                            if (res.success) {
                                                loginPrefilledEmail = targetEmail
                                                loginInfoMessage = "Email sudah diverifikasi! Silakan masuk."
                                                route = AppRoute.Login
                                            } else {
                                                verifyError = res.message ?: "Email belum diverifikasi."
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
                                coroutineScope.launch {
                                    val res = authVerifyMfa(API_BASE_URL, code, storageDir, MVP_MASTER_KEY_HEX)
                                    if (res.success && res.user != null) {
                                        userName = res.user!!.name
                                        userEmail = res.user!!.email
                                        enterHome()
                                    }
                                }
                            },
                            onBackToLogin = { route = AppRoute.Login }
                        )

                        AppRoute.ForgotPassword -> ForgotPasswordScreen(
                            onSendCode = { email ->
                                coroutineScope.launch {
                                    val res = authForgotPassword(API_BASE_URL, email)
                                    if (res.success) {
                                        resetEmail = email
                                        route = AppRoute.ForgotCode
                                    }
                                }
                            },
                            onBackToLogin = { route = AppRoute.Login }
                        )

                        AppRoute.ForgotCode -> ForgotPasswordCodeScreen(
                            email = resetEmail,
                            onVerify = { code ->
                                resetToken = code
                                route = AppRoute.ResetPassword
                            },
                            onResend = {
                                coroutineScope.launch {
                                    authForgotPassword(API_BASE_URL, resetEmail)
                                }
                            },
                            onChangeEmail = { route = AppRoute.ForgotPassword }
                        )

                        AppRoute.ResetPassword -> ResetPasswordScreen(
                            onSubmit = { newPassword ->
                                coroutineScope.launch {
                                    val res = authResetPassword(API_BASE_URL, resetEmail, resetToken, newPassword)
                                    if (res.success) {
                                        resetToken = ""
                                        route = AppRoute.Login
                                    }
                                }
                            },
                            onBackToLogin = {
                                resetToken = ""
                                route = AppRoute.Login
                            }
                        )

                        AppRoute.Home -> MainShell(
                            selectedTab = homeTab,
                            onTabSelected = { homeTab = it },
                            darkTheme = darkTheme,
                            onDarkThemeChange = { darkTheme = it },
                            onOpenDesignSystem = { route = AppRoute.Showcase },
                            onLogout = {
                                coroutineScope.launch {
                                    authLogout(storageDir)
                                    loginError = null
                                    registerError = null
                                    userName = ""
                                    userEmail = ""
                                    homeTab = HomeTab.Home
                                    route = AppRoute.Login
                                }
                            },
                            userName = userName,
                            userEmail = userEmail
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
            AppRoute.Home -> {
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
