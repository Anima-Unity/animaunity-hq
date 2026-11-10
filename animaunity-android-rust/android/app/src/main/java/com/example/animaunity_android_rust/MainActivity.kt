package com.example.animaunity_android_rust

import android.app.Activity
import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.BackHandler
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.animation.Crossfade
import androidx.compose.animation.core.tween
import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.runtime.Composable
import androidx.compose.runtime.SideEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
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

private enum class AppRoute {
    Onboarding, Login, Register, VerifyEmail, Mfa,
    ForgotPassword, ForgotCode, ResetPassword,
    Home, Showcase
}

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        installSplashScreen()
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()

        setContent {
            val systemDarkTheme = isSystemInDarkTheme()

            var darkTheme by rememberSaveable { mutableStateOf(systemDarkTheme) }
            var route by rememberSaveable { mutableStateOf(AppRoute.Onboarding) }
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
                    animationSpec = tween(durationMillis = 400),
                    label = "routeCrossfade"
                ) { current ->
                    when (current) {
                        AppRoute.Onboarding -> OnboardingScreen(
                            onSkip = { route = AppRoute.Login },
                            onFinished = { route = AppRoute.Register }
                        )

                        AppRoute.Login -> LoginScreen(
                            onLogin = { email, password ->
                                if (!loginLoading) {
                                    loginLoading = true
                                    loginError = null

                                    Thread {
                                        try {
                                            val result = login(
                                                "http://127.0.0.1:18080/api/v1",
                                                email,
                                                password
                                            )

                                            runOnUiThread {
                                                loginLoading = false

                                                when {
                                                    result.success && result.user != null -> {
                                                        userName = result.user!!.name
                                                        userEmail = result.user!!.email
                                                        enterHome()
                                                    }
                                                    result.mfaRequired -> {
                                                        loginError = "Akun membutuhkan verifikasi MFA. Integrasi verifikasi MFA akan dilanjutkan berikutnya."
                                                    }
                                                    else -> {
                                                        loginError = result.message ?: "Login gagal."
                                                    }
                                                }
                                            }
                                        } catch (error: Exception) {
                                            runOnUiThread {
                                                loginLoading = false
                                                loginError = error.message ?: "Terjadi kesalahan saat login."
                                            }
                                        }
                                    }.start()
                                }
                            },
                            onGoToRegister = { route = AppRoute.Register },
                            onForgotPassword = { route = AppRoute.ForgotPassword },
                            onGoogleSignIn = {}
                            ,
                            isLoading = loginLoading,
                            errorMessage = loginError
                        )

                        AppRoute.Register -> RegisterScreen(
                            // TODO: panggil Rust core, sukses -> kirim kode ke email.
                            onRegister = { name, email, _ ->
                                userName = name
                                userEmail = email
                                pendingEmail = email
                                route = AppRoute.VerifyEmail
                            },
                            onGoToLogin = { route = AppRoute.Login },
                            // TODO: Credential Manager / Google Sign-In, sementara langsung ke Home.
                            onGoogleSignIn = enterHome
                        )

                        AppRoute.VerifyEmail -> VerifyEmailScreen(
                            email = pendingEmail,
                            // TODO: verifikasi kode lewat Rust core, sukses -> Home.
                            onVerify = { enterHome() },
                            // TODO: minta kode baru lewat Rust core.
                            onResend = { },
                            onChangeEmail = { route = AppRoute.Register }
                        )

                        AppRoute.Mfa -> MfaScreen(
                            // TODO: verifikasi kode MFA lewat Rust core, sukses -> Home.
                            onVerify = { enterHome() },
                            onBackToLogin = { route = AppRoute.Login }
                        )

                        AppRoute.ForgotPassword -> ForgotPasswordScreen(
                            // TODO: minta kode reset lewat Rust core (selalu sukses walau email tak terdaftar).
                            onSendCode = { email ->
                                resetEmail = email
                                route = AppRoute.ForgotCode
                            },
                            onBackToLogin = { route = AppRoute.Login }
                        )

                        AppRoute.ForgotCode -> ForgotPasswordCodeScreen(
                            email = resetEmail,
                            // TODO: verifikasi kode lewat Rust core dan terima reset token. Sementara token = kode.
                            onVerify = { code ->
                                resetToken = code
                                route = AppRoute.ResetPassword
                            },
                            // TODO: minta kode reset baru lewat Rust core.
                            onResend = { },
                            onChangeEmail = { route = AppRoute.ForgotPassword }
                        )

                        AppRoute.ResetPassword -> ResetPasswordScreen(
                            // TODO: kirim resetToken + kata sandi baru lewat Rust core, sukses -> Login.
                            onSubmit = { _ ->
                                resetToken = ""
                                route = AppRoute.Login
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
                                clearSession()
                                loginError = null
                                userName = ""
                                userEmail = ""
                                homeTab = HomeTab.Home
                                route = AppRoute.Login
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

/** Satu-satunya tempat yang mengatur warna ikon status/navigation bar, supaya tidak saling menimpa saat Crossfade. */
@Composable
private fun SystemBarsEffect(route: AppRoute, darkTheme: Boolean) {
    val view = LocalView.current
    SideEffect {
        val window = (view.context as? Activity)?.window ?: return@SideEffect
        val controller = WindowCompat.getInsetsController(window, view)
        when (route) {
            AppRoute.Onboarding -> {
                controller.isAppearanceLightStatusBars = true
                controller.isAppearanceLightNavigationBars = true
            }
            // Layar berheader pastel: ikon status bar selalu gelap; nav bar mengikuti tema.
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
