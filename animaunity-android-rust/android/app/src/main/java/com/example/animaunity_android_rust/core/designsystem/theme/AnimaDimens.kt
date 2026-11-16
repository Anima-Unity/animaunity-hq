package com.example.animaunity_android_rust.core.designsystem.theme

import androidx.compose.ui.unit.dp

/** Skala jarak. Pakai ini, jangan nilai dp langsung di layar. */
object AnimaSpacing {
    val xxs = 2.dp
    val xs = 4.dp
    val sm = 8.dp
    val md = 12.dp
    val lg = 16.dp
    val xl = 24.dp
    val xxl = 32.dp
}

/** Ukuran komponen yang dipakai berulang. */
object AnimaSize {
    val iconSm = 16.dp
    val iconMd = 22.dp
    val menuIcon = 44.dp
    val menuRowMin = 56.dp
    val avatarHero = 112.dp
    val avatarRing = 2.dp
    val cameraBadge = 34.dp
    val headerAction = 40.dp
    val logoMark = 32.dp
    val dot = 8.dp
    val badgeCount = 20.dp
    val statDivider = 36.dp
    val mascot = 72.dp
    val giftArt = 56.dp
    val pillHeight = 32.dp
    val inviteButton = 36.dp
    val buttonCompact = 44.dp
    val borderThin = 1.dp
    val blob = 180.dp
}

/** Nilai alpha semantik. */
object AnimaAlpha {
    const val outlineSoft = 0.65f
    const val errorBorder = 0.6f
    const val errorFill = 0.10f
    const val tint = 0.16f
    const val premium = 0.35f
    const val decor = 0.14f
    const val blob = 0.10f
}

/** Titik henti gradien latar. */
object AnimaGradient {
    const val heroFadeEnd = 0.4f
}

/** Posisi dekorasi header (pecahan lebar/tinggi header). */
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
}
