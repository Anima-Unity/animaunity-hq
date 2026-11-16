package com.example.animaunity_android_rust.core.designsystem.theme

import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable

private val LightColors = lightColorScheme(
    primary = ForestGreen,
    onPrimary = Mint,
    primaryContainer = Mint,
    onPrimaryContainer = ForestGreen,
    secondary = BrandGreen,
    onSecondary = androidx.compose.ui.graphics.Color.White,
    secondaryContainer = MintGreen,
    onSecondaryContainer = HeadingGreen,
    tertiary = InfoBlue,
    background = LightBackground,
    onBackground = HeadingGreen,
    surface = LightSurface,
    onSurface = HeadingGreen,
    surfaceVariant = LightSurfaceVariant,
    onSurfaceVariant = ForestGreen,
    outline = LightOutline,
    error = ErrorRed
)

private val DarkColors = darkColorScheme(
    primary = ColorTokens.DarkPrimary,
    onPrimary = ColorTokens.DarkOnPrimary,
    primaryContainer = ColorTokens.DarkPrimaryContainer,
    onPrimaryContainer = Mint,
    secondary = BrandGreen,
    onSecondary = DarkBackground,
    secondaryContainer = DarkSurfaceVariant,
    onSecondaryContainer = Mint,
    tertiary = InfoBlue,
    background = DarkBackground,
    onBackground = Mint,
    surface = DarkSurface,
    onSurface = Mint,
    surfaceVariant = DarkSurfaceVariant,
    onSurfaceVariant = ColorTokens.DarkOnSurfaceVariant,
    outline = DarkOutline,
    error = ColorTokens.DarkError
)

private object ColorTokens {
    val DarkPrimary = androidx.compose.ui.graphics.Color(0xFFA8E6C1)
    val DarkOnPrimary = androidx.compose.ui.graphics.Color(0xFF003824)
    val DarkPrimaryContainer = androidx.compose.ui.graphics.Color(0xFF075438)
    val DarkOnSurfaceVariant = androidx.compose.ui.graphics.Color(0xFFB8CFC0)
    val DarkError = androidx.compose.ui.graphics.Color(0xFFFFB4AB)
}

@Composable
fun AnimaUnityTheme(
    darkTheme: Boolean = isSystemInDarkTheme(),
    content: @Composable () -> Unit
) {
    MaterialTheme(
        colorScheme = if (darkTheme) DarkColors else LightColors,
        typography = AppTypography,
        shapes = AppShapes,
        content = content
    )
}
