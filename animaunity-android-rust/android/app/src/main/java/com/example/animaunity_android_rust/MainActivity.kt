package com.example.animaunity_android_rust

import android.content.Intent
import android.net.Uri
import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.BackHandler
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.ui.platform.LocalContext
import androidx.core.splashscreen.SplashScreen.Companion.installSplashScreen
import com.example.animaunity_android_rust.app.state.rememberAnimaAppState
import com.example.animaunity_android_rust.core.designsystem.theme.AnimaUnityTheme
import com.example.animaunity_android_rust.ui.navigation.AppRootContent
import com.example.animaunity_android_rust.app.navigation.SystemBarsEffect

class MainActivity : ComponentActivity() {

    private var onDeepLinkReceived: ((token: String?, email: String?) -> Unit)? = null

    override fun onNewIntent(intent: Intent) {
        super.onNewIntent(intent)
        handleDeepLink(intent)
    }

    private fun handleDeepLink(intent: Intent?) {
        val uri: Uri? = intent?.data
        if (uri != null) {
            val token = uri.getQueryParameter("token")
            val email = uri.getQueryParameter("email")
            if (!token.isNullOrEmpty() || !email.isNullOrEmpty()) {
                onDeepLinkReceived?.invoke(token, email)
            }
        }
    }

    override fun onCreate(savedInstanceState: Bundle?) {
        installSplashScreen()
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()

        setContent {
            val systemDarkTheme = isSystemInDarkTheme()
            val context = LocalContext.current
            val appState = rememberAnimaAppState(
                storageDir = context.filesDir.absolutePath,
                initialDarkTheme = systemDarkTheme
            )

            onDeepLinkReceived = { token, email ->
                appState.handleEmailVerificationDeepLink(token = token, email = email)
            }

            LaunchedEffect(Unit) {
                handleDeepLink(intent)
                appState.bootstrapSession()
            }

            BackHandler(enabled = appState.backTarget != null) {
                appState.handleBack()
            }

            SystemBarsEffect(route = appState.route, darkTheme = appState.darkTheme)

            AnimaUnityTheme(darkTheme = appState.darkTheme) {
                AppRootContent(appState = appState)
            }
        }
    }
}
