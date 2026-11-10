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
import com.example.animaunity_android_rust.ui.screens.auth.LoginScreen
import com.example.animaunity_android_rust.ui.screens.auth.MfaScreen
import com.example.animaunity_android_rust.ui.screens.auth.RegisterScreen
import com.example.animaunity_android_rust.ui.screens.auth.VerifyEmailScreen
import com.example.animaunity_android_rust.ui.theme.AnimaUnityTheme

private enum class AppRoute { Onboarding, Login, Register, VerifyEmail, Mfa, Showcase }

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

            BackHandler(
                enabled = route == AppRoute.Register ||
                    route == AppRoute.VerifyEmail ||
                    route == AppRoute.Mfa
            ) {
                route = if (route == AppRoute.VerifyEmail) AppRoute.Register else AppRoute.Login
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
                            // TODO: panggil Rust core. Akun ber-MFA -> Mfa, selain itu -> Home.
                            onLogin = { _, _ -> route = AppRoute.Mfa },
                            onGoToRegister = { route = AppRoute.Register },
                            // TODO: Credential Manager / Google Sign-In, sementara masuk ke showcase.
                            onGoogleSignIn = { route = AppRoute.Showcase }
                        )

                        AppRoute.Register -> RegisterScreen(
                            // TODO: panggil Rust core, sukses -> kirim kode ke email.
                            onRegister = { _, email, _ ->
                                pendingEmail = email
                                route = AppRoute.VerifyEmail
                            },
                            onGoToLogin = { route = AppRoute.Login },
                            // TODO: Credential Manager / Google Sign-In, sementara masuk ke showcase.
                            onGoogleSignIn = { route = AppRoute.Showcase }
                        )

                        AppRoute.VerifyEmail -> VerifyEmailScreen(
                            email = pendingEmail,
                            // TODO: verifikasi kode lewat Rust core, sukses -> Home.
                            onVerify = { route = AppRoute.Showcase },
                            // TODO: minta kode baru lewat Rust core.
                            onResend = { },
                            onChangeEmail = { route = AppRoute.Register }
                        )

                        AppRoute.Mfa -> MfaScreen(
                            // TODO: verifikasi kode MFA lewat Rust core, sukses -> Home.
                            onVerify = { route = AppRoute.Showcase },
                            onBackToLogin = { route = AppRoute.Login }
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
            AppRoute.Login, AppRoute.Register, AppRoute.VerifyEmail, AppRoute.Mfa -> {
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
