package com.example.animaunity_android_rust.feature.home.components
import com.example.animaunity_android_rust.core.designsystem.theme.MascotEarInner
import com.example.animaunity_android_rust.core.designsystem.theme.MascotFurSlate
import com.example.animaunity_android_rust.core.designsystem.theme.AnimaFont
import com.example.animaunity_android_rust.core.designsystem.theme.AnimaSpacing
import com.example.animaunity_android_rust.core.designsystem.theme.CaveatFont

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.StrokeJoin
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.text.font.FontStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.animaunity_android_rust.app.shell.components.GlobalHeader
import com.example.animaunity_android_rust.core.designsystem.components.MascotRemoteImage
import com.example.animaunity_android_rust.core.designsystem.illustrations.drawIntroHeart
import com.example.animaunity_android_rust.core.designsystem.illustrations.drawIntroPaw
import com.example.animaunity_android_rust.core.designsystem.theme.AccentPink
import com.example.animaunity_android_rust.core.designsystem.theme.AccentYellow
import com.example.animaunity_android_rust.core.designsystem.theme.AquaTop
import com.example.animaunity_android_rust.core.designsystem.theme.BrandGreen
import com.example.animaunity_android_rust.core.designsystem.theme.InkGreen
import com.example.animaunity_android_rust.core.designsystem.theme.Mint

private const val HOME_MASCOT_URL =
    "https://i.supaimg.com/bffacf42-0e07-4b00-af45-123648e402b8/3ae3aa4f-7df8-4e45-a250-a6d2d9446891.png"

@Composable
fun HomeHero(
    firstName: String,
    onOpenVetCare: () -> Unit,
    modifier: Modifier = Modifier,
    onOpenSettings: (() -> Unit)? = null,
    onOpenProfile: (() -> Unit)? = null,
    userName: String = firstName,
    userAvatarUrl: String? = null
) {
    Box(
        modifier = modifier
            .fillMaxWidth()
            .height(212.dp)
            .background(
                Brush.verticalGradient(
                    colors = listOf(
                        Mint.copy(alpha = 0.65f),
                        AquaTop.copy(alpha = 0.42f),
                        Mint.copy(alpha = 0.78f)
                    )
                )
            )
    ) {
        Canvas(modifier = Modifier.fillMaxSize()) {
            drawCircle(
                color = BrandGreen.copy(alpha = 0.08f),
                radius = size.width * 0.34f,
                center = Offset(size.width * 0.85f, size.height * 0.62f)
            )
            drawIntroPaw(
                cx = size.width * 0.08f,
                cy = size.height * 0.66f,
                s = 26.dp.toPx(),
                color = BrandGreen.copy(alpha = 0.12f)
            )
            drawIntroPaw(
                cx = size.width * 0.56f,
                cy = size.height * 0.44f,
                s = 18.dp.toPx(),
                color = BrandGreen.copy(alpha = 0.14f)
            )
        }

        Column(
            modifier = Modifier
                .fillMaxSize()
                .statusBarsPadding()
                .padding(start = AnimaSpacing.lg, end = AnimaSpacing.lg, top = AnimaSpacing.xs)
        ) {
            GlobalHeader(
                userName = userName,
                userAvatarUrl = userAvatarUrl,
                onNotifications = onOpenVetCare,
                onSettings = onOpenSettings,
                onProfileClick = onOpenProfile
            )

            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .weight(1f)
            ) {
                Column(
                    modifier = Modifier
                        .align(Alignment.TopStart)
                        .padding(top = 10.dp, end = 132.dp),
                    verticalArrangement = Arrangement.spacedBy(6.dp)
                ) {
                    Text(
                        text = "Selamat Datang\ndi AnimaUnity",
                        fontFamily = CaveatFont,
                        fontWeight = FontWeight.Bold,
                        fontSize = 30.sp,
                        lineHeight = 32.sp,
                        color = InkGreen
                    )

                    Text(
                        text = "Adopsi • Rawat • Peduli\nuntuk mereka yang butuh cinta",
                        fontSize = AnimaFont.label,
                        lineHeight = 14.5.sp,
                        fontWeight = FontWeight.Medium,
                        color = InkGreen.copy(alpha = 0.85f)
                    )
                }

                Canvas(
                    modifier = Modifier
                        .align(Alignment.Center)
                        .padding(end = 36.dp, bottom = 14.dp)
                        .size(20.dp)
                ) {
                    val w = size.width
                    val h = size.height
                    val heart = Path().apply {
                        moveTo(w * 0.50f, h * 0.85f)
                        cubicTo(w * 0.10f, h * 0.56f, w * 0.10f, h * 0.20f, w * 0.35f, h * 0.20f)
                        cubicTo(w * 0.44f, h * 0.20f, w * 0.50f, h * 0.28f, w * 0.50f, h * 0.34f)
                        cubicTo(w * 0.50f, h * 0.28f, w * 0.56f, h * 0.20f, w * 0.65f, h * 0.20f)
                        cubicTo(w * 0.90f, h * 0.20f, w * 0.90f, h * 0.56f, w * 0.50f, h * 0.85f)
                        close()
                    }
                    drawPath(
                        path = heart,
                        color = AccentPink,
                        style = Stroke(width = 1.8.dp.toPx(), join = StrokeJoin.Round)
                    )
                }

                MascotRemoteImage(
                    url = HOME_MASCOT_URL,
                    contentDescription = "Maskot kucing AnimaUnity",
                    alignment = Alignment.BottomEnd,
                    contentScale = ContentScale.Fit,
                    modifier = Modifier
                        .align(Alignment.BottomEnd)
                        .padding(end = AnimaSpacing.xxs, bottom = 18.dp)
                        .size(width = 136.dp, height = 114.dp)
                ) {
                    PeekingHeroCatMascotFallback(modifier = Modifier.fillMaxSize())
                }
            }
        }
    }
}

