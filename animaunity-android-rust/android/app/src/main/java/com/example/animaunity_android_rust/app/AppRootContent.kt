package com.example.animaunity_android_rust.app

import androidx.compose.animation.Crossfade
import androidx.compose.animation.core.tween
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.MaterialTheme
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import com.example.animaunity_android_rust.app.navigation.AppRoute
import com.example.animaunity_android_rust.app.state.AnimaAppState
import com.example.animaunity_android_rust.feature.auth.state.rememberAuthFlowState
import com.example.animaunity_android_rust.feature.profile.state.rememberProfileState
import com.example.animaunity_android_rust.feature.security.state.rememberSecurityState
import com.example.animaunity_android_rust.app.debug.DesignSystemShowcase
import com.example.animaunity_android_rust.feature.onboarding.OnboardingScreen
import com.example.animaunity_android_rust.feature.auth.screens.ForgotPasswordCodeScreen
import com.example.animaunity_android_rust.feature.auth.screens.ForgotPasswordScreen
import com.example.animaunity_android_rust.feature.auth.screens.LoginScreen
import com.example.animaunity_android_rust.feature.auth.screens.MfaScreen
import com.example.animaunity_android_rust.feature.auth.screens.RegisterScreen
import com.example.animaunity_android_rust.feature.auth.screens.ResetPasswordScreen
import com.example.animaunity_android_rust.feature.auth.screens.VerifyEmailScreen
import com.example.animaunity_android_rust.feature.profile.screens.EditProfileScreen
import com.example.animaunity_android_rust.feature.security.screens.AccountSecurityScreen
import com.example.animaunity_android_rust.ui.screens.home.MainShell

