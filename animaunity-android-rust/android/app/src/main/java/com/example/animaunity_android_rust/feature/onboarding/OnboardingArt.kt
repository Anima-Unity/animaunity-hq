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
import com.example.animaunity_android_rust.core.designsystem.theme.RetroCocoa
import com.example.animaunity_android_rust.core.designsystem.theme.RetroDarkBrown
import com.example.animaunity_android_rust.core.designsystem.theme.RetroLavender
import com.example.animaunity_android_rust.core.designsystem.theme.RetroMint
import com.example.animaunity_android_rust.core.designsystem.theme.RetroOrange
import com.example.animaunity_android_rust.core.designsystem.theme.RetroPink
import com.example.animaunity_android_rust.core.designsystem.theme.RetroYellow

/**
 * Placeholder URL ilustrasi untuk Splash & Onboarding (dimuat lewat Coil).
 * Ganti nilai URL di sini sewaktu-waktu tanpa mengubah struktur layar.
 */
object OnboardingAssets {
    private const val PLACEHOLDER_BASE = "https://i.supaimg.com/bffacf42-0e07-4b00-af45-123648e402b8"

    const val SPLASH_HERO_URL = "$PLACEHOLDER_BASE/splash-retro-pets.png"
    const val SLIDE_1_URL = "$PLACEHOLDER_BASE/onboarding-slide-1-box-cat.png"
    const val SLIDE_2_URL = "$PLACEHOLDER_BASE/onboarding-slide-2-adopt-hero.png"
    const val SLIDE_3_URL = "$PLACEHOLDER_BASE/onboarding-slide-3-rocket-cat.png"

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
        SubcomposeAsyncImage(
            model = imageUrl,
            contentDescription = "Ilustrasi Onboarding ${index + 1}",
            modifier = Modifier
                .fillMaxSize()
                .graphicsLayer {
                    translationY = (bob.value - 0.5f) * 8.dp.toPx()
                },
            contentScale = ContentScale.Fit,
            loading = {
                RetroOnboardingFallbackArt(index = index)
            },
            error = {
                RetroOnboardingFallbackArt(index = index)
            }
        )
    }
}

@Composable
private fun RetroOnboardingFallbackArt(index: Int) {
    val ink = RetroDarkBrown
    val cloudCream = Color(0xFFFFFDF7)

    Canvas(modifier = Modifier.fillMaxSize()) {
        val w = size.width
        val h = size.height
        val stroke = Stroke(width = 1.6.dp.toPx(), cap = StrokeCap.Round, join = StrokeJoin.Round)

        // Latar organik hangat
        drawCircle(
            color = RetroYellow.copy(alpha = 0.22f),
            radius = w * 0.40f,
            center = Offset(w * 0.50f, h * 0.48f)
        )

        // Kilau bintang retro
        drawIntroSparkle(w * 0.14f, h * 0.34f, 20.dp.toPx(), RetroYellow)
        drawIntroSparkle(w * 0.86f, h * 0.38f, 16.dp.toPx(), RetroYellow)

        when (index) {
            0 -> {
                // Slide 1: Kardus cokelat bertanda hati + gelembung hati + bunga daisy
                drawRetroDaisy(Offset(w * 0.16f, h * 0.48f), 16.dp.toPx(), RetroOrange, RetroYellow, ink)
                drawRetroDaisy(Offset(w * 0.84f, h * 0.56f), 12.dp.toPx(), RetroPink, RetroYellow, ink)

                // Speech bubble hati di kanan atas
                drawCircle(cloudCream, radius = 24.dp.toPx(), center = Offset(w * 0.78f, h * 0.22f))
                drawCircle(ink, radius = 24.dp.toPx(), center = Offset(w * 0.78f, h * 0.22f), style = stroke)
                drawIntroHeart(w * 0.78f, h * 0.22f, 20.dp.toPx(), RetroOrange)

                // Kardus retro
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
                // Slide 2: Pelangi retro + hati + dua bunga daisy
                val arcCenter = Offset(w * 0.72f, h * 0.62f)
                listOf(RetroOrange, RetroYellow, RetroMint, RetroLavender).forEachIndexed { idx, c ->
                    val r = w * (0.42f - idx * 0.055f)
                    drawArc(
                        color = c,
                        startAngle = 195f,
                        sweepAngle = 135f,
                        useCenter = false,
                        topLeft = Offset(arcCenter.x - r, arcCenter.y - r),
                        size = Size(r * 2f, r * 2f),
                        style = Stroke(width = 11.dp.toPx(), cap = StrokeCap.Round)
                    )
                }
                drawIntroHeart(w * 0.42f, h * 0.16f, 22.dp.toPx(), RetroOrange)
                drawIntroHeart(w * 0.64f, h * 0.30f, 18.dp.toPx(), RetroPink)
                drawRetroDaisy(Offset(w * 0.16f, h * 0.64f), 15.dp.toPx(), RetroOrange, RetroYellow, ink)
                drawRetroDaisy(Offset(w * 0.85f, h * 0.66f), 14.dp.toPx(), RetroMint, RetroYellow, ink)
            }

            else -> {
                // Slide 3: Roket retro berjejak pelangi + planet Saturnus
                drawSaturn(Offset(w * 0.80f, h * 0.18f), 18.dp.toPx(), ink)

                // Jejak pelangi roket
                val trailStart = Offset(w * 0.08f, h * 0.78f)
                val trailEnd = Offset(w * 0.44f, h * 0.54f)
                listOf(RetroOrange, RetroYellow, RetroMint).forEachIndexed { idx, c ->
                    val dy = (idx - 1) * 9.dp.toPx()
                    drawLine(
                        color = c,
                        start = Offset(trailStart.x, trailStart.y + dy),
                        end = Offset(trailEnd.x, trailEnd.y + dy),
                        strokeWidth = 8.dp.toPx(),
                        cap = StrokeCap.Round
                    )
                }

                // Badan roket miring 35 derajat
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
                    // Jendela paw roket
                    val winCenter = Offset(bodyTopLeft.x + bodySize.width * 0.48f, bodyTopLeft.y + bodySize.height * 0.50f)
                    drawCircle(RetroPeachTint, radius = 15.dp.toPx(), center = winCenter)
                    drawCircle(ink, radius = 15.dp.toPx(), center = winCenter, style = stroke)
                    drawIntroPaw(winCenter.x, winCenter.y, 16.dp.toPx(), RetroOrange)
                }

                drawRetroDaisy(Offset(w * 0.22f, h * 0.68f), 13.dp.toPx(), RetroOrange, RetroYellow, ink)
                drawRetroDaisy(Offset(w * 0.78f, h * 0.72f), 13.dp.toPx(), RetroPink, RetroYellow, ink)
            }
        }

        // Bingkai awan krem lembut di bagian bawah ilustrasi
        val bottomClouds = listOf(
            Offset(w * 0.15f, h * 0.86f) to w * 0.17f,
            Offset(w * 0.36f, h * 0.83f) to w * 0.20f,
            Offset(w * 0.60f, h * 0.83f) to w * 0.21f,
            Offset(w * 0.82f, h * 0.86f) to w * 0.17f
        )
        bottomClouds.forEach { (c, r) ->
            drawCircle(cloudCream, radius = r, center = c)
        }
        drawRect(
            color = cloudCream,
            topLeft = Offset(0f, h * 0.84f),
            size = Size(w, h * 0.16f)
        )
    }
}

private val RetroPeachTint = Color(0xFFFFD7B5)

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
