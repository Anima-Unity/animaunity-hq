package com.example.animaunity_android_rust.core.designsystem.theme

import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.Immutable
import androidx.compose.runtime.ReadOnlyComposable
import androidx.compose.runtime.staticCompositionLocalOf
import androidx.compose.ui.graphics.Color

@Immutable
data class AnimaExtendedColors(
    val surfaceElevated: Color,
    val surfaceGlass: Color,
    val borderSubtle: Color,
    val borderGlow: Color,
    val primaryGradientStart: Color,
    val primaryGradientEnd: Color,
    val heroGradientStart: Color,
    val heroGradientMid: Color,
    val heroGradientEnd: Color,
    val accentSoft: Color,
    val successContainer: Color,
    val warningContainer: Color,
    val infoContainer: Color
)

private val LightExtendedColors = AnimaExtendedColors(
    surfaceElevated = LightSurfaceElevated,
    surfaceGlass = Color(0xF2FFFDF7),
    borderSubtle = LightOutlineSubtle,
    borderGlow = RetroCocoa.copy(alpha = 0.28f),
    primaryGradientStart = RetroOrange,
    primaryGradientEnd = RetroOrangeDeep,
    heroGradientStart = CreamTop,
    heroGradientMid = SunnyTop.copy(alpha = 0.38f),
    heroGradientEnd = RetroPeach.copy(alpha = 0.55f),
    accentSoft = LightSurfaceVariant,
    successContainer = SuccessContainer,
    warningContainer = WarningContainer,
    infoContainer = InfoContainer
)

private val DarkExtendedColors = AnimaExtendedColors(
    surfaceElevated = DarkSurfaceElevated,
    surfaceGlass = Color(0xE6302722),
    borderSubtle = DarkOutlineSubtle,
    borderGlow = RetroOrangeLight.copy(alpha = 0.36f),
    primaryGradientStart = RetroOrangeLight,
    primaryGradientEnd = RetroOrange,
    heroGradientStart = DarkSurface,
    heroGradientMid = DarkSurfaceVariant,
    heroGradientEnd = DarkBackground,
    accentSoft = DarkSurfaceVariant,
    successContainer = Color(0xFF1F3B2C),
    warningContainer = Color(0xFF423014),
    infoContainer = Color(0xFF1B3342)
)

val LocalAnimaExtendedColors = staticCompositionLocalOf { LightExtendedColors }

object AnimaTheme {
    val colors: AnimaExtendedColors
        @Composable
        @ReadOnlyComposable
        get() = LocalAnimaExtendedColors.current
}

private val LightColors = lightColorScheme(
    primary = RetroOrange,
    onPrimary = Color.White,
    primaryContainer = RetroPeach,
    onPrimaryContainer = RetroCocoa,
    secondary = RetroMint,
    onSecondary = RetroCocoa,
    secondaryContainer = RetroMintLight,
    onSecondaryContainer = RetroCocoa,
    tertiary = RetroYellow,
    onTertiary = RetroCocoa,
    tertiaryContainer = WarningContainer,
    onTertiaryContainer = RetroCocoa,
    background = LightBackground,
    onBackground = LightHeading,
    surface = LightSurface,
    onSurface = LightTextPrimary,
    surfaceVariant = LightSurfaceVariant,
    onSurfaceVariant = LightTextSecondary,
    outline = LightOutline,
    outlineVariant = LightOutlineSubtle,
    error = ErrorRed,
    onError = Color.White,
    errorContainer = ErrorContainer,
    onErrorContainer = RetroCocoa
)

private val DarkColors = darkColorScheme(
    primary = RetroOrangeLight,
    onPrimary = DarkBackground,
    primaryContainer = Color(0xFF5A291C),
    onPrimaryContainer = DarkHeading,
    secondary = RetroMint,
    onSecondary = DarkBackground,
    secondaryContainer = Color(0xFF23453C),
    onSecondaryContainer = DarkHeading,
    tertiary = RetroYellow,
    onTertiary = DarkBackground,
    tertiaryContainer = Color(0xFF4A3918),
    onTertiaryContainer = DarkHeading,
    background = DarkBackground,
    onBackground = DarkHeading,
    surface = DarkSurface,
    onSurface = DarkTextPrimary,
    surfaceVariant = DarkSurfaceVariant,
    onSurfaceVariant = DarkTextSecondary,
    outline = DarkOutline,
    outlineVariant = DarkOutlineSubtle,
    error = Color(0xFFFF8A80),
    onError = DarkBackground,
    errorContainer = Color(0xFF5C2124),
    onErrorContainer = DarkHeading
)

@Composable
fun AnimaUnityTheme(
    darkTheme: Boolean = isSystemInDarkTheme(),
    content: @Composable () -> Unit
) {
    val extendedColors = if (darkTheme) DarkExtendedColors else LightExtendedColors
    CompositionLocalProvider(LocalAnimaExtendedColors provides extendedColors) {
        MaterialTheme(
            colorScheme = if (darkTheme) DarkColors else LightColors,
            typography = AppTypography,
            shapes = AppShapes,
            content = content
        )
    }
}
