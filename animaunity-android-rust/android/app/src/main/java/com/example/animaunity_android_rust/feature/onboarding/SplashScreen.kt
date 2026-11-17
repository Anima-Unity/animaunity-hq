package com.example.animaunity_android_rust.feature.onboarding

import androidx.compose.animation.core.LinearEasing
import androidx.compose.animation.core.RepeatMode
import androidx.compose.animation.core.animateFloat
import androidx.compose.animation.core.infiniteRepeatable
import androidx.compose.animation.core.rememberInfiniteTransition
import androidx.compose.animation.core.tween
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.foundation.layout.width
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.drawscope.DrawScope
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.drawscope.rotate
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.text.SpanStyle
import androidx.compose.ui.text.buildAnnotatedString
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.withStyle
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import coil.compose.SubcomposeAsyncImage
import com.example.animaunity_android_rust.core.designsystem.illustrations.GroovyBackdropStyle
import com.example.animaunity_android_rust.core.designsystem.illustrations.RetroGroovyCompactBackground
import com.example.animaunity_android_rust.core.designsystem.illustrations.drawIntroHeart
import com.example.animaunity_android_rust.core.designsystem.illustrations.drawIntroSparkle
import com.example.animaunity_android_rust.core.designsystem.theme.CreamBottom
import com.example.animaunity_android_rust.core.designsystem.theme.CreamTop
import com.example.animaunity_android_rust.core.designsystem.theme.RetroCocoa
import com.example.animaunity_android_rust.core.designsystem.theme.RetroDarkBrown
import com.example.animaunity_android_rust.core.designsystem.theme.RetroLavender
import com.example.animaunity_android_rust.core.designsystem.theme.RetroMint
import com.example.animaunity_android_rust.core.designsystem.theme.RetroOrange
import com.example.animaunity_android_rust.core.designsystem.theme.RetroPink
import com.example.animaunity_android_rust.core.designsystem.theme.RetroYellow
import kotlin.math.cos
import kotlin.math.sin

@Composable
fun SplashScreen(
    heroImageUrl: String = OnboardingAssets.SPLASH_HERO_URL
) {
    val scheme = MaterialTheme.colorScheme
    val isDark = scheme.background.red < 0.25f
    val bgTop = if (isDark) scheme.background else CreamTop
    val bgBottom = if (isDark) scheme.surface else CreamBottom
    val inkColor = if (isDark) scheme.onBackground else RetroDarkBrown

    val infiniteTransition = rememberInfiniteTransition(label = "splash_loader")
    val spinnerAngle by infiniteTransition.animateFloat(
        initialValue = 0f,
        targetValue = 360f,
        animationSpec = infiniteRepeatable(
            animation = tween(durationMillis = 1200, easing = LinearEasing),
            repeatMode = RepeatMode.Restart
        ),
        label = "spinner_rotation"
    )

    RetroGroovyCompactBackground(
        style = GroovyBackdropStyle.CompactFull
    ) {
        // Dekorasi latar retro: bintang empat sudut & garis awan tipis
        Canvas(modifier = Modifier.fillMaxSize()) {
            val w = size.width
            val h = size.height
            drawIntroSparkle(w * 0.14f, h * 0.14f, 18.dp.toPx(), RetroYellow)
            drawIntroSparkle(w * 0.28f, h * 0.12f, 24.dp.toPx(), RetroYellow)
            drawIntroSparkle(w * 0.14f, h * 0.44f, 22.dp.toPx(), RetroYellow)
            drawIntroSparkle(w * 0.87f, h * 0.45f, 18.dp.toPx(), RetroYellow)

            val cloudStroke = Stroke(width = 1.4.dp.toPx(), cap = StrokeCap.Round)
            val outlineColor = inkColor.copy(alpha = 0.28f)
            // Awan kanan atas
            drawCloudOutline(
                center = Offset(w * 0.92f, h * 0.18f),
                scale = 1.1f,
                strokeColor = outlineColor,
                stroke = cloudStroke
            )
            // Awan kiri atas
            drawCloudOutline(
                center = Offset(w * 0.06f, h * 0.25f),
                scale = 0.85f,
                strokeColor = outlineColor,
                stroke = cloudStroke
            )
        }

        Column(
            modifier = Modifier
                .fillMaxSize()
                .statusBarsPadding()
                .navigationBarsPadding(),
            horizontalAlignment = Alignment.CenterHorizontally
        ) {
            Spacer(modifier = Modifier.weight(0.24f))

            // Logo Lockup "A" + "Anima Unity"
            Row(
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(14.dp)
            ) {
                androidx.compose.material3.Icon(
                    painter = androidx.compose.ui.res.painterResource(com.example.animaunity_android_rust.R.drawable.ic_logo_mark),
                    contentDescription = "Anima Unity Logo",
                    tint = inkColor,
                    modifier = Modifier.size(width = 82.dp, height = 84.dp)
                )
                Column {
                    Text(
                        text = "Anima",
                        fontSize = 34.sp,
                        lineHeight = 35.sp,
                        fontWeight = FontWeight.ExtraBold,
                        letterSpacing = (-0.8).sp,
                        color = inkColor
                    )
                    Text(
                        text = "Unity",
                        fontSize = 34.sp,
                        lineHeight = 35.sp,
                        fontWeight = FontWeight.ExtraBold,
                        letterSpacing = (-0.8).sp,
                        color = inkColor
                    )
                }
            }

            Spacer(modifier = Modifier.height(18.dp))

            // Tagline "Together for a kinder tomorrow ❤️"
            Row(
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.Center
            ) {
                Text(
                    text = buildAnnotatedString {
                        withStyle(SpanStyle(color = inkColor, fontWeight = FontWeight.SemiBold)) {
                            append("Together for\na kinder tomorrow ")
                        }
                    },
                    fontSize = 15.sp,
                    lineHeight = 20.sp,
                    textAlign = TextAlign.Center
                )
            }
            Canvas(
                modifier = Modifier
                    .padding(top = 4.dp)
                    .size(16.dp)
            ) {
                drawIntroHeart(size.width / 2f, size.height / 2f, size.minDimension, RetroOrange)
            }

            Spacer(modifier = Modifier.weight(0.12f))

            // Ilustrasi bawah: dekorasi pelangi & bunga daisy permanen di belakang gambar Coil
            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .weight(0.64f),
                contentAlignment = Alignment.BottomCenter
            ) {
                SplashRetroDecorativeBackdrop(inkColor = inkColor)

                SubcomposeAsyncImage(
                    model = heroImageUrl,
                    contentDescription = "Anima Unity Mascots",
                    modifier = Modifier
                        .fillMaxSize()
                        .padding(horizontal = 12.dp),
                    contentScale = ContentScale.Fit,
                    alignment = Alignment.BottomCenter
                )

                // Loader titik-titik melingkar di bagian bawah (sesuai referensi)
                Box(
                    modifier = Modifier
                        .align(Alignment.BottomCenter)
                        .padding(bottom = 26.dp)
                        .size(34.dp),
                    contentAlignment = Alignment.Center
                ) {
                    Canvas(modifier = Modifier.fillMaxSize()) {
                        rotate(degrees = spinnerAngle) {
                            val dotCount = 10
                            val ringRadius = size.minDimension * 0.36f
                            repeat(dotCount) { i ->
                                val angle = Math.toRadians((i * (360.0 / dotCount)))
                                val alpha = (0.2f + 0.8f * (i.toFloat() / dotCount)).coerceIn(0.2f, 1f)
                                val pos = Offset(
                                    x = center.x + cos(angle).toFloat() * ringRadius,
                                    y = center.y + sin(angle).toFloat() * ringRadius
                                )
                                drawCircle(
                                    color = inkColor.copy(alpha = alpha),
                                    radius = 2.1.dp.toPx(),
                                    center = pos
                                )
                            }
                        }
                    }
                }
            }
        }
    }
}

