package com.example.animaunity_android_rust

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.animation.Crossfade
import androidx.compose.animation.core.tween
import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.core.splashscreen.SplashScreen.Companion.installSplashScreen
import com.example.animaunity_android_rust.ui.screens.DesignSystemShowcase
import com.example.animaunity_android_rust.ui.screens.SplashScreen
import com.example.animaunity_android_rust.ui.theme.AnimaUnityTheme

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        installSplashScreen()
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()

        setContent {
            val systemDarkTheme = isSystemInDarkTheme()

            var darkTheme by rememberSaveable {
                mutableStateOf(systemDarkTheme)
            }

            var showIntro by rememberSaveable {
                mutableStateOf(true)
            }

            AnimaUnityTheme(darkTheme = darkTheme) {
                Crossfade(
                    targetState = showIntro,
                    animationSpec = tween(durationMillis = 400),
                    label = "introCrossfade"
                ) { introVisible ->
                    if (introVisible) {
                        // "Lewati" dan "Buat Akun" sementara masuk ke showcase, nanti diarahkan ke login/daftar.
                        SplashScreen(onFinished = { showIntro = false })
                    } else {
                        DesignSystemShowcase(
                            darkTheme = darkTheme,
                            onDarkThemeChange = { darkTheme = it }
                        )
                    }
                }
            }
        }
    }
}
