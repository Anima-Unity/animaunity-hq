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
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import com.example.animaunity_android_rust.app.navigation.AppRoute
import com.example.animaunity_android_rust.app.state.AnimaAppState
import com.example.animaunity_android_rust.feature.auth.state.rememberAuthFlowState
import com.example.animaunity_android_rust.feature.profile.state.rememberProfileState
import com.example.animaunity_android_rust.feature.profile.state.ProfileOperation
import com.example.animaunity_android_rust.feature.profile.screens.FavoritePetUi
import com.example.animaunity_android_rust.feature.pets.mapper.toFormattedAge
import com.example.animaunity_android_rust.feature.pets.mapper.toLocalizedSpecies
import com.example.animaunity_android_rust.feature.community.state.rememberCommunityState
import com.example.animaunity_android_rust.feature.pets.state.rememberPetsState
import com.example.animaunity_android_rust.feature.security.state.rememberSecurityState
import com.example.animaunity_android_rust.feature.vetcare.state.rememberVetCareState
import com.example.animaunity_android_rust.app.debug.DesignSystemShowcase
import com.example.animaunity_android_rust.feature.onboarding.OnboardingScreen
import com.example.animaunity_android_rust.feature.onboarding.SplashScreen
import com.example.animaunity_android_rust.feature.auth.screens.ForgotPasswordCodeScreen
import com.example.animaunity_android_rust.feature.auth.screens.ForgotPasswordScreen
import com.example.animaunity_android_rust.feature.auth.screens.LoginScreen
import com.example.animaunity_android_rust.feature.auth.screens.AuthSuccessScreen
import com.example.animaunity_android_rust.feature.auth.screens.AuthLandingScreen
import com.example.animaunity_android_rust.feature.auth.screens.MfaScreen
import com.example.animaunity_android_rust.feature.auth.screens.RegisterScreen
import com.example.animaunity_android_rust.feature.auth.screens.ResetPasswordScreen
import com.example.animaunity_android_rust.feature.auth.screens.VerifyEmailScreen
import com.example.animaunity_android_rust.feature.profile.screens.EditProfileScreen
import com.example.animaunity_android_rust.feature.security.screens.AccountSecurityScreen
import com.example.animaunity_android_rust.app.shell.MainShell