@Composable
fun AppRootContent(appState: AnimaAppState) {
    val context = LocalContext.current

    val authState = rememberAuthFlowState(
        bridge = appState.bridge,
        onAuthenticated = { name, email, avatarUrl ->
            appState.enterHome(name = name, email = email, avatarUrl = avatarUrl)
        },
        onNavigateToMfa = { appState.navigateTo(AppRoute.Mfa) },
        onNavigateToVerifyEmail = { appState.navigateTo(AppRoute.VerifyEmail) },
        onNavigateToLogin = { appState.navigateTo(AppRoute.Login) },
        onNavigateToForgotCode = { appState.navigateTo(AppRoute.ForgotCode) },
        onNavigateToResetPassword = { appState.navigateTo(AppRoute.ResetPassword) }
    )

    val profileState = rememberProfileState(
        bridge = appState.bridge,
        onUserProfileSynced = { name, email, avatarUrl ->
            appState.updateAuthenticatedUser(name = name, email = email, avatarUrl = avatarUrl)
        },
        onAvatarUpdated = { avatarUrl ->
            appState.updateUserAvatar(avatarUrl)
        }
    )

    val securityState = rememberSecurityState(
        bridge = appState.bridge,
        isSessionActive = { appState.isAuthenticated },
        onSessionInvalidated = { appState.onAllSessionsRevoked() }
    )

    appState.onLeaveMfaRoute = { authState.clearMfaChallengeState() }
    appState.onClearResetToken = { authState.clearResetToken() }
    appState.onDeepLinkVerification = { token, email ->
        authState.handleEmailVerificationDeepLink(token = token, email = email)
    }
    appState.onResetFeatureStates = {
        authState.resetAll()
        profileState.resetAll()
        securityState.resetAll()
    }

    LaunchedEffect(appState.route, authState.resetToken) {
        if (appState.route == AppRoute.ResetPassword && authState.resetToken.isBlank()) {
            authState.resetError = "Sesi pemulihan berakhir. Masukkan ulang kode verifikasi."
            appState.navigateTo(AppRoute.ForgotCode)
        }
    }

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
                    authState.login(email = email, password = password)
                },
                onGoToRegister = {
                    authState.registerError = null
                    appState.navigateTo(AppRoute.Register)
                },
                onForgotPassword = {
                    authState.resetError = null
                    appState.navigateTo(AppRoute.ForgotPassword)
                },
                onResendVerification = { email ->
                    if (email.isNotBlank()) authState.pendingEmail = email
                    authState.verifyError = null
                    authState.verifyInfo = null
                    appState.navigateTo(AppRoute.VerifyEmail)
                },
                onGoogleSignIn = {
                    authState.startGoogleOAuth(context = context, fromRegister = false)
                },
                initialEmail = authState.loginPrefilledEmail,
                infoMessage = authState.loginInfoMessage,
                isLoading = authState.loginLoading,
                errorMessage = authState.loginError
            )

            AppRoute.Register -> RegisterScreen(
                onRegister = { name, email, password ->
                    authState.register(name = name, email = email, password = password)
                },
                onGoToLogin = {
                    authState.registerError = null
                    appState.navigateTo(AppRoute.Login)
                },
                onResendVerification = { email ->
                    if (email.isNotBlank()) authState.pendingEmail = email
                    authState.verifyError = null
                    authState.verifyInfo = null
                    appState.navigateTo(AppRoute.VerifyEmail)
                },
                onGoogleSignIn = {
                    authState.startGoogleOAuth(context = context, fromRegister = true)
                },
                isLoading = authState.registerLoading,
                errorMessage = authState.registerError
            )

            AppRoute.VerifyEmail -> VerifyEmailScreen(
                email = authState.pendingEmail,
                onCheckStatus = { targetEmail ->
                    authState.checkEmailVerified(targetEmail)
                },
                onResend = { targetEmail ->
                    authState.resendVerificationEmail(targetEmail)
                },
                onChangeEmail = {
                    if (authState.pendingEmail.isNotBlank()) {
                        appState.navigateTo(AppRoute.Register)
                    } else {
                        appState.navigateTo(AppRoute.Login)
                    }
                },
                isLoading = authState.verifyLoading,
                errorMessage = authState.verifyError,
                infoMessage = authState.verifyInfo
            )

            AppRoute.Mfa -> {
                DisposableEffect(Unit) {
                    onDispose {
                        authState.clearMfaChallengeState()
                    }
                }
                MfaScreen(
                    onVerify = { code ->
                        authState.submitMfaChallenge(code)
                    },
                    onBackToLogin = {
                        authState.clearMfaChallengeState()
                        appState.navigateTo(AppRoute.Login)
                    },
                    initialEmail = authState.mfaPendingEmail.ifBlank { appState.userEmail },
                    onRequestEmergencyReset = { targetEmail ->
                        authState.requestEmergencyMfaReset(targetEmail)
                    },
                    onVerifyEmergencyReset = { targetEmail, otpCode ->
                        authState.verifyEmergencyMfaReset(targetEmail, otpCode)
                    },
                    onCodeEdited = { authState.mfaError = null },
                    isLoading = authState.mfaLoading,
                    errorMessage = authState.mfaError,
                    infoMessage = authState.mfaInfo,
                    emergencyOtpSent = authState.mfaEmergencyOtpSent
                )
            }

            AppRoute.ForgotPassword -> ForgotPasswordScreen(
                onSendCode = { email ->
                    authState.sendPasswordResetCode(email)
                },
                onBackToLogin = { appState.navigateTo(AppRoute.Login) },
                isLoading = authState.resetLoading,
                errorMessage = authState.resetError
            )

            AppRoute.ForgotCode -> ForgotPasswordCodeScreen(
                email = authState.resetEmail,
                onVerify = { code ->
                    authState.verifyPasswordResetCode(code)
                },
                onResend = {
                    authState.resendPasswordResetCode()
                },
                onChangeEmail = {
                    authState.resetError = null
                    appState.navigateTo(AppRoute.ForgotPassword)
                },
                isLoading = authState.resetLoading,
                errorMessage = authState.resetError,
                onCodeEdited = { authState.resetError = null }
            )

            AppRoute.ResetPassword -> ResetPasswordScreen(
                onSubmit = { newPassword ->
                    authState.submitNewPassword(newPassword)
                },
                onBackToLogin = {
                    authState.clearResetToken()
                    authState.resetError = null
                    appState.navigateTo(AppRoute.Login)
                },
                isLoading = authState.resetLoading,
                errorMessage = authState.resetError
            )

            AppRoute.Home -> MainShell(
                selectedTab = appState.homeTab,
                onTabSelected = { appState.homeTab = it },
                darkTheme = appState.darkTheme,
                onDarkThemeChange = { appState.darkTheme = it },
                onOpenEditProfile = {
                    profileState.clearFeedback()
                    appState.navigateTo(AppRoute.EditProfile)
                },
                onOpenSecurity = {
                    securityState.clearFeedback()
                    appState.navigateTo(AppRoute.Security)
                    securityState.refreshSecurityState()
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
                isUploading = profileState.profileLoading,
                infoMessage = profileState.profileInfo,
                errorMessage = profileState.profileError,
                onUploadAvatarFile = { localPath ->
                    profileState.uploadAvatar(localPath)
                },
                onRefreshProfile = {
                    profileState.refreshProfile()
                },
                onBack = { appState.navigateTo(AppRoute.Home) }
            )

            AppRoute.Security -> AccountSecurityScreen(
                mfaEnabled = securityState.mfaEnabled,
                mfaSetupSecret = securityState.mfaSetupSecret,
                mfaSetupQrUrl = securityState.mfaSetupQrUrl,
                sessions = securityState.activeSessions,
                maxSessions = securityState.maxSessions,
                isLoading = securityState.securityLoading,
                infoMessage = securityState.securityInfo,
                errorMessage = securityState.securityError,
                onSetupMfa = { securityState.setupMfa() },
                onVerifyEnableMfa = { code -> securityState.verifyEnableMfa(code) },
                onDisableMfa = { code -> securityState.disableMfa(code) },
                onRefreshSessions = { securityState.refreshSecurityState() },
                onRevokeSession = { sessionId -> securityState.revokeSession(sessionId) },
                onRevokeOtherSessions = { securityState.revokeOtherSessions() },
                onRevokeAllSessions = { securityState.revokeAllSessions() },
                onBack = { appState.navigateTo(AppRoute.Home) }
            )

            AppRoute.Showcase -> DesignSystemShowcase(
                darkTheme = appState.darkTheme,
                onDarkThemeChange = { appState.darkTheme = it }
            )
        }
    }
}