@Composable
private fun PeekingHeroCatMascotFallback(modifier: Modifier = Modifier) {
    Canvas(modifier = modifier) {
        val w = size.width
        val h = size.height
        val furSlate = MascotFurSlate
        val earInner = MascotEarInner
        val stroke = Stroke(width = 1.8.dp.toPx(), cap = StrokeCap.Round, join = StrokeJoin.Round)

        drawLine(
            color = AccentYellow,
            start = Offset(w * 0.56f, h * 0.14f),
            end = Offset(w * 0.54f, h * 0.04f),
            strokeWidth = 2.4.dp.toPx(),
            cap = StrokeCap.Round
        )
        drawLine(
            color = AccentYellow,
            start = Offset(w * 0.63f, h * 0.17f),
            end = Offset(w * 0.69f, h * 0.09f),
            strokeWidth = 2.4.dp.toPx(),
            cap = StrokeCap.Round
        )

        val cx = w * 0.56f
        val cy = h * 0.62f
        val rx = w * 0.30f
        val ry = h * 0.27f

        val leftEar = Path().apply {
            moveTo(cx - rx * 0.85f, cy - ry * 0.35f)
            lineTo(cx - rx * 0.72f, cy - ry * 1.48f)
            lineTo(cx - rx * 0.14f, cy - ry * 0.86f)
            close()
        }
        val rightEar = Path().apply {
            moveTo(cx + rx * 0.85f, cy - ry * 0.35f)
            lineTo(cx + rx * 0.72f, cy - ry * 1.48f)
            lineTo(cx + rx * 0.14f, cy - ry * 0.86f)
            close()
        }
        drawPath(leftEar, furSlate)
        drawPath(rightEar, furSlate)
        drawPath(leftEar, InkGreen, style = stroke)
        drawPath(rightEar, InkGreen, style = stroke)

        val leftEarInner = Path().apply {
            moveTo(cx - rx * 0.72f, cy - ry * 0.52f)
            lineTo(cx - rx * 0.64f, cy - ry * 1.22f)
            lineTo(cx - rx * 0.28f, cy - ry * 0.84f)
            close()
        }
        val rightEarInner = Path().apply {
            moveTo(cx + rx * 0.72f, cy - ry * 0.52f)
            lineTo(cx + rx * 0.64f, cy - ry * 1.22f)
            lineTo(cx + rx * 0.28f, cy - ry * 0.84f)
            close()
        }
        drawPath(leftEarInner, earInner)
        drawPath(rightEarInner, earInner)

        drawOval(
            color = Color.White,
            topLeft = Offset(cx - rx, cy - ry),
            size = Size(rx * 2f, ry * 2f)
        )
        drawArc(
            color = furSlate,
            startAngle = 185f,
            sweepAngle = 170f,
            useCenter = true,
            topLeft = Offset(cx - rx * 0.98f, cy - ry * 0.98f),
            size = Size(rx * 1.96f, ry * 1.32f)
        )
        val blaze = Path().apply {
            moveTo(cx, cy - ry * 0.15f)
            lineTo(cx - rx * 0.24f, cy + ry * 0.22f)
            lineTo(cx + rx * 0.24f, cy + ry * 0.22f)
            close()
        }
        drawPath(blaze, Color.White)

        drawOval(
            color = InkGreen,
            topLeft = Offset(cx - rx, cy - ry),
            size = Size(rx * 2f, ry * 2f),
            style = stroke
        )

        val leftEye = Path().apply {
            moveTo(cx - rx * 0.52f, cy + ry * 0.04f)
            quadraticTo(cx - rx * 0.36f, cy - ry * 0.18f, cx - rx * 0.20f, cy + ry * 0.04f)
        }
        val rightEye = Path().apply {
            moveTo(cx + rx * 0.20f, cy + ry * 0.04f)
            quadraticTo(cx + rx * 0.36f, cy - ry * 0.18f, cx + rx * 0.52f, cy + ry * 0.04f)
        }
        drawPath(leftEye, InkGreen, style = stroke)
        drawPath(rightEye, InkGreen, style = stroke)

        drawOval(
            color = earInner.copy(alpha = 0.55f),
            topLeft = Offset(cx - rx * 0.68f, cy + ry * 0.16f),
            size = Size(rx * 0.28f, ry * 0.16f)
        )
        drawOval(
            color = earInner.copy(alpha = 0.55f),
            topLeft = Offset(cx + rx * 0.40f, cy + ry * 0.16f),
            size = Size(rx * 0.28f, ry * 0.16f)
        )
        drawCircle(color = InkGreen, radius = 2.2.dp.toPx(), center = Offset(cx, cy + ry * 0.18f))
        val mouth = Path().apply {
            moveTo(cx - rx * 0.18f, cy + ry * 0.32f)
            quadraticTo(cx, cy + ry * 0.46f, cx, cy + ry * 0.26f)
            quadraticTo(cx, cy + ry * 0.46f, cx + rx * 0.18f, cy + ry * 0.32f)
        }
        drawPath(mouth, InkGreen, style = stroke)

        listOf(cx - rx * 0.62f, cx + rx * 0.48f).forEach { pawX ->
            drawRoundRect(
                color = Color.White,
                topLeft = Offset(pawX - 11.dp.toPx(), h * 0.80f),
                size = Size(22.dp.toPx(), 16.dp.toPx()),
                cornerRadius = CornerRadius(9.dp.toPx())
            )
            drawRoundRect(
                color = InkGreen,
                topLeft = Offset(pawX - 11.dp.toPx(), h * 0.80f),
                size = Size(22.dp.toPx(), 16.dp.toPx()),
                cornerRadius = CornerRadius(9.dp.toPx()),
                style = stroke
            )
        }

        drawIntroHeart(
            cx = w * 0.90f,
            cy = h * 0.72f,
            s = 12.dp.toPx(),
            color = BrandGreen.copy(alpha = 0.45f)
        )
    }
}