@Composable
internal fun RetroAnimaLogoMark(
    inkColor: Color = RetroDarkBrown,
    modifier: Modifier = Modifier
) {
    Canvas(modifier = modifier) {
        val w = size.width
        val h = size.height

        // Siluet huruf A tebal membulat
        val outerA = Path().apply {
            moveTo(w * 0.36f, h * 0.14f)
            quadraticBezierTo(w * 0.50f, h * 0.04f, w * 0.64f, h * 0.14f)
            lineTo(w * 0.92f, h * 0.72f)
            quadraticBezierTo(w * 0.96f, h * 0.83f, w * 0.84f, h * 0.84f)
            lineTo(w * 0.16f, h * 0.84f)
            quadraticBezierTo(w * 0.04f, h * 0.83f, w * 0.08f, h * 0.72f)
            close()
        }
        drawPath(outerA, inkColor)

        // Siluet negatif kepala anjing menghadap kanan di dalam huruf A
        val bgCutout = Color(0xFFFFF8EB)
        val petSilhouette = Path().apply {
            moveTo(w * 0.33f, h * 0.84f)
            lineTo(w * 0.37f, h * 0.58f)
            // Telinga
            lineTo(w * 0.34f, h * 0.42f)
            lineTo(w * 0.43f, h * 0.47f)
            // Dahi & moncong
            quadraticBezierTo(w * 0.52f, h * 0.46f, w * 0.56f, h * 0.51f)
            lineTo(w * 0.65f, h * 0.53f)
            quadraticBezierTo(w * 0.67f, h * 0.58f, w * 0.60f, h * 0.61f)
            lineTo(w * 0.54f, h * 0.64f)
            quadraticBezierTo(w * 0.55f, h * 0.74f, w * 0.52f, h * 0.84f)
            close()
        }
        drawPath(petSilhouette, bgCutout)

        // Aksesoris daun ganda di kaki kanan huruf A
        val leafMain = Path().apply {
            moveTo(w * 0.56f, h * 0.88f)
            quadraticBezierTo(w * 0.68f, h * 0.70f, w * 0.95f, h * 0.76f)
            quadraticBezierTo(w * 0.86f, h * 0.94f, w * 0.56f, h * 0.88f)
            close()
        }
        drawPath(leafMain, bgCutout)
        val leafInner = Path().apply {
            moveTo(w * 0.59f, h * 0.86f)
            quadraticBezierTo(w * 0.69f, h * 0.74f, w * 0.91f, h * 0.78f)
            quadraticBezierTo(w * 0.83f, h * 0.91f, w * 0.59f, h * 0.86f)
            close()
        }
        drawPath(leafInner, inkColor)
    }
}

