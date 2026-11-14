package com.example.animaunity_android_rust.app.navigation

enum class AppRoute {
    Splash, Onboarding, Login, Register, VerifyEmail, Mfa,
    ForgotPassword, ForgotCode, ResetPassword,
    Home, EditProfile, Security, Showcase
}

fun resolveBackTarget(route: AppRoute): AppRoute? = when (route) {
    AppRoute.Register, AppRoute.Mfa,
    AppRoute.ForgotPassword, AppRoute.ResetPassword -> AppRoute.Login
    AppRoute.VerifyEmail -> AppRoute.Register
    AppRoute.ForgotCode -> AppRoute.ForgotPassword
    AppRoute.EditProfile, AppRoute.Security, AppRoute.Showcase -> AppRoute.Home
    else -> null
}
