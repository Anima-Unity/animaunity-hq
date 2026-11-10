package com.example.animaunity_android_rust

import android.app.Activity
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
            var resetEmail by rememberSaveable { mutableStateOf("") }
            var resetToken by rememberSaveable { mutableStateOf("") }
            var userName by rememberSaveable { mutableStateOf("") }
            var userEmail by rememberSaveable { mutableStateOf("") }
            var loginLoading by rememberSaveable { mutableStateOf(false) }
            var loginError by rememberSaveable { mutableStateOf<String?>(null) }
            var homeTab by rememberSaveable { mutableStateOf(HomeTab.Home) }

            val enterHome: () -> Unit = {
                homeTab = HomeTab.Home
                route = AppRoute.Home
            }

            LaunchedEffect(Unit) {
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
                        route = AppRoute.Onboarding
                    }
                } catch (_: Exception) {
                    route = AppRoute.Onboarding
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
                            onGoToRegister = { route = AppRoute.Register },
                            onForgotPassword = { route = AppRoute.ForgotPassword },
                            onGoogleSignIn = {},
                            isLoading = loginLoading,
                            errorMessage = loginError
                        )

                        AppRoute.Register -> RegisterScreen(
                            onRegister = { name, email, password ->
                                coroutineScope.launch {
                                    val res = authRegister(API_BASE_URL, name, email, password)
                                    if (res.success) {
                                        userName = name
                                        userEmail = email
                                        pendingEmail = email
                                        route = AppRoute.VerifyEmail
                                    }
                                }
                            },
                            onGoToLogin = { route = AppRoute.Login },
                            onGoogleSignIn = enterHome
                        )

                        AppRoute.VerifyEmail -> VerifyEmailScreen(
                            email = pendingEmail,
                            onVerify = { code ->
                                coroutineScope.launch {
                                    val res = authVerifyEmail(API_BASE_URL, code)
                                    if (res.success) enterHome()
                                }
                            },
                            onResend = {
                                coroutineScope.launch {
                                    authResendEmailVerification(API_BASE_URL, pendingEmail)
                                }
                            },
                            onChangeEmail = { route = AppRoute.Register }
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
