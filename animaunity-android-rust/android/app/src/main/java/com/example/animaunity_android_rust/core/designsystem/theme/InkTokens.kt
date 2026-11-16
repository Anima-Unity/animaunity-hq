package com.example.animaunity_android_rust.core.designsystem.theme

import androidx.compose.material3.ColorScheme
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.luminance

/** Tinta ikon/teks di atas surface scheme. Light = InkGreen, dark = onSurface. */
val ColorScheme.ink: Color
    get() = if (surface.luminance() > 0.5f) InkGreen else onSurface

/** Versi lebih gelap: ForestGreen di light, onSurface di dark. */
val ColorScheme.inkStrong: Color
    get() = if (surface.luminance() > 0.5f) ForestGreen else onSurface
