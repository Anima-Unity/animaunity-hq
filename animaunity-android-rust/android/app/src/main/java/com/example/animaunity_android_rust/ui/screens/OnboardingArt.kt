package com.example.animaunity_android_rust.ui.screens

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.aspectRatio
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.offset
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.State
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.StrokeJoin
import androidx.compose.ui.graphics.drawscope.DrawScope
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.animaunity_android_rust.ui.theme.CaveatFont
import com.example.animaunity_android_rust.ui.theme.ForestGreen
import com.example.animaunity_android_rust.ui.theme.InkGreen
import com.example.animaunity_android_rust.ui.theme.AccentPink
import com.example.animaunity_android_rust.ui.theme.AccentYellow
import com.example.animaunity_android_rust.ui.theme.AccentLavender
import kotlin.math.cos
import kotlin.math.sin


private val MascotMint = Color(0xFFC5E8D2)
private val MascotMintDeep = Color(0xFFB2DFC2)
private val MascotWhite = Color(0xFFFFFFFF)
private val MascotInk = Color(0xFF0B3D2E)

private val BlobPalettes = listOf(
    listOf(Color(0xFFFF8A7A), Color(0xFFF59BB0), Color(0xFFC7B6F2)),
    listOf(Color(0xFFFF9A7A), Color(0xFFC9A8F0), Color(0xFFFFD257)),
    listOf(Color(0xFFFFD257), Color(0xFFFF8A7A), Color(0xFFC7B6F2)),
    listOf(Color(0xFFFFD257), Color(0xFFFF6FA5), Color(0xFFC7B6F2))
)

private val QrPattern = listOf(
    "111010111",
    "101001101",
    "111010111",
    "000101000",
    "101011101",
    "010100110",
    "111010010",
    "101101101",
    "111011010"
)

/**
 * Ilustrasi tiap slide. Kalau ada file res/drawable-nodpi/onboarding_1..4 (png/webp),
 * file itu yang dipakai. Kalau tidak ada, dipakai maskot kucing sederhana yang digambar di Canvas.
 */
@Composable
internal fun IntroArt(index: Int, bob: State<Float>, modifier: Modifier = Modifier) {
    val context = LocalContext.current
    val resId = remember(index) {
        context.resources.getIdentifier("onboarding_${index + 1}", "drawable", context.packageName)
    }

    if (resId != 0) {
        Image(
            painter = painterResource(resId),
            contentDescription = null,
            modifier = modifier,
            contentScale = ContentScale.Fit
        )
    } else {
        FallbackArt(index = index, bob = bob, modifier = modifier)
    }
}

@Composable
private fun FallbackArt(index: Int, bob: State<Float>, modifier: Modifier = Modifier) {
    val blobs = BlobPalettes[index]
    val sparkle = if (index == 1 || index == 2) AccentYellow else Color.White
    val accent = if (index == 3) Color.White else AccentPink

    Box(modifier) {
        Canvas(Modifier.fillMaxSize()) {
            val w = size.width
            val h = size.height

            drawOval(blobs[0], Offset(w * 0.04f, h * 0.20f), Size(w * 0.62f, h * 0.66f))
            drawOval(blobs[1], Offset(w * 0.36f, h * 0.08f), Size(w * 0.56f, h * 0.56f))
            drawOval(blobs[2], Offset(w * 0.20f, h * 0.48f), Size(w * 0.68f, h * 0.46f))

            drawIntroSparkle(w * 0.90f, h * 0.08f, 22.dp.toPx(), sparkle)
            drawIntroSparkle(w * 0.08f, h * 0.80f, 16.dp.toPx(), AccentLavender)
            drawIntroSparkle(w * 0.14f, h * 0.10f, 12.dp.toPx(), InkGreen)
            drawIntroHeart(w * 0.84f, h * 0.55f, 16.dp.toPx(), accent)
            drawIntroPaw(w * 0.88f, h * 0.90f, 22.dp.toPx(), accent.copy(alpha = 0.9f))
            drawIntroPaw(w * 0.10f, h * 0.93f, 18.dp.toPx(), AccentLavender)
        }

        Mascot(
            modifier = Modifier
                .align(Alignment.Center)
                .fillMaxHeight(0.8f)
                .aspectRatio(100f / 110f)
                .graphicsLayer { translationY = (bob.value - 0.5f) * 12.dp.toPx() }
        )

        when (index) {
            0 -> {
                QrCard(
                    side = 58.dp,
                    rotation = 10f,
                    modifier = Modifier.align(Alignment.TopEnd).offset(x = (-4).dp, y = 6.dp)
                )
                QrCard(
                    side = 50.dp,
                    rotation = -10f,
                    modifier = Modifier.align(Alignment.CenterStart).offset(x = 0.dp, y = (-30).dp)
                )
            }
            1 -> {
                QrCard(
                    side = 84.dp,
                    rotation = 7f,
                    modifier = Modifier.align(Alignment.CenterEnd).offset(x = (-2).dp, y = 40.dp)
                )
            }
            2 -> {
                HeartBubble(Modifier.align(Alignment.TopStart).offset(x = 14.dp, y = 4.dp))
                PawBadge(Modifier.align(Alignment.BottomStart).offset(x = 6.dp, y = (-12).dp))
            }
            else -> {
                TagSticker(Modifier.align(Alignment.CenterStart).offset(x = 0.dp, y = 20.dp))
            }
        }
    }
}

