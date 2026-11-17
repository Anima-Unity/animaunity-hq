package com.example.animaunity_android_rust.app.navigation

enum class AppRoute {
    Splash, Onboarding, AuthLanding, Login, Register, VerifyEmail, Mfa, AuthSuccess,
    ForgotPassword, ForgotCode, ResetPassword,
    Home, EditProfile, Security, Showcase
}

fun resolveBackTarget(route: AppRoute): AppRoute? = when (route) {
    AppRoute.Login, AppRoute.Register -> AppRoute.AuthLanding
    AppRoute.Mfa, AppRoute.ForgotPassword, AppRoute.ResetPassword -> AppRoute.Login
    AppRoute.VerifyEmail -> AppRoute.Register
    AppRoute.ForgotCode -> AppRoute.ForgotPassword
    AppRoute.EditProfile, AppRoute.Security, AppRoute.Showcase -> AppRoute.Home
    else -> null
}
