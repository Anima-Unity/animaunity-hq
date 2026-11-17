package com.example.animaunity_android_rust.app.state

import androidx.compose.runtime.Composable
import androidx.compose.runtime.Stable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.saveable.listSaver
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import com.example.animaunity_android_rust.app.navigation.AppRoute
import com.example.animaunity_android_rust.app.navigation.resolveBackTarget
import com.example.animaunity_android_rust.core.bridge.AnimaRustBridge
import com.example.animaunity_android_rust.app.shell.HomeTab
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch

@Stable
class AnimaAppState(
    val bridge: AnimaRustBridge,
    private val coroutineScope: CoroutineScope,
    initialDarkTheme: Boolean
) {
    var darkTheme by mutableStateOf(initialDarkTheme)
    var route by mutableStateOf(AppRoute.Splash)
        private set

    var userName by mutableStateOf("")
    var userEmail by mutableStateOf("")
    var userAvatarUrl by mutableStateOf<String?>(null)

    var homeTab by mutableStateOf(HomeTab.Home)

    var onLeaveMfaRoute: (() -> Unit)? = null
    var onClearResetToken: (() -> Unit)? = null
    var onResetFeatureStates: (() -> Unit)? = null
    var onDeepLinkVerification: ((token: String?, email: String?) -> Unit)? = null

    val isAuthenticated: Boolean
        get() = userEmail.isNotBlank() || route == AppRoute.Home ||
            route == AppRoute.EditProfile || route == AppRoute.Security

    val backTarget: AppRoute?
        get() = resolveBackTarget(route)

    fun navigateTo(target: AppRoute) {
        val previous = route
        route = target
        if (previous == AppRoute.Mfa && target != AppRoute.Mfa) {
            onLeaveMfaRoute?.invoke()
        }
    }

    fun updateAuthenticatedUser(name: String, email: String, avatarUrl: String?) {
        if (name.isNotBlank()) userName = name
        if (email.isNotBlank()) userEmail = email
        if (avatarUrl != null || email.isNotBlank()) {
            userAvatarUrl = avatarUrl
        }
    }

    fun updateUserAvatar(avatarUrl: String) {
        if (avatarUrl.isNotBlank()) {
            userAvatarUrl = avatarUrl
        }
    }

    fun enterHome(name: String = userName, email: String = userEmail, avatarUrl: String? = userAvatarUrl) {
        updateAuthenticatedUser(name = name, email = email, avatarUrl = avatarUrl)
        homeTab = HomeTab.Home
        navigateTo(AppRoute.Home)
    }

    fun onAuthSucceeded(name: String = userName, email: String = userEmail, avatarUrl: String? = userAvatarUrl) {
        updateAuthenticatedUser(name = name, email = email, avatarUrl = avatarUrl)
        navigateTo(AppRoute.AuthSuccess)
    }

    fun handleBack() {
        val target = backTarget ?: return
        if (route == AppRoute.ResetPassword) {
            onClearResetToken?.invoke()
        }
        navigateTo(target)
    }

    fun handleEmailVerificationDeepLink(token: String?, email: String?) {
        onDeepLinkVerification?.invoke(token, email)
    }

    suspend fun bootstrapSession() {
        delay(950)
        try {
            val sessionCheck = bridge.authCheckSession()
            if (sessionCheck.hasSession && sessionCheck.user != null) {
                userName = sessionCheck.user!!.name
                userEmail = sessionCheck.user!!.email
                userAvatarUrl = sessionCheck.user!!.avatarUrl

                if (sessionCheck.mfaRequired) {
                    navigateTo(AppRoute.Mfa)
                } else {
                    enterHome()
                    coroutineScope.launch {
                        val me = bridge.authGetMe()
                        if (me.success && me.user != null) {
                            userName = me.user!!.name
                            userEmail = me.user!!.email
                            userAvatarUrl = me.user!!.avatarUrl
                        }
                    }
                }
            } else if (route == AppRoute.Splash) {
                navigateTo(AppRoute.Onboarding)
            }
        } catch (_: Exception) {
            if (route == AppRoute.Splash) {
                navigateTo(AppRoute.Onboarding)
            }
        }
    }

    fun onAllSessionsRevoked() {
        userName = ""
        userEmail = ""
        userAvatarUrl = null
        homeTab = HomeTab.Home
        onResetFeatureStates?.invoke()
        navigateTo(AppRoute.Login)
    }

    fun logout() {
        coroutineScope.launch {
            runCatching { bridge.authLogout() }
            userName = ""
            userEmail = ""
            userAvatarUrl = null
            homeTab = HomeTab.Home
            onResetFeatureStates?.invoke()
            navigateTo(AppRoute.Login)
        }
    }

    companion object {
        fun saver(
            bridge: AnimaRustBridge,
            coroutineScope: CoroutineScope,
            initialDarkTheme: Boolean
        ) = listSaver<AnimaAppState, Any?>(
            save = { state ->
                listOf(
                    state.darkTheme,
                    state.route.name,
                    state.userName,
                    state.userEmail,
                    state.userAvatarUrl,
                    state.homeTab.name
                )
            },
            restore = { saved ->
                AnimaAppState(
                    bridge = bridge,
                    coroutineScope = coroutineScope,
                    initialDarkTheme = saved[0] as Boolean
                ).apply {
                    route = AppRoute.valueOf(saved[1] as String)
                    userName = saved[2] as String
                    userEmail = saved[3] as String
                    userAvatarUrl = saved[4] as String?
                    homeTab = HomeTab.valueOf(saved[5] as String)
                }
            }
        )
    }
}

@Composable
fun rememberAnimaAppState(
    storageDir: String,
    initialDarkTheme: Boolean,
    coroutineScope: CoroutineScope = rememberCoroutineScope()
): AnimaAppState {
    val bridge = remember(storageDir) { AnimaRustBridge(storageDir) }
    return rememberSaveable(
        storageDir,
        saver = AnimaAppState.saver(
            bridge = bridge,
            coroutineScope = coroutineScope,
            initialDarkTheme = initialDarkTheme
        )
    ) {
        AnimaAppState(
            bridge = bridge,
            coroutineScope = coroutineScope,
            initialDarkTheme = initialDarkTheme
        )
    }
}
