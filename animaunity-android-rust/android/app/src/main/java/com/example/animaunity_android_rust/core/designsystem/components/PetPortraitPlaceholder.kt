package com.example.animaunity_android_rust.core.designsystem.components

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.sp
import com.example.animaunity_android_rust.core.designsystem.theme.CaveatFont
import com.example.animaunity_android_rust.core.designsystem.theme.InkGreen

/** Pengganti ilustrasi potret hewan: blok warna aksen + huruf awal jenis hewan. Tanpa canvas. */
@Composable
fun PetPortraitPlaceholder(kind: String, accent: Color, modifier: Modifier = Modifier) {
    Box(
        modifier = modifier.background(accent.copy(alpha = 0.55f)),
        contentAlignment = Alignment.Center
    ) {
        Text(
            text = kind.trim().firstOrNull()?.uppercase() ?: "?",
            fontFamily = CaveatFont,
            fontWeight = FontWeight.Bold,
            fontSize = 32.sp,
            color = InkGreen
        )
    }
}