@Composable
fun AppRootContent(appState: AnimaAppState) {
    val context = LocalContext.current

    val authState = rememberAuthFlowState(
        bridge = appState.bridge,
        onAuthenticated = { name, email, avatarUrl ->
            appState.onAuthSucceeded(name = name, email = email, avatarUrl = avatarUrl)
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

    val petsState = rememberPetsState(bridge = appState.bridge)
    val communityState = rememberCommunityState(bridge = appState.bridge)
    val vetCareState = rememberVetCareState(bridge = appState.bridge)

    LaunchedEffect(appState.isAuthenticated) {
        if (appState.isAuthenticated) {
            petsState.refreshPets()
            communityState.refreshPosts()
            vetCareState.refreshVetData()
        }
    }

    LaunchedEffect(appState.isAuthenticated, appState.route) {
        if (appState.isAuthenticated && appState.route == AppRoute.Home) {
            profileState.refreshProfile()
        }
    }

    appState.onLeaveMfaRoute = { authState.clearMfaChallengeState() }
    appState.onClearResetToken = { authState.clearResetToken() }
    appState.onDeepLinkVerification = { token, email ->
        authState.handleEmailVerificationDeepLink(token = token, email = email)
    }
    appState.onResetFeatureStates = {
        authState.resetAll()
        profileState.resetAll()
        securityState.resetAll()
        petsState.resetAll()
        communityState.resetAll()
        vetCareState.resetAll()
    }

    val previousRouteState = remember { mutableStateOf(appState.route) }
    LaunchedEffect(appState.route) {
        val previous = previousRouteState.value
        if (previous == AppRoute.Security && appState.route != AppRoute.Security) {
            securityState.clearMfaSetup()
            securityState.clearFeedback()
        }
        previousRouteState.value = appState.route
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
            AppRoute.Splash -> SplashScreen()

            AppRoute.Onboarding -> OnboardingScreen(
                onSkip = { appState.navigateTo(AppRoute.AuthLanding) },
                onFinished = { appState.navigateTo(AppRoute.AuthLanding) }
            )

            AppRoute.AuthLanding -> AuthLandingScreen(
                onLoginClick = { appState.navigateTo(AppRoute.Login) },
                onRegisterClick = { appState.navigateTo(AppRoute.Register) },
                onGoogleSignIn = {
                    authState.startGoogleOAuth(context = context, fromRegister = false)
                }
            )

            AppRoute.AuthSuccess -> AuthSuccessScreen(
                userName = appState.userName,
                onContinueToHome = { appState.enterHome() }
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
                    securityState.clearMfaSetup()
                    appState.navigateTo(AppRoute.Security)
                    securityState.refreshSecurityState()
                },
                onOpenDesignSystem = { appState.navigateTo(AppRoute.Showcase) },
                onLogout = { appState.logout() },
                userName = appState.userName,
                userEmail = appState.userEmail,
                userAvatarUrl = appState.userAvatarUrl,
                profileBio = profileState.profileUser?.bio,
                profileIsVerified = profileState.profileUser?.emailVerifiedAt != null,
                pets = petsState.petUiList,
                backendPets = petsState.backendPets,
                useBackendPets = !petsState.usingFallbackSamples,
                medicalRecordsByPetId = petsState.medicalRecordsByPetId,
                petsSubmitting = petsState.isSubmitting,
                petsError = petsState.errorMessage,
                onCreatePet = { name, kind, breed, birthDateIso, gender, onDone ->
                    petsState.createPet(
                        name = name,
                        categoryLabel = kind,
                        breed = breed,
                        birthDateIso = birthDateIso,
                        genderLabel = gender,
                        onCreated = { onDone() }
                    )
                },
                onLoadPetMedicalRecords = { petId ->
                    petsState.loadMedicalRecords(petId)
                },
                posts = communityState.postUiList,
                repliesByPostId = communityState.repliesByPostId,
                communitySubmitting = communityState.isSubmitting,
                communityError = communityState.errorMessage,
                onCreatePost = { title, body, tag, onDone ->
                    communityState.createPost(
                        title = title,
                        body = body,
                        tagLabel = tag,
                        onCreated = onDone
                    )
                },
                onTogglePostUpvote = { postId ->
                    communityState.toggleUpvote(postId)
                },
                onLoadPostReplies = { postId ->
                    communityState.loadReplies(postId)
                },
                onCreatePostReply = { postId, body, onDone ->
                    communityState.createReply(
                        postId = postId,
                        body = body,
                        onSent = onDone
                    )
                },
                vetClinics = vetCareState.clinics,
                useBackendVetClinics = !vetCareState.usingFallbackClinics,
                doctorsByClinicId = vetCareState.doctorsByClinicId,
                doctorsLoadingByClinicId = vetCareState.doctorsLoadingByClinicId,
                onLoadClinicDoctors = { clinicId ->
                    vetCareState.loadClinicDoctors(clinicId)
                },
                vetAppointments = vetCareState.myAppointments,
                vetSubmitting = vetCareState.isSubmitting,
                vetInfo = vetCareState.infoMessage,
                vetError = vetCareState.errorMessage,
                onBookVetAppointment = { clinic, petId, petName, date, startTime, endTime, notes, onDone ->
                    vetCareState.bookAppointment(
                        clinic = clinic,
                        petId = petId,
                        petName = petName,
                        appointmentDate = date,
                        startTime = startTime,
                        endTime = endTime,
                        notes = notes,
                        onSuccess = onDone
                    )
                },
                onCancelVetAppointment = { appointmentId ->
                    vetCareState.cancelAppointment(appointmentId)
                }
            )

            AppRoute.EditProfile -> EditProfileScreen(
                userName = appState.userName.ifBlank { "Sahabat" },
                userEmail = appState.userEmail,
                avatarUrl = appState.userAvatarUrl,
                profileUser = profileState.profileUser,
                favoritePets = if (!petsState.usingFallbackSamples) {
                    petsState.backendPets.take(2).map { pet ->
                        FavoritePetUi(
                            name = pet.name,
                            kind = pet.toLocalizedSpecies(),
                            ageLabel = pet.toFormattedAge(),
                            imageUrl = (pet.photoUrls.firstOrNull() ?: pet.photoPath)
                                ?.takeIf { it.startsWith("https://") || it.startsWith("http://") }
                        )
                    }
                } else {
                    emptyList()
                },
                isUploading = profileState.profileLoading,
                profileOperation = profileState.profileOperation,
                infoMessage = profileState.profileInfo,
                errorMessage = profileState.profileError,
                onUploadAvatarFile = { localPath ->
                    profileState.uploadAvatar(localPath)
                },
                onRefreshProfile = {
                    profileState.refreshProfile()
                },
                onSaveProfile = { request ->
                    profileState.saveProfile(request)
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
