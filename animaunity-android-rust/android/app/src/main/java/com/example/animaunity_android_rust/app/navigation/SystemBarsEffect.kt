package com.example.animaunity_android_rust.app.navigation

import android.app.Activity
import androidx.compose.runtime.Composable
import androidx.compose.runtime.SideEffect
import androidx.compose.ui.platform.LocalView
import androidx.core.view.WindowCompat

@Composable
fun SystemBarsEffect(route: AppRoute, darkTheme: Boolean) {
    val view = LocalView.current
    SideEffect {
        val window = (view.context as? Activity)?.window ?: return@SideEffect
        val controller = WindowCompat.getInsetsController(window, view)
        when (route) {
            AppRoute.Splash, AppRoute.Onboarding -> {
                controller.isAppearanceLightStatusBars = true
                controller.isAppearanceLightNavigationBars = true
            }
            AppRoute.AuthLanding, AppRoute.Login, AppRoute.AuthSuccess, AppRoute.Register, AppRoute.VerifyEmail, AppRoute.Mfa,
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
