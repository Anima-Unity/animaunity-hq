package com.example.animaunity_android_rust.ui.navigation

import com.example.animaunity_android_rust.app.navigation.AppRoute

import androidx.compose.animation.Crossfade
import androidx.compose.animation.core.tween
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.MaterialTheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import com.example.animaunity_android_rust.app.state.AnimaAppState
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
import com.example.animaunity_android_rust.ui.screens.home.MainShell

@Composable
fun AppRootContent(appState: AnimaAppState) {
    val context = LocalContext.current

    Crossfade(
        targetState = appState.route,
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
                onSkip = { appState.navigateTo(AppRoute.Login) },
                onFinished = { appState.navigateTo(AppRoute.Register) }
            )

            AppRoute.Login -> LoginScreen(
                onLogin = { email, password ->
                    appState.login(email = email, password = password)
                },
                onGoToRegister = {
                    appState.registerError = null
                    appState.navigateTo(AppRoute.Register)
                },
                onForgotPassword = {
                    appState.resetError = null
                    appState.navigateTo(AppRoute.ForgotPassword)
                },
                onResendVerification = { email ->
                    if (email.isNotBlank()) appState.pendingEmail = email
                    appState.verifyError = null
                    appState.verifyInfo = null
                    appState.navigateTo(AppRoute.VerifyEmail)
                },
                onGoogleSignIn = { appState.startGoogleOAuth(context = context, fromRegister = false) },
                initialEmail = appState.loginPrefilledEmail,
                infoMessage = appState.loginInfoMessage,
                isLoading = appState.loginLoading,
                errorMessage = appState.loginError
            )

            AppRoute.Register -> RegisterScreen(
                onRegister = { name, email, password ->
                    appState.register(name = name, email = email, password = password)
                },
                onGoToLogin = {
                    appState.registerError = null
                    appState.navigateTo(AppRoute.Login)
                },
                onResendVerification = { email ->
                    if (email.isNotBlank()) appState.pendingEmail = email
                    appState.verifyError = null
                    appState.verifyInfo = null
                    appState.navigateTo(AppRoute.VerifyEmail)
                },
                onGoogleSignIn = { appState.startGoogleOAuth(context = context, fromRegister = true) },
                isLoading = appState.registerLoading,
                errorMessage = appState.registerError
            )

            AppRoute.VerifyEmail -> VerifyEmailScreen(
                email = appState.pendingEmail,
                onCheckStatus = { targetEmail ->
                    appState.checkEmailVerified(targetEmail)
                },
                onResend = { targetEmail ->
                    appState.resendVerificationEmail(targetEmail)
                },
                onChangeEmail = {
                    if (appState.pendingEmail.isNotBlank()) {
                        appState.navigateTo(AppRoute.Register)
                    } else {
                        appState.navigateTo(AppRoute.Login)
                    }
                },
                isLoading = appState.verifyLoading,
                errorMessage = appState.verifyError,
                infoMessage = appState.verifyInfo
            )

            AppRoute.Mfa -> MfaScreen(
                onVerify = { code ->
                    appState.submitMfaChallenge(code)
                },
                onBackToLogin = {
                    appState.mfaPendingPassword = ""
                    appState.mfaError = null
                    appState.mfaInfo = null
                    appState.mfaEmergencyOtpSent = false
                    appState.navigateTo(AppRoute.Login)
                },
                initialEmail = appState.mfaPendingEmail.ifBlank { appState.userEmail },
                onRequestEmergencyReset = { targetEmail ->
                    appState.requestEmergencyMfaReset(targetEmail)
                },
                onVerifyEmergencyReset = { targetEmail, otpCode ->
                    appState.verifyEmergencyMfaReset(targetEmail, otpCode)
                },
                onCodeEdited = { appState.mfaError = null },
                isLoading = appState.mfaLoading,
                errorMessage = appState.mfaError,
                infoMessage = appState.mfaInfo,
                emergencyOtpSent = appState.mfaEmergencyOtpSent
            )

            AppRoute.ForgotPassword -> ForgotPasswordScreen(
                onSendCode = { email ->
                    appState.sendPasswordResetCode(email)
                },
                onBackToLogin = { appState.navigateTo(AppRoute.Login) },
                isLoading = appState.resetLoading,
                errorMessage = appState.resetError
            )

            AppRoute.ForgotCode -> ForgotPasswordCodeScreen(
                email = appState.resetEmail,
                onVerify = { code ->
                    appState.verifyPasswordResetCode(code)
                },
                onResend = {
                    appState.resendPasswordResetCode()
                },
                onChangeEmail = {
                    appState.resetError = null
                    appState.navigateTo(AppRoute.ForgotPassword)
                },
                isLoading = appState.resetLoading,
                errorMessage = appState.resetError,
                onCodeEdited = { appState.resetError = null }
            )

            AppRoute.ResetPassword -> ResetPasswordScreen(
                onSubmit = { newPassword ->
                    appState.submitNewPassword(newPassword)
                },
                onBackToLogin = {
                    appState.resetToken = ""
                    appState.resetError = null
                    appState.navigateTo(AppRoute.Login)
                },
                isLoading = appState.resetLoading,
                errorMessage = appState.resetError
            )

            AppRoute.Home -> MainShell(
                selectedTab = appState.homeTab,
                onTabSelected = { appState.homeTab = it },
                darkTheme = appState.darkTheme,
                onDarkThemeChange = { appState.darkTheme = it },
                onOpenEditProfile = {
                    appState.profileInfo = null
                    appState.profileError = null
                    appState.navigateTo(AppRoute.EditProfile)
                },
                onOpenSecurity = {
                    appState.securityInfo = null
                    appState.securityError = null
                    appState.mfaSetupSecret = null
                    appState.mfaSetupQrUrl = null
                    appState.navigateTo(AppRoute.Security)
                    appState.refreshSecurityState()
                },
                onOpenDesignSystem = { appState.navigateTo(AppRoute.Showcase) },
                onLogout = { appState.logout() },
                userName = appState.userName,
                userEmail = appState.userEmail,
                userAvatarUrl = appState.userAvatarUrl
            )

            AppRoute.EditProfile -> EditProfileScreen(
                userName = appState.userName.ifBlank { "Sahabat" },
                userEmail = appState.userEmail,
                avatarUrl = appState.userAvatarUrl,
                isUploading = appState.profileLoading,
                infoMessage = appState.profileInfo,
                errorMessage = appState.profileError,
                onUploadAvatarFile = { localPath ->
                    appState.uploadAvatar(localPath)
                },
                onRefreshProfile = {
                    appState.refreshProfile()
                },
                onBack = { appState.navigateTo(AppRoute.Home) }
            )

            AppRoute.Security -> AccountSecurityScreen(
                mfaEnabled = appState.mfaEnabled,
                mfaSetupSecret = appState.mfaSetupSecret,
                mfaSetupQrUrl = appState.mfaSetupQrUrl,
                sessions = appState.activeSessions,
                maxSessions = appState.maxSessions,
                isLoading = appState.securityLoading,
                infoMessage = appState.securityInfo,
                errorMessage = appState.securityError,
                onSetupMfa = { appState.setupMfa() },
                onVerifyEnableMfa = { code -> appState.verifyEnableMfa(code) },
                onDisableMfa = { code -> appState.disableMfa(code) },
                onRefreshSessions = { appState.refreshSecurityState() },
                onRevokeSession = { sessionId -> appState.revokeSession(sessionId) },
                onRevokeOtherSessions = { appState.revokeOtherSessions() },
                onRevokeAllSessions = { appState.revokeAllSessions() },
                onBack = { appState.navigateTo(AppRoute.Home) }
            )

            AppRoute.Showcase -> DesignSystemShowcase(
                darkTheme = appState.darkTheme,
                onDarkThemeChange = { appState.darkTheme = it }
            )
        }
    }
}
