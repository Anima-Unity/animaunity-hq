
package com.example.animaunity_android_rust.core.designsystem.theme

import androidx.compose.ui.unit.dp

/**
 * Anima Unity — Retro Vintage Design System
 * Dimensions & Layout Tokens
 *
 * Design direction:
 * - Retro editorial
 * - Vintage print aesthetic
 * - Bold geometric composition
 * - Playful but structured spacing
 */

// ─────────────────────────────────────────────
// 01 · SPACING
// ─────────────────────────────────────────────

/**
 * Consistent spacing scale.
 * Gunakan token ini daripada hardcoded dp.
 */
object AnimaSpacing {
    val none = 0.dp
    val xxs = 2.dp
    val xs = 4.dp
    val sm = 8.dp
    val md = 12.dp
    val lg = 16.dp
    val xl = 24.dp
    val xxl = 32.dp

    // Editorial spacing
    val section = 40.dp
    val sectionLarge = 48.dp
    val page = 20.dp
    val pageLarge = 28.dp

    // Component spacing
    val inline = 6.dp
    val card = 16.dp
    val cardLarge = 24.dp
    val listItem = 14.dp
}

// ─────────────────────────────────────────────
// 02 · COMPONENT SIZES
// ─────────────────────────────────────────────

/**
 * Standard component dimensions.
 */
object AnimaSize {

    // Icons
    val iconXs = 12.dp
    val iconSm = 16.dp
    val iconMd = 22.dp
    val iconLg = 28.dp
    val iconXl = 32.dp

    // Header
    val headerAction = 44.dp
    val logoMark = 36.dp
    val menuIcon = 44.dp

    // Navigation
    val menuRowMin = 56.dp
    val bottomNavHeight = 72.dp

    // Avatars
    val avatarSm = 32.dp
    val avatarMd = 44.dp
    val avatarLg = 64.dp
    val avatarHero = 112.dp
    val avatarRing = 3.dp
    val cameraBadge = 34.dp

    // Mascot & Illustration
    val mascot = 80.dp
    val mascotHero = 144.dp
    val giftArt = 64.dp
    val blob = 180.dp

    // Buttons
    val buttonCompact = 44.dp
    val buttonDefault = 52.dp
    val buttonLarge = 58.dp
    val inviteButton = 40.dp

    // Badges & Indicators
    val dot = 8.dp
    val badgeCount = 22.dp
    val pillHeight = 34.dp
    val statDivider = 36.dp

    // Decorative
    val sticker = 48.dp
    val decorativeStar = 24.dp

    // Borders
    val borderThin = 1.dp
    val borderDefault = 1.5.dp
    val borderBold = 2.dp
    val borderHeavy = 3.dp
}

// ─────────────────────────────────────────────
// 03 · CORNER RADIUS
// ─────────────────────────────────────────────

/**
 * Retro design menggunakan kombinasi:
 * - Slightly rounded cards
 * - Squared editorial containers
 * - Pill-shaped labels
 */
object AnimaRadius {
    val none = 0.dp
    val xs = 4.dp
    val sm = 8.dp
    val md = 12.dp
    val lg = 16.dp
    val xl = 20.dp
    val xxl = 24.dp
    val full = 100.dp

    // Special component shapes
    val card = 16.dp
    val cardFeatured = 20.dp
    val button = 12.dp
    val input = 10.dp
    val sticker = 8.dp
}

// ─────────────────────────────────────────────
// 04 · BORDER & STROKE
// ─────────────────────────────────────────────

object AnimaStroke {
    val hairline = 0.5.dp
    val thin = 1.dp
    val regular = 1.5.dp
    val bold = 2.dp
    val heavy = 3.dp
    val poster = 4.dp
}

// ─────────────────────────────────────────────
// 05 · SHADOW & ELEVATION
// ─────────────────────────────────────────────

/**
 * Offset shadows imitate vintage print,
 * stickers and retro editorial cards.
 */
object AnimaShadow {
    val none = 0.dp
    val subtle = 2.dp
    val small = 3.dp
    val medium = 5.dp
    val large = 8.dp
    val poster = 10.dp

    // Offset direction
    val offsetX = 3.dp
    val offsetY = 4.dp
    val offsetLarge = 6.dp
}

// ─────────────────────────────────────────────
// 06 · ALPHA
// ─────────────────────────────────────────────

object AnimaAlpha {
    const val disabled = 0.38f
    const val outlineSoft = 0.65f
    const val errorBorder = 0.6f
    const val errorFill = 0.10f
    const val tint = 0.16f
    const val premium = 0.35f
    const val decor = 0.14f
    const val blob = 0.10f

    // Vintage texture & overlays
    const val grain = 0.035f
    const val paperOverlay = 0.12f
    const val illustration = 0.85f
    const val muted = 0.65f
}

// ─────────────────────────────────────────────
// 07 · GRADIENT
// ─────────────────────────────────────────────

object AnimaGradient {
    const val heroFadeEnd = 0.4f

    // Retro gradient transitions
    const val softStart = 0.0f
    const val softEnd = 1.0f
    const val accentStart = 0.15f
    const val accentEnd = 0.85f
}

// ─────────────────────────────────────────────
// 08 · DECORATIVE ELEMENTS
// ─────────────────────────────────────────────

/**
 * Relative positions for retro decorative elements.
 *
 * Triple(x, y, size)
 * x/y = normalized position (0f..1f)
 */
object AnimaDecor {

    val paws = listOf(
        Triple(0.46f, 0.18f, 20.dp),
        Triple(0.76f, 0.10f, 26.dp),
        Triple(0.05f, 0.62f, 20.dp),
        Triple(0.90f, 0.56f, 20.dp)
    )

    const val heartX = 0.90f
    const val heartY = 0.32f
    val heartSize = 34.dp

    // Retro decorative positions
    val stars = listOf(
        Triple(0.12f, 0.18f, 20.dp),
        Triple(0.84f, 0.16f, 28.dp),
        Triple(0.90f, 0.78f, 18.dp)
    )

    val sparkles = listOf(
        Triple(0.72f, 0.32f, 16.dp),
        Triple(0.16f, 0.76f, 22.dp)
    )

    // Decorative stickers
    val stickerSize = 48.dp
    val stampSize = 64.dp
    val decorativeCircle = 96.dp
}

// ─────────────────────────────────────────────
// 09 · LAYOUT
// ─────────────────────────────────────────────

object AnimaLayout {
    val screenHorizontalPadding = 20.dp
    val screenVerticalPadding = 16.dp

    val sectionSpacing = 32.dp
    val cardSpacing = 16.dp

    val contentMaxWidth = 560.dp
    val dialogMaxWidth = 400.dp

    val authContentWidth = 420.dp
    val onboardingIllustrationHeight = 280.dp
}

// ─────────────────────────────────────────────
// 10 · MOTION
// ─────────────────────────────────────────────

object AnimaMotion {
    const val buttonHover = 200
    const val buttonClick = 150
    const val cardHover = 250
    const val fade = 200
    const val slide = 300
    const val bounce = 400
    const val spring = 600
    const val successCheck = 600
    const val toast = 3000
    const val fast = 150
    const val normal = 250
    const val emphasized = 400
    const val expressive = 600
}
