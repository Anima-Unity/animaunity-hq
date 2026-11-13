package com.example.animaunity_android_rust.ui.theme

import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.runtime.Composable
import com.example.animaunity_android_rust.core.designsystem.theme.AnimaUnityTheme as CoreAnimaUnityTheme

// Compatibility wrapper; single source of truth lives in core.designsystem.theme.Theme.kt
@Composable
fun AnimaUnityTheme(
    darkTheme: Boolean = isSystemInDarkTheme(),
    content: @Composable () -> Unit
) {
    CoreAnimaUnityTheme(
        darkTheme = darkTheme,
        content = content
    )
}
