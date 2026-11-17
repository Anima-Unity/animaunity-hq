package com.example.animaunity_android_rust.feature.onboarding

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.runtime.Composable
import androidx.compose.runtime.State
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.StrokeJoin
import androidx.compose.ui.graphics.drawscope.DrawScope
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.drawscope.rotate
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.unit.dp
import coil.compose.SubcomposeAsyncImage
import com.example.animaunity_android_rust.core.designsystem.illustrations.drawIntroHeart
import com.example.animaunity_android_rust.core.designsystem.illustrations.drawIntroPaw
import com.example.animaunity_android_rust.core.designsystem.illustrations.drawIntroSparkle
import com.example.animaunity_android_rust.core.designsystem.theme.RetroDarkBrown
import com.example.animaunity_android_rust.core.designsystem.theme.RetroLavender
import com.example.animaunity_android_rust.core.designsystem.theme.RetroMint
import com.example.animaunity_android_rust.core.designsystem.theme.RetroOrange
import com.example.animaunity_android_rust.core.designsystem.theme.RetroPink
import com.example.animaunity_android_rust.core.designsystem.theme.RetroYellow

/**
 * URL ilustrasi untuk Splash & Onboarding (dimuat lewat Coil).
 */
object OnboardingAssets {
    private const val PLACEHOLDER_BASE = "https://i.supaimg.com/bffacf42-0e07-4b00-af45-123648e402b8"

    const val SPLASH_HERO_URL = "$PLACEHOLDER_BASE/3f585d18-0cd6-43ee-a0ab-e0c9ed5d6f68.png"
    const val SLIDE_1_URL = "$PLACEHOLDER_BASE/5f9159a7-8118-4769-906f-1322324eca47.png"
    const val SLIDE_2_URL = "$PLACEHOLDER_BASE/3f585d18-0cd6-43ee-a0ab-e0c9ed5d6f68.png"
    const val SLIDE_3_URL = "$PLACEHOLDER_BASE/022d76c4-86d2-49d0-9766-081c681e3eb4.png"

    fun slideUrl(index: Int): String = when (index) {
        0 -> SLIDE_1_URL
        1 -> SLIDE_2_URL
        else -> SLIDE_3_URL
    }
}

@Composable
internal fun IntroArt(
    index: Int,
    bob: State<Float>,
    modifier: Modifier = Modifier
) {
    val imageUrl = OnboardingAssets.slideUrl(index)

    Box(
        modifier = modifier.padding(vertical = 4.dp),
        contentAlignment = Alignment.Center
    ) {
        // Lapisan dekorasi retro permanen (tetap muncul walau gambar Coil sukses dimuat)
        RetroOnboardingDecorativeLayer(index = index)

        SubcomposeAsyncImage(
            model = imageUrl,
            contentDescription = "Ilustrasi Onboarding ${index + 1}",
            modifier = Modifier
                .fillMaxSize()
                .padding(horizontal = 10.dp)
                .graphicsLayer {
                    translationY = (bob.value - 0.5f) * 8.dp.toPx()
                },
            contentScale = ContentScale.Fit,
            loading = {
                RetroOnboardingFallbackSubject(index = index)
            },
            error = {
                RetroOnboardingFallbackSubject(index = index)
            }
        )
    }
}

@Composable
private fun RetroOnboardingDecorativeLayer(index: Int) {
    Canvas(modifier = Modifier.fillMaxSize()) {
        val w = size.width
        val h = size.height
        val glowColor = when (index) {
            0 -> RetroYellow.copy(alpha = 0.20f)
            1 -> RetroMint.copy(alpha = 0.18f)
            else -> RetroLavender.copy(alpha = 0.18f)
        }
        drawCircle(
            color = glowColor,
            radius = w * 0.38f,
            center = Offset(w * 0.50f, h * 0.48f)
        )
    }
}

@Composable
private fun RetroOnboardingFallbackSubject(index: Int) {
    val ink = RetroDarkBrown
    val cloudCream = Color(0xFFFFFDF7)

    Canvas(modifier = Modifier.fillMaxSize()) {
        val w = size.width
        val h = size.height
        val stroke = Stroke(width = 1.6.dp.toPx(), cap = StrokeCap.Round, join = StrokeJoin.Round)

        when (index) {
            0 -> {
                val boxLeft = w * 0.24f
                val boxTop = h * 0.52f
                val boxW = w * 0.52f
                val boxH = h * 0.28f
                drawRoundRect(
                    color = Color(0xFFD59B62),
                    topLeft = Offset(boxLeft, boxTop),
                    size = Size(boxW, boxH),
                    cornerRadius = CornerRadius(10.dp.toPx())
                )
                drawRoundRect(
                    color = ink,
                    topLeft = Offset(boxLeft, boxTop),
                    size = Size(boxW, boxH),
                    cornerRadius = CornerRadius(10.dp.toPx()),
                    style = stroke
                )
                drawIntroHeart(w * 0.50f, boxTop + boxH * 0.52f, 24.dp.toPx(), RetroOrange)
            }

            1 -> {
                drawIntroPaw(w * 0.50f, h * 0.54f, 44.dp.toPx(), RetroOrange)
            }

            else -> {
                rotate(degrees = -35f, pivot = Offset(w * 0.56f, h * 0.44f)) {
                    val bodyTopLeft = Offset(w * 0.38f, h * 0.34f)
                    val bodySize = Size(w * 0.36f, h * 0.20f)
                    drawRoundRect(
                        color = cloudCream,
                        topLeft = bodyTopLeft,
                        size = bodySize,
                        cornerRadius = CornerRadius(40.dp.toPx())
                    )
                    drawRoundRect(
                        color = ink,
                        topLeft = bodyTopLeft,
                        size = bodySize,
                        cornerRadius = CornerRadius(40.dp.toPx()),
                        style = stroke
                    )
                    val winCenter = Offset(
                        bodyTopLeft.x + bodySize.width * 0.48f,
                        bodyTopLeft.y + bodySize.height * 0.50f
                    )
                    drawCircle(Color(0xFFFFD7B5), radius = 15.dp.toPx(), center = winCenter)
                    drawCircle(ink, radius = 15.dp.toPx(), center = winCenter, style = stroke)
                    drawIntroPaw(winCenter.x, winCenter.y, 16.dp.toPx(), RetroOrange)
                }
            }
        }
    }
}

private fun DrawScope.drawSaturn(center: Offset, radius: Float, ink: Color) {
    drawCircle(RetroYellow, radius = radius, center = center)
    drawCircle(ink, radius = radius, center = center, style = Stroke(1.5.dp.toPx()))
    rotate(degrees = -22f, pivot = center) {
        drawOval(
            color = RetroOrange,
            topLeft = Offset(center.x - radius * 1.65f, center.y - radius * 0.35f),
            size = Size(radius * 3.3f, radius * 0.7f),
            style = Stroke(width = 3.dp.toPx())
        )
    }
}