@Composable
private fun SplashRetroDecorativeBackdrop(inkColor: Color) {
    Canvas(modifier = Modifier.fillMaxSize()) {
        val w = size.width
        val h = size.height
        val arcCenter = Offset(w * 0.5f, h * 0.88f)
        val rainbowBands = listOf(
            RetroOrange,
            RetroYellow,
            RetroMint,
            RetroLavender
        )
        rainbowBands.forEachIndexed { idx, color ->
            val r = w * (0.58f - idx * 0.065f)
            drawArc(
                color = color,
                startAngle = 180f,
                sweepAngle = 180f,
                useCenter = false,
                topLeft = Offset(arcCenter.x - r, arcCenter.y - r),
                size = Size(r * 2f, r * 2f),
                style = Stroke(width = 16.dp.toPx(), cap = StrokeCap.Butt)
            )
            drawArc(
                color = inkColor.copy(alpha = 0.65f),
                startAngle = 180f,
                sweepAngle = 180f,
                useCenter = false,
                topLeft = Offset(arcCenter.x - r - 8.dp.toPx(), arcCenter.y - r - 8.dp.toPx()),
                size = Size((r + 8.dp.toPx()) * 2f, (r + 8.dp.toPx()) * 2f),
                style = Stroke(width = 1.4.dp.toPx())
            )
        }

        // Awan lembut di dasar pelangi
        val cloudColor = Color(0xFFFFFDF7)
        val puffs = listOf(
            Offset(w * 0.14f, h * 0.88f) to w * 0.18f,
            Offset(w * 0.34f, h * 0.84f) to w * 0.22f,
            Offset(w * 0.56f, h * 0.83f) to w * 0.24f,
            Offset(w * 0.78f, h * 0.86f) to w * 0.20f,
            Offset(w * 0.94f, h * 0.90f) to w * 0.16f
        )
        puffs.forEach { (center, radius) ->
            drawCircle(cloudColor, radius = radius, center = center)
        }
        drawRect(
            color = cloudColor,
            topLeft = Offset(0f, h * 0.84f),
            size = Size(w, h * 0.16f)
        )

        // Bunga daisy dekoratif
        drawRetroDaisy(Offset(w * 0.13f, h * 0.78f), 14.dp.toPx(), RetroPink, RetroYellow, inkColor)
        drawRetroDaisy(Offset(w * 0.86f, h * 0.76f), 13.dp.toPx(), RetroMint, RetroYellow, inkColor)
    }
}

private fun DrawScope.drawCloudOutline(
    center: Offset,
    scale: Float,
    strokeColor: Color,
    stroke: Stroke
) {
    val p = Path().apply {
        moveTo(center.x - 36.dp.toPx() * scale, center.y + 10.dp.toPx() * scale)
        cubicTo(
            center.x - 42.dp.toPx() * scale, center.y - 10.dp.toPx() * scale,
            center.x - 16.dp.toPx() * scale, center.y - 24.dp.toPx() * scale,
            center.x, center.y - 10.dp.toPx() * scale
        )
        cubicTo(
            center.x + 14.dp.toPx() * scale, center.y - 22.dp.toPx() * scale,
            center.x + 38.dp.toPx() * scale, center.y - 8.dp.toPx() * scale,
            center.x + 34.dp.toPx() * scale, center.y + 10.dp.toPx() * scale
        )
    }
    drawPath(p, strokeColor, style = stroke)
}

internal fun DrawScope.drawRetroDaisy(
    center: Offset,
    radius: Float,
    petalColor: Color,
    coreColor: Color,
    inkColor: Color = RetroCocoa
) {
    val petals = 6
    repeat(petals) { i ->
        val angle = Math.toRadians(i * (360.0 / petals))
        val pos = Offset(
            x = center.x + cos(angle).toFloat() * (radius * 0.65f),
            y = center.y + sin(angle).toFloat() * (radius * 0.65f)
        )
        drawCircle(petalColor, radius = radius * 0.45f, center = pos)
        drawCircle(inkColor, radius = radius * 0.45f, center = pos, style = Stroke(1.2.dp.toPx()))
    }
    drawCircle(coreColor, radius = radius * 0.36f, center = center)
    drawCircle(inkColor, radius = radius * 0.36f, center = center, style = Stroke(1.2.dp.toPx()))
}