@Composable
private fun Mascot(modifier: Modifier = Modifier) {
    Canvas(modifier) {
        val u = size.width / 100f
        fun o(x: Float, y: Float) = Offset(x * u, y * u)
        fun s(w: Float, h: Float) = Size(w * u, h * u)
        fun tri(ax: Float, ay: Float, bx: Float, by: Float, cx: Float, cy: Float) = Path().apply {
            moveTo(ax * u, ay * u)
            lineTo(bx * u, by * u)
            lineTo(cx * u, cy * u)
            close()
        }

        val outline = Stroke(width = 2.2f * u, cap = StrokeCap.Round, join = StrokeJoin.Round)

        // Badan dan kaki
        drawOval(MascotMintDeep, o(20f, 62f), s(60f, 52f))
        drawOval(MascotWhite, o(35f, 84f), s(30f, 26f))
        drawOval(MascotWhite, o(27f, 101f), s(18f, 10f))
        drawOval(MascotWhite, o(55f, 101f), s(18f, 10f))

        // Telinga
        val leftEar = tri(17f, 36f, 22f, 5f, 45f, 21f)
        val rightEar = tri(83f, 36f, 78f, 5f, 55f, 21f)
        drawPath(leftEar, MascotMint)
        drawPath(leftEar, MascotInk, style = outline)
        drawPath(rightEar, MascotMint)
        drawPath(rightEar, MascotInk, style = outline)
        drawPath(tri(23f, 29f, 25.5f, 13f, 37f, 22f), AccentPink)
        drawPath(tri(77f, 29f, 74.5f, 13f, 63f, 22f), AccentPink)

        // Kepala, moncong, pipi
        drawOval(MascotMint, o(13f, 17f), s(74f, 64f))
        drawOval(MascotWhite, o(31f, 50f), s(38f, 24f))
        drawCircle(AccentPink.copy(alpha = 0.55f), 5f * u, o(26f, 60f))
        drawCircle(AccentPink.copy(alpha = 0.55f), 5f * u, o(74f, 60f))

        // Mata
        drawCircle(MascotInk, 7.6f * u, o(36f, 49f))
        drawCircle(MascotInk, 7.6f * u, o(64f, 49f))
        drawCircle(Color(0xFF2E8B6A), 4.4f * u, o(36.5f, 50.5f))
        drawCircle(Color(0xFF2E8B6A), 4.4f * u, o(63.5f, 50.5f))
        drawCircle(Color.White, 2.6f * u, o(38.8f, 46.2f))
        drawCircle(Color.White, 2.6f * u, o(66.8f, 46.2f))
        drawCircle(Color.White.copy(alpha = 0.9f), 1.3f * u, o(33.6f, 52.2f))
        drawCircle(Color.White.copy(alpha = 0.9f), 1.3f * u, o(61.6f, 52.2f))

        // Hidung dan mulut
        drawPath(tri(47f, 57f, 53f, 57f, 50f, 60.5f), AccentPink)
        val mouth = Path().apply {
            moveTo(50f * u, 60.5f * u)
            quadraticBezierTo(47f * u, 66f * u, 42.5f * u, 63f * u)
            moveTo(50f * u, 60.5f * u)
            quadraticBezierTo(53f * u, 66f * u, 57.5f * u, 63f * u)
        }
        drawPath(mouth, MascotInk, style = Stroke(width = 1.6f * u, cap = StrokeCap.Round))

        // Kalung dan tag "A"
        drawRoundRect(MascotInk, o(30f, 77f), s(40f, 6f), CornerRadius(3f * u, 3f * u))
        drawRoundRect(Color(0xFFE8FAF3), o(44f, 81f), s(12f, 13f), CornerRadius(2.5f * u, 2.5f * u))
        drawRoundRect(
            MascotInk, o(44f, 81f), s(12f, 13f), CornerRadius(2.5f * u, 2.5f * u),
            style = Stroke(width = 1.4f * u)
        )
        val letterA = Path().apply {
            moveTo(47.2f * u, 91.5f * u)
            lineTo(50f * u, 84.5f * u)
            lineTo(52.8f * u, 91.5f * u)
        }
        drawPath(
            letterA, MascotInk,
            style = Stroke(width = 1.5f * u, cap = StrokeCap.Round, join = StrokeJoin.Round)
        )
        drawLine(MascotInk, o(48.3f, 89.2f), o(51.7f, 89.2f), strokeWidth = 1.3f * u, cap = StrokeCap.Round)
    }
}

