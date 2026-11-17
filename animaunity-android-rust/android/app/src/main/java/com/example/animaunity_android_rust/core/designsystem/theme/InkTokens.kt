package com.example.animaunity_android_rust.core.designsystem.theme

import androidx.compose.material3.ColorScheme
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.luminance

/** Tinta ikon/teks di atas surface scheme. Light = RetroCocoa, dark = onSurface. */
val ColorScheme.ink: Color
    get() = if (surface.luminance() > 0.5f) RetroCocoa else onSurface

/** Versi lebih gelap untuk heading & aksen garis: RetroDarkBrown di light, onBackground di dark. */
val ColorScheme.inkStrong: Color
    get() = if (surface.luminance() > 0.5f) RetroDarkBrown else onBackground
