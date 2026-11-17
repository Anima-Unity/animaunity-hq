package com.example.animaunity_android_rust.core.designsystem.components

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.size
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.unit.dp

private val DsNeutral = Color(0xFFF8F6EB)
private val DsDark = Color(0xFF2E1F1B)

@Composable
fun PetPortraitPlaceholder(
    kind: String,
    accent: Color,
    modifier: Modifier = Modifier
) {
    val topTone = accent.copy(alpha = 0.28f)
    val bottomTone = DsNeutral

    Box(
        modifier = modifier.background(
            Brush.verticalGradient(listOf(topTone, bottomTone))
        ),
        contentAlignment = Alignment.Center
    ) {
        // Gelombang retro halus di latar + emblem tapak paw minimalis (bukan ilustrasi wajah hewan)
        Canvas(modifier = Modifier.fillMaxSize()) {
            val w = size.width
            val h = size.height

            val wave = Path().apply {
                moveTo(0f, h * 0.72f)
                quadraticTo(w * 0.35f, h * 0.62f, w * 0.68f, h * 0.74f)
                quadraticTo(w * 0.86f, h * 0.80f, w, h * 0.70f)
                lineTo(w, h)
                lineTo(0f, h)
                close()
            }
            drawPath(wave, accent.copy(alpha = 0.22f))
        }

        Canvas(modifier = Modifier.size(28.dp)) {
            val w = size.width
            val h = size.height
            val padColor = DsDark.copy(alpha = 0.26f)

            // Bantalan utama paw minimalis
            drawOval(
                color = padColor,
                topLeft = Offset(w * 0.28f, h * 0.46f),
                size = androidx.compose.ui.geometry.Size(w * 0.44f, h * 0.34f)
            )
            // 4 jari paw kecil
            drawCircle(padColor, w * 0.085f, Offset(w * 0.24f, h * 0.38f))
            drawCircle(padColor, w * 0.095f, Offset(w * 0.40f, h * 0.26f))
            drawCircle(padColor, w * 0.095f, Offset(w * 0.60f, h * 0.26f))
            drawCircle(padColor, w * 0.085f, Offset(w * 0.76f, h * 0.38f))
        }
    }
}