@Composable
private fun QrCard(side: Dp, rotation: Float, modifier: Modifier = Modifier) {
    Box(
        modifier = modifier
            .size(side)
            .graphicsLayer { rotationZ = rotation }
            .clip(RoundedCornerShape(10.dp))
            .background(Color.White)
            .padding(side * 0.1f)
    ) {
        Canvas(Modifier.fillMaxSize()) {
            val cell = size.width / QrPattern.size
            QrPattern.forEachIndexed { r, row ->
                row.forEachIndexed { c, ch ->
                    if (ch == '1') {
                        drawRect(InkGreen, Offset(c * cell, r * cell), Size(cell * 0.92f, cell * 0.92f))
                    }
                }
            }
        }
    }
}

@Composable
private fun HeartBubble(modifier: Modifier = Modifier) {
    Box(
        modifier = modifier
            .size(54.dp)
            .graphicsLayer { rotationZ = -6f }
            .clip(RoundedCornerShape(14.dp))
            .background(Color.White),
        contentAlignment = Alignment.Center
    ) {
        Canvas(Modifier.size(28.dp)) {
            drawIntroHeart(size.width / 2f, size.height / 2f, size.minDimension, AccentPink)
        }
    }
}

@Composable
private fun PawBadge(modifier: Modifier = Modifier) {
    Box(
        modifier = modifier
            .size(54.dp)
            .graphicsLayer { rotationZ = 6f }
            .clip(RoundedCornerShape(14.dp))
            .background(Color.White),
        contentAlignment = Alignment.Center
    ) {
        Canvas(Modifier.size(30.dp)) {
            drawIntroPaw(size.width / 2f, size.height / 2f, size.minDimension, InkGreen)
        }
    }
}

@Composable
private fun TagSticker(modifier: Modifier = Modifier) {
    Box(
        modifier = modifier
            .graphicsLayer { rotationZ = -14f }
            .clip(RoundedCornerShape(12.dp))
            .background(ForestGreen)
            .padding(horizontal = 14.dp, vertical = 8.dp)
    ) {
        Text(
            text = "Together\nfor a kinder\nworld",
            fontFamily = CaveatFont,
            fontWeight = FontWeight.Bold,
            fontSize = 19.sp,
            lineHeight = 19.sp,
            color = Color.White
        )
    }
}

internal fun DrawScope.drawIntroSparkle(cx: Float, cy: Float, s: Float, color: Color) {
    val path = Path()
    for (i in 0 until 8) {
        val angle = Math.PI / 4 * i - Math.PI / 2
        val r = if (i % 2 == 0) s / 2f else s / 2f * 0.3f
        val px = cx + (r * cos(angle)).toFloat()
        val py = cy + (r * sin(angle)).toFloat()
        if (i == 0) path.moveTo(px, py) else path.lineTo(px, py)
    }
    path.close()
    drawPath(path, color)
}

internal fun DrawScope.drawIntroHeart(cx: Float, cy: Float, s: Float, color: Color) {
    val x0 = cx - s / 2f
    val y0 = cy - s / 2f
    fun px(f: Float) = x0 + s * f
    fun py(f: Float) = y0 + s * f

    val path = Path().apply {
        moveTo(px(0.5f), py(0.92f))
        cubicTo(px(0.05f), py(0.58f), px(0.0f), py(0.18f), px(0.27f), py(0.12f))
        cubicTo(px(0.42f), py(0.09f), px(0.5f), py(0.22f), px(0.5f), py(0.30f))
        cubicTo(px(0.5f), py(0.22f), px(0.58f), py(0.09f), px(0.73f), py(0.12f))
        cubicTo(px(1.0f), py(0.18f), px(0.95f), py(0.58f), px(0.5f), py(0.92f))
        close()
    }
    drawPath(path, color)
}

internal fun DrawScope.drawIntroPaw(cx: Float, cy: Float, s: Float, color: Color) {
    val x0 = cx - s / 2f
    val y0 = cy - s / 2f

    drawCircle(color, radius = s * 0.21f, center = Offset(x0 + s * 0.5f, y0 + s * 0.69f))

    val toes = listOf(0.19f to 0.38f, 0.39f to 0.19f, 0.63f to 0.19f, 0.83f to 0.38f)
    toes.forEachIndexed { index, (fx, fy) ->
        drawCircle(
            color = color,
            radius = if (index == 0 || index == 3) s * 0.105f else s * 0.115f,
            center = Offset(x0 + s * fx, y0 + s * fy)
        )
    }
}
