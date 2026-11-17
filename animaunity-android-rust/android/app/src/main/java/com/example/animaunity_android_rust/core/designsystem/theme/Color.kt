
package com.example.animaunity_android_rust.core.designsystem.theme

import androidx.compose.ui.graphics.Color

// ============================================================
// ANIMA UNITY — RETRO DESIGN SYSTEM v2.0
// Style: Vintage Modern / Retro Playful / Warm Organic
// ============================================================


// ------------------------------------------------------------
// 01. BRAND CORE
// ------------------------------------------------------------

// Primary Brand
val RetroOrange = Color(0xFFE85A32)
val RetroOrangeDeep = Color(0xFFC94325)
val RetroOrangeLight = Color(0xFFFF805B)

// Secondary Brand
val RetroMint = Color(0xFF78C8B2)
val RetroMintDeep = Color(0xFF429B82)
val RetroMintLight = Color(0xFFDDF2E9)

// Brand Accent
val RetroLavender = Color(0xFFB58BCB)
val RetroYellow = Color(0xFFF6C45D)
val RetroPink = Color(0xFFF29AA6)

// Brand Ink
val RetroCocoa = Color(0xFF422C22)
val RetroDarkBrown = Color(0xFF302019)
val RetroMutedBrown = Color(0xFF8D796B)


// ------------------------------------------------------------
// 02. LIGHT SURFACES
// ------------------------------------------------------------

val LightBackground = Color(0xFFFFF8EB)
val LightSurface = Color(0xFFFFFDF7)
val LightSurfaceElevated = Color(0xFFFFFFFF)

val LightSurfaceVariant = Color(0xFFF3E7D4)
val LightOutline = Color(0xFFE7D5B9)
val LightOutlineSubtle = Color(0xFFF0E4D2)


// ------------------------------------------------------------
// 03. DARK SURFACES
// ------------------------------------------------------------

val DarkBackground = Color(0xFF211B18)
val DarkSurface = Color(0xFF302722)
val DarkSurfaceElevated = Color(0xFF3A2F29)

val DarkSurfaceVariant = Color(0xFF44372F)
val DarkOutline = Color(0xFF574337)
val DarkOutlineSubtle = Color(0xFF40332C)


// ------------------------------------------------------------
// 04. TEXT COLORS
// ------------------------------------------------------------

val LightHeading = Color(0xFF422C22)
val LightTextPrimary = Color(0xFF513A2D)
val LightTextSecondary = Color(0xFF8D796B)
val LightTextDisabled = Color(0xFFB8A99B)

val DarkHeading = Color(0xFFFFF2DE)
val DarkTextPrimary = Color(0xFFF0DFCC)
val DarkTextSecondary = Color(0xFFC5B3A2)
val DarkTextDisabled = Color(0xFF88786C)


// ------------------------------------------------------------
// 05. SEMANTIC COLORS
// ------------------------------------------------------------

// Success
val SuccessGreen = Color(0xFF4CAF7D)
val SuccessContainer = Color(0xFFDDF2E5)

// Warning
val WarningAmber = Color(0xFFF6A623)
val WarningContainer = Color(0xFFFFEBC4)

// Error
val ErrorRed = Color(0xFFE63946)
val ErrorContainer = Color(0xFFFFE0DF)

// Info
val InfoBlue = Color(0xFF5BC0EB)
val InfoContainer = Color(0xFFDDF3FC)


// ------------------------------------------------------------
// 06. PLAYFUL ACCENTS
// ------------------------------------------------------------

// Authentication / Onboarding / Illustrations
val AccentOrange = Color(0xFFE85A32)
val AccentPink = Color(0xFFF29AA6)
val AccentYellow = Color(0xFFF6C45D)
val AccentLavender = Color(0xFFB58BCB)
val AccentMint = Color(0xFF78C8B2)

// Ink
val InkPrimary = Color(0xFF422C22)
val InkSecondary = Color(0xFF8D796B)


// ------------------------------------------------------------
// 07. SCREEN BACKGROUND GRADIENTS
// ------------------------------------------------------------

// Sunny
val SunnyTop = Color(0xFFFFD978)
val SunnyBottom = Color(0xFFF6C45D)

// Bubblegum
val BubblegumTop = Color(0xFFFFB7C5)
val BubblegumBottom = Color(0xFFF29AA6)

// Aqua / Mint
val AquaTop = Color(0xFFA5DFD0)
val AquaBottom = Color(0xFF78C8B2)

// Vintage Cream
val CreamTop = Color(0xFFFFFDF7)
val CreamBottom = Color(0xFFFFF0D9)

// Orange
val OrangeTop = Color(0xFFFF805B)
val OrangeBottom = Color(0xFFE85A32)

// Lavender
val LavenderTop = Color(0xFFD5B9E3)
val LavenderBottom = Color(0xFFB58BCB)


// ------------------------------------------------------------
// 08. MASCOT PALETTE
// Preserve original mascot illustration identity
// ------------------------------------------------------------

val MascotFurSlate = Color(0xFF60747D)
val MascotEarInner = Color(0xFFF49CA8)
val MascotTabbyTan = Color(0xFFC5B49E)
val MascotTabbyDark = Color(0xFF6B5D4D)


// ------------------------------------------------------------
// 09. RETRO DECORATIVE COLORS
// ------------------------------------------------------------

val RetroPaper = Color(0xFFFFFDF7)
val RetroBorder = Color(0xFF422C22)
val RetroShadow = Color(0xFF422C22)

val RetroTerracotta = Color(0xFFCD7254)
val RetroOlive = Color(0xFF9A9B61)
val RetroPeach = Color(0xFFFFD7B5)


// ------------------------------------------------------------
// 10. LEGACY COMPATIBILITY
// Keep old names to avoid breaking existing components.
// These aliases now point to the retro palette.
// ------------------------------------------------------------

// Brand Core
val BrandGreen = RetroOrange
val ForestGreen = RetroCocoa
val HeadingGreen = RetroCocoa
val Mint = RetroMintLight

// Futuristic Biolume & Pulse Accents
val EmeraldGlow = RetroMint
val EmeraldDeep = RetroMintDeep
val TealPulse = RetroMintDeep

// Playful Accents
val InkGreen = RetroCocoa

// Brand Foundations v1.0 compatibility
val MintGreen = RetroMint
val SkyBlue = InfoBlue
val Peach = RetroPeach
val Charcoal = RetroCocoa
val SlateGray = RetroMutedBrown
val LightGray = LightSurfaceVariant
