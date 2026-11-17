package com.example.animaunity_android_rust.core.designsystem.illustrations

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxScope
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.material3.MaterialTheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Rect
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.PathOperation
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.StrokeJoin
import androidx.compose.ui.graphics.drawscope.DrawScope
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.drawscope.rotate
import androidx.compose.ui.unit.dp
import com.example.animaunity_android_rust.core.designsystem.theme.CreamBottom
import com.example.animaunity_android_rust.core.designsystem.theme.CreamTop
import com.example.animaunity_android_rust.core.designsystem.theme.RetroDarkBrown
import com.example.animaunity_android_rust.core.designsystem.theme.RetroLavender
import com.example.animaunity_android_rust.core.designsystem.theme.RetroMint
import com.example.animaunity_android_rust.core.designsystem.theme.RetroOrange
import com.example.animaunity_android_rust.core.designsystem.theme.RetroPink
import com.example.animaunity_android_rust.core.designsystem.theme.RetroYellow
import kotlin.math.PI
import kotlin.math.cos
import kotlin.math.sin

enum class GroovyBackdropStyle {
    /** Kepadatan penuh seperti stiker groovy compact untuk Splash, Onboarding, dan Auth. */
    CompactFull,
    /** Kepadatan lembut untuk layar konten utama (Home, Pets, Community, VetCare, Profile). */
    ContentSubtle
}

/**
 * Latar belakang bergaya 70s Groovy Retro Compact:
 * - Pola garis gelombang krem hangat
 * - Kumpulan stiker groovy ber-outline cokelat gelap (Smiley Daisy, Pelangi Matahari,
 *   Shooting Star, Peace Medallion, Jamur Polkadot, Planet Saturnus, Petir, Kaset, & Sparkles).
 */
@Composable
fun RetroGroovyCompactBackground(
    modifier: Modifier = Modifier,
    style: GroovyBackdropStyle = GroovyBackdropStyle.CompactFull,
    content: @Composable BoxScope.() -> Unit = {}
) {
    val scheme = MaterialTheme.colorScheme
    val isDark = scheme.background.red < 0.25f
    val bgTop = if (isDark) scheme.background else CreamTop
    val bgBottom = if (isDark) scheme.surface else CreamBottom
    val inkColor = if (isDark) scheme.onBackground.copy(alpha = 0.78f) else RetroDarkBrown
    val stickerAlpha = when {
        isDark && style == GroovyBackdropStyle.CompactFull -> 0.22f
        isDark -> 0.10f
        style == GroovyBackdropStyle.CompactFull -> 0.88f
        else -> 0.26f
    }
    val waveAlpha = when {
        isDark -> 0.06f
        style == GroovyBackdropStyle.CompactFull -> 0.42f
        else -> 0.24f
    }

    Box(
        modifier = modifier
            .fillMaxSize()
            .background(Brush.verticalGradient(listOf(bgTop, bgBottom)))
    ) {
        Canvas(modifier = Modifier.fillMaxSize()) {
            drawGroovyCreamWaves(
                waveColor = Color(0xFFEDD8B4).copy(alpha = waveAlpha)
            )
            drawGroovyCompactStickers(
                ink = inkColor.copy(alpha = stickerAlpha),
                alpha = stickerAlpha
            )
        }
        content()
    }
}

private fun DrawScope.drawGroovyCreamWaves(waveColor: Color) {
    val w = size.width
    val h = size.height
    val bandSpacing = 54.dp.toPx()
    val strokeW = 16.dp.toPx()
    var yBase = -bandSpacing

    while (yBase < h + bandSpacing * 2f) {
        val path = Path()
        val steps = 16
        for (i in 0..steps) {
            val t = i.toFloat() / steps
            val x = t * w
            val waveY = yBase + sin(t * PI * 2.2).toFloat() * 18.dp.toPx() + t * 22.dp.toPx()
            if (i == 0) path.moveTo(x, waveY) else path.lineTo(x, waveY)
        }
        drawPath(
            path = path,
            color = waveColor,
            style = Stroke(width = strokeW, cap = StrokeCap.Round)
        )
        yBase += bandSpacing
    }
}

private fun DrawScope.drawGroovyCompactStickers(ink: Color, alpha: Float) {
    val w = size.width
    val h = size.height

    val cOrange = RetroOrange.copy(alpha = alpha)
    val cYellow = RetroYellow.copy(alpha = alpha)
    val cMint = RetroMint.copy(alpha = alpha)
    val cLavender = RetroLavender.copy(alpha = alpha)
    val cPink = RetroPink.copy(alpha = alpha)
    val cCream = Color(0xFFFFFDF7).copy(alpha = alpha)
    val cSky = Color(0xFF8ECAE6).copy(alpha = alpha)

    // --- BARIS ATAS (Safe margin di atas judul & pojok kanan atas) ---
    drawGroovyRainbowSun(
        center = Offset(w * 0.87f, h * 0.075f),
        radius = 30.dp.toPx(),
        ink = ink,
        orange = cOrange,
        yellow = cYellow,
        mint = cMint,
        lavender = cLavender,
        cloudColor = cCream
    )

    drawGroovyShootingStar(
        starCenter = Offset(w * 0.62f, h * 0.048f),
        radius = 13.dp.toPx(),
        ink = ink,
        orange = cOrange,
        yellow = cYellow,
        mint = cMint,
        lavender = cLavender
    )

    drawGroovyLightning(
        center = Offset(w * 0.36f, h * 0.042f),
        sizePx = 18.dp.toPx(),
        fill = cYellow,
        accent = cOrange,
        ink = ink
    )

    // --- ZONA SAMPING ATAS (Mulai y = 0.26f, di bawah teks subjudul) ---
    drawGroovySaturn(
        center = Offset(w * 0.91f, h * 0.25f),
        radius = 15.dp.toPx(),
        bodyColor = cLavender,
        stripeColor = cMint,
        ringColor = cOrange,
        ink = ink
    )

    drawGroovyHeartBubble(
        center = Offset(w * 0.09f, h * 0.26f),
        radius = 14.dp.toPx(),
        bubbleColor = cCream,
        heartColor = cOrange,
        ink = ink
    )

    // --- ZONA TENGAH TEPI ---
    drawGroovySmileyDaisy(
        center = Offset(w * 0.075f, h * 0.44f),
        petalRadius = 14.dp.toPx(),
        petalColors = listOf(cOrange, cYellow, cMint, cSky, cLavender, cPink),
        faceColor = cYellow,
        ink = ink
    )

    drawGroovyPeaceGlasses(
        center = Offset(w * 0.91f, h * 0.44f),
        lensRadius = 10.5.dp.toPx(),
        frameColor = cYellow,
        ink = ink
    )

    // --- ZONA BAWAH TEPI ---
    drawGroovyMushroom(
        center = Offset(w * 0.085f, h * 0.64f),
        sizePx = 26.dp.toPx(),
        capColor = cPink,
        spotColor = cCream,
        stemColor = cCream,
        ink = ink
    )

    drawGroovyPeaceMedallion(
        center = Offset(w * 0.91f, h * 0.65f),
        radius = 20.dp.toPx(),
        outerColor = cOrange,
        midColor = cMint,
        innerColor = cYellow,
        petalColor = cCream,
        ink = ink
    )

    // --- BARIS PALING BAWAH (Utuh tanpa terpotong kotak putih) ---
    drawGroovyCassette(
        center = Offset(w * 0.12f, h * 0.85f),
        widthPx = 42.dp.toPx(),
        heightPx = 27.dp.toPx(),
        bodyColor = cSky,
        labelColor = cOrange,
        ink = ink
    )

    drawGroovySmileyDaisy(
        center = Offset(w * 0.34f, h * 0.92f),
        petalRadius = 15.dp.toPx(),
        petalColors = listOf(cCream),
        faceColor = cYellow,
        ink = ink
    )

    drawGroovyCrescentMoon(
        center = Offset(w * 0.53f, h * 0.93f),
        radius = 11.dp.toPx(),
        fill = cYellow,
        ink = ink
    )

    drawGroovyMushroom(
        center = Offset(w * 0.67f, h * 0.87f),
        sizePx = 20.dp.toPx(),
        capColor = cOrange,
        spotColor = cYellow,
        stemColor = cCream,
        ink = ink
    )

    drawGroovySmileyBadge(
        center = Offset(w * 0.89f, h * 0.84f),
        radius = 15.dp.toPx(),
        fill = cYellow,
        ink = ink
    )

    // --- TABURAN SPARKLES, NOT MUSIK & HATI KECIL DI AREA TEPI ---
    val sparkles = listOf(
        Offset(w * 0.22f, h * 0.036f) to 10.dp.toPx(),
        Offset(w * 0.72f, h * 0.13f) to 10.dp.toPx(),
        Offset(w * 0.82f, h * 0.18f) to 12.dp.toPx(),
        Offset(w * 0.05f, h * 0.35f) to 10.dp.toPx(),
        Offset(w * 0.94f, h * 0.34f) to 10.dp.toPx(),
        Offset(w * 0.13f, h * 0.54f) to 11.dp.toPx(),
        Offset(w * 0.86f, h * 0.54f) to 11.dp.toPx(),
        Offset(w * 0.06f, h * 0.75f) to 11.dp.toPx(),
        Offset(w * 0.93f, h * 0.75f) to 11.dp.toPx(),
        Offset(w * 0.24f, h * 0.84f) to 10.dp.toPx(),
        Offset(w * 0.60f, h * 0.84f) to 10.dp.toPx(),
        Offset(w * 0.78f, h * 0.86f) to 11.dp.toPx()
    )
    sparkles.forEach { (pt, sz) ->
        drawOutlinedSparkle(center = pt, sizePx = sz, fill = cCream, ink = ink)
    }

    drawGroovyMusicNote(Offset(w * 0.83f, h * 0.34f), 10.dp.toPx(), cOrange, ink)
    drawGroovyMusicNote(Offset(w * 0.16f, h * 0.75f), 10.dp.toPx(), cMint, ink)
    drawIntroHeart(w * 0.74f, h * 0.20f, 10.dp.toPx(), cPink)
    drawIntroHeart(w * 0.77f, h * 0.76f, 10.dp.toPx(), cOrange)
}

private fun DrawScope.drawOutlinedSparkle(center: Offset, sizePx: Float, fill: Color, ink: Color) {
    val r = sizePx * 0.5f
    val path = Path().apply {
        moveTo(center.x, center.y - r)
        quadraticTo(center.x, center.y, center.x + r, center.y)
        quadraticTo(center.x, center.y, center.x, center.y + r)
        quadraticTo(center.x, center.y, center.x - r, center.y)
        quadraticTo(center.x, center.y, center.x, center.y - r)
        close()
    }
    drawPath(path, fill)
    drawPath(path, ink, style = Stroke(width = 1.1.dp.toPx(), join = StrokeJoin.Round))
}

private fun DrawScope.drawGroovySmileyDaisy(
    center: Offset,
    petalRadius: Float,
    petalColors: List<Color>,
    faceColor: Color,
    ink: Color
) {
    val stroke = Stroke(width = 1.3.dp.toPx(), cap = StrokeCap.Round, join = StrokeJoin.Round)
    val petalCount = 10
    val orbit = petalRadius * 0.78f
    val pRad = petalRadius * 0.40f

    repeat(petalCount) { i ->
        val angle = (i * 360f / petalCount)
        val rad = Math.toRadians(angle.toDouble())
        val pCenter = Offset(
            x = center.x + cos(rad).toFloat() * orbit,
            y = center.y + sin(rad).toFloat() * orbit
        )
        val pColor = petalColors[i % petalColors.size]
        drawCircle(pColor, radius = pRad, center = pCenter)
        drawCircle(ink, radius = pRad, center = pCenter, style = stroke)
    }

    val coreR = petalRadius * 0.56f
    drawCircle(faceColor, radius = coreR, center = center)
    drawCircle(ink, radius = coreR, center = center, style = stroke)

    val eyeOffsetX = coreR * 0.34f
    val eyeOffsetY = -coreR * 0.14f
    drawCircle(ink, radius = 1.4.dp.toPx(), center = Offset(center.x - eyeOffsetX, center.y + eyeOffsetY))
    drawCircle(ink, radius = 1.4.dp.toPx(), center = Offset(center.x + eyeOffsetX, center.y + eyeOffsetY))

    val smile = Path().apply {
        moveTo(center.x - coreR * 0.38f, center.y + coreR * 0.14f)
        quadraticTo(center.x, center.y + coreR * 0.54f, center.x + coreR * 0.38f, center.y + coreR * 0.14f)
    }
    drawPath(smile, ink, style = stroke)
}

private fun DrawScope.drawGroovyRainbowSun(
    center: Offset,
    radius: Float,
    ink: Color,
    orange: Color,
    yellow: Color,
    mint: Color,
    lavender: Color,
    cloudColor: Color
) {
    val stroke = Stroke(width = 1.3.dp.toPx(), cap = StrokeCap.Round, join = StrokeJoin.Round)
    val bands = listOf(orange, yellow, mint, lavender)
    val bandWidth = radius * 0.16f

    bands.forEachIndexed { idx, col ->
        val r = radius - idx * bandWidth
        drawArc(
            color = col,
            startAngle = 180f,
            sweepAngle = 180f,
            useCenter = false,
            topLeft = Offset(center.x - r, center.y - r),
            size = Size(r * 2f, r * 2f),
            style = Stroke(width = bandWidth)
        )
        drawArc(
            color = ink,
            startAngle = 180f,
            sweepAngle = 180f,
            useCenter = false,
            topLeft = Offset(center.x - r - bandWidth * 0.5f, center.y - r - bandWidth * 0.5f),
            size = Size((r + bandWidth * 0.5f) * 2f, (r + bandWidth * 0.5f) * 2f),
            style = stroke
        )
    }

    val sunCenter = Offset(center.x, center.y - radius * 0.16f)
    val sunR = radius * 0.26f
    drawCircle(orange, radius = sunR, center = sunCenter)
    drawCircle(ink, radius = sunR, center = sunCenter, style = stroke)
    drawCircle(ink, radius = 1.1.dp.toPx(), center = Offset(sunCenter.x - sunR * 0.32f, sunCenter.y - sunR * 0.1f))
    drawCircle(ink, radius = 1.1.dp.toPx(), center = Offset(sunCenter.x + sunR * 0.32f, sunCenter.y - sunR * 0.1f))

    listOf(center.x - radius * 0.72f, center.x + radius * 0.72f).forEach { cx ->
        val cy = center.y + 2.dp.toPx()
        drawCircle(cloudColor, radius = 8.dp.toPx(), center = Offset(cx - 5.dp.toPx(), cy))
        drawCircle(cloudColor, radius = 10.dp.toPx(), center = Offset(cx, cy - 2.dp.toPx()))
        drawCircle(cloudColor, radius = 8.dp.toPx(), center = Offset(cx + 5.dp.toPx(), cy))
        drawCircle(ink, radius = 10.dp.toPx(), center = Offset(cx, cy - 2.dp.toPx()), style = stroke)
    }
}

private fun DrawScope.drawGroovyShootingStar(
    starCenter: Offset,
    radius: Float,
    ink: Color,
    orange: Color,
    yellow: Color,
    mint: Color,
    lavender: Color
) {
    val stroke = Stroke(width = 1.3.dp.toPx(), cap = StrokeCap.Round, join = StrokeJoin.Round)
    val tailColors = listOf(orange, yellow, mint, lavender)
    tailColors.forEachIndexed { idx, col ->
        val dy = (idx - 1.5f) * 3.4.dp.toPx()
        val tail = Path().apply {
            moveTo(starCenter.x - radius * 2.2f, starCenter.y + radius * 0.9f + dy)
            quadraticTo(
                starCenter.x - radius * 1.1f,
                starCenter.y + radius * 0.15f + dy,
                starCenter.x,
                starCenter.y + dy
            )
        }
        drawPath(tail, col, style = Stroke(width = 3.5.dp.toPx(), cap = StrokeCap.Round))
    }

    val starPath = Path()
    for (i in 0 until 10) {
        val r = if (i % 2 == 0) radius else radius * 0.45f
        val angle = Math.toRadians((i * 36.0) - 90.0)
        val x = starCenter.x + cos(angle).toFloat() * r
        val y = starCenter.y + sin(angle).toFloat() * r
        if (i == 0) starPath.moveTo(x, y) else starPath.lineTo(x, y)
    }
    starPath.close()
    drawPath(starPath, yellow)
    drawPath(starPath, ink, style = stroke)
}

private fun DrawScope.drawGroovyLightning(
    center: Offset,
    sizePx: Float,
    fill: Color,
    accent: Color,
    ink: Color
) {
    val stroke = Stroke(width = 1.3.dp.toPx(), join = StrokeJoin.Round)
    val bolt = Path().apply {
        moveTo(center.x + sizePx * 0.12f, center.y - sizePx * 0.55f)
        lineTo(center.x - sizePx * 0.30f, center.y + sizePx * 0.06f)
        lineTo(center.x - sizePx * 0.02f, center.y + sizePx * 0.06f)
        lineTo(center.x - sizePx * 0.16f, center.y + sizePx * 0.55f)
        lineTo(center.x + sizePx * 0.30f, center.y - sizePx * 0.08f)
        lineTo(center.x + sizePx * 0.02f, center.y - sizePx * 0.08f)
        close()
    }
    drawPath(bolt, fill)
    drawPath(bolt, ink, style = stroke)
    drawCircle(accent, radius = 2.dp.toPx(), center = Offset(center.x + sizePx * 0.34f, center.y - sizePx * 0.32f))
}

private fun DrawScope.drawGroovySaturn(
    center: Offset,
    radius: Float,
    bodyColor: Color,
    stripeColor: Color,
    ringColor: Color,
    ink: Color
) {
    val stroke = Stroke(width = 1.3.dp.toPx())
    drawCircle(bodyColor, radius = radius, center = center)
    drawCircle(stripeColor, radius = radius * 0.62f, center = center)
    drawCircle(ink, radius = radius, center = center, style = stroke)
    rotate(degrees = -22f, pivot = center) {
        drawOval(
            color = ringColor,
            topLeft = Offset(center.x - radius * 1.75f, center.y - radius * 0.34f),
            size = Size(radius * 3.5f, radius * 0.68f),
            style = Stroke(width = 3.2.dp.toPx())
        )
        drawOval(
            color = ink,
            topLeft = Offset(center.x - radius * 1.75f, center.y - radius * 0.34f),
            size = Size(radius * 3.5f, radius * 0.68f),
            style = stroke
        )
    }
}

private fun DrawScope.drawGroovyHeartBubble(
    center: Offset,
    radius: Float,
    bubbleColor: Color,
    heartColor: Color,
    ink: Color
) {
    val stroke = Stroke(width = 1.3.dp.toPx(), join = StrokeJoin.Round)
    drawOval(
        color = bubbleColor,
        topLeft = Offset(center.x - radius * 1.15f, center.y - radius * 0.85f),
        size = Size(radius * 2.3f, radius * 1.7f)
    )
    drawOval(
        color = ink,
        topLeft = Offset(center.x - radius * 1.15f, center.y - radius * 0.85f),
        size = Size(radius * 2.3f, radius * 1.7f),
        style = stroke
    )
    drawIntroHeart(center.x, center.y, radius * 0.95f, heartColor)
}

private fun DrawScope.drawGroovyPeaceGlasses(
    center: Offset,
    lensRadius: Float,
    frameColor: Color,
    ink: Color
) {
    val stroke = Stroke(width = 1.4.dp.toPx(), cap = StrokeCap.Round)
    val leftC = Offset(center.x - lensRadius * 1.25f, center.y)
    val rightC = Offset(center.x + lensRadius * 1.25f, center.y)

    listOf(leftC, rightC).forEach { c ->
        drawCircle(frameColor, radius = lensRadius, center = c)
        drawCircle(ink, radius = lensRadius, center = c, style = stroke)
        drawLine(ink, Offset(c.x, c.y - lensRadius), Offset(c.x, c.y + lensRadius), strokeWidth = 1.2.dp.toPx())
        drawLine(ink, c, Offset(c.x - lensRadius * 0.65f, c.y + lensRadius * 0.65f), strokeWidth = 1.2.dp.toPx())
        drawLine(ink, c, Offset(c.x + lensRadius * 0.65f, c.y + lensRadius * 0.65f), strokeWidth = 1.2.dp.toPx())
    }
    drawLine(
        ink,
        Offset(leftC.x + lensRadius, leftC.y - 2.dp.toPx()),
        Offset(rightC.x - lensRadius, rightC.y - 2.dp.toPx()),
        strokeWidth = 1.5.dp.toPx()
    )
}

private fun DrawScope.drawGroovyMushroom(
    center: Offset,
    sizePx: Float,
    capColor: Color,
    spotColor: Color,
    stemColor: Color,
    ink: Color
) {
    val stroke = Stroke(width = 1.3.dp.toPx(), join = StrokeJoin.Round)
    val stemW = sizePx * 0.34f
    val stemH = sizePx * 0.44f
    drawRoundRect(
        color = stemColor,
        topLeft = Offset(center.x - stemW * 0.5f, center.y),
        size = Size(stemW, stemH),
        cornerRadius = CornerRadius(6.dp.toPx())
    )
    drawRoundRect(
        color = ink,
        topLeft = Offset(center.x - stemW * 0.5f, center.y),
        size = Size(stemW, stemH),
        cornerRadius = CornerRadius(6.dp.toPx()),
        style = stroke
    )

    val capR = sizePx * 0.54f
    drawArc(
        color = capColor,
        startAngle = 180f,
        sweepAngle = 180f,
        useCenter = true,
        topLeft = Offset(center.x - capR, center.y - capR * 0.85f),
        size = Size(capR * 2f, capR * 1.8f)
    )
    drawArc(
        color = ink,
        startAngle = 180f,
        sweepAngle = 180f,
        useCenter = true,
        topLeft = Offset(center.x - capR, center.y - capR * 0.85f),
        size = Size(capR * 2f, capR * 1.8f),
        style = stroke
    )
    drawCircle(spotColor, radius = 2.4.dp.toPx(), center = Offset(center.x - capR * 0.36f, center.y - capR * 0.32f))
    drawCircle(spotColor, radius = 2.8.dp.toPx(), center = Offset(center.x + capR * 0.25f, center.y - capR * 0.42f))
}

private fun DrawScope.drawGroovyPeaceMedallion(
    center: Offset,
    radius: Float,
    outerColor: Color,
    midColor: Color,
    innerColor: Color,
    petalColor: Color,
    ink: Color
) {
    val stroke = Stroke(width = 1.3.dp.toPx(), cap = StrokeCap.Round)
    drawCircle(outerColor, radius = radius, center = center)
    drawCircle(ink, radius = radius, center = center, style = stroke)
    drawCircle(midColor, radius = radius * 0.82f, center = center)
    drawCircle(petalColor, radius = radius * 0.64f, center = center)
    drawCircle(innerColor, radius = radius * 0.44f, center = center)
    drawCircle(ink, radius = radius * 0.44f, center = center, style = stroke)

    val pR = radius * 0.44f
    drawLine(ink, Offset(center.x, center.y - pR), Offset(center.x, center.y + pR), strokeWidth = 1.4.dp.toPx())
    drawLine(ink, center, Offset(center.x - pR * 0.68f, center.y + pR * 0.68f), strokeWidth = 1.4.dp.toPx())
    drawLine(ink, center, Offset(center.x + pR * 0.68f, center.y + pR * 0.68f), strokeWidth = 1.4.dp.toPx())
}

private fun DrawScope.drawGroovyCassette(
    center: Offset,
    widthPx: Float,
    heightPx: Float,
    bodyColor: Color,
    labelColor: Color,
    ink: Color
) {
    val stroke = Stroke(width = 1.3.dp.toPx(), join = StrokeJoin.Round)
    val left = center.x - widthPx * 0.5f
    val top = center.y - heightPx * 0.5f
    rotate(degrees = -12f, pivot = center) {
        drawRoundRect(
            color = bodyColor,
            topLeft = Offset(left, top),
            size = Size(widthPx, heightPx),
            cornerRadius = CornerRadius(5.dp.toPx())
        )
        drawRoundRect(
            color = ink,
            topLeft = Offset(left, top),
            size = Size(widthPx, heightPx),
            cornerRadius = CornerRadius(5.dp.toPx()),
            style = stroke
        )
        drawRoundRect(
            color = labelColor,
            topLeft = Offset(left + widthPx * 0.12f, top + heightPx * 0.16f),
            size = Size(widthPx * 0.76f, heightPx * 0.48f),
            cornerRadius = CornerRadius(3.dp.toPx())
        )
        drawCircle(ink, radius = 3.dp.toPx(), center = Offset(left + widthPx * 0.34f, top + heightPx * 0.40f))
        drawCircle(ink, radius = 3.dp.toPx(), center = Offset(left + widthPx * 0.66f, top + heightPx * 0.40f))
    }
}

private fun DrawScope.drawGroovyCrescentMoon(
    center: Offset,
    radius: Float,
    fill: Color,
    ink: Color
) {
    val stroke = Stroke(width = 1.3.dp.toPx(), join = StrokeJoin.Round)
    val moon = Path().apply {
        addOval(Rect(center = center, radius = radius))
    }
    val cutout = Path().apply {
        addOval(
            Rect(
                center = Offset(center.x + radius * 0.45f, center.y - radius * 0.25f),
                radius = radius * 0.85f
            )
        )
    }
    val crescent = Path.combine(PathOperation.Difference, moon, cutout)
    drawPath(crescent, fill)
    drawPath(crescent, ink, style = stroke)
}

private fun DrawScope.drawGroovySmileyBadge(
    center: Offset,
    radius: Float,
    fill: Color,
    ink: Color
) {
    val stroke = Stroke(width = 1.4.dp.toPx(), cap = StrokeCap.Round)
    drawCircle(fill, radius = radius, center = center)
    drawCircle(ink, radius = radius, center = center, style = stroke)
    drawCircle(ink, radius = 1.6.dp.toPx(), center = Offset(center.x - radius * 0.34f, center.y - radius * 0.16f))
    drawCircle(ink, radius = 1.6.dp.toPx(), center = Offset(center.x + radius * 0.34f, center.y - radius * 0.16f))
    val smile = Path().apply {
        moveTo(center.x - radius * 0.44f, center.y + radius * 0.12f)
        quadraticTo(center.x, center.y + radius * 0.60f, center.x + radius * 0.44f, center.y + radius * 0.12f)
    }
    drawPath(smile, ink, style = stroke)
}

private fun DrawScope.drawGroovyMusicNote(
    center: Offset,
    sizePx: Float,
    fill: Color,
    ink: Color
) {
    val headCenter = Offset(center.x - sizePx * 0.2f, center.y + sizePx * 0.3f)
    drawCircle(fill, radius = sizePx * 0.26f, center = headCenter)
    drawCircle(ink, radius = sizePx * 0.26f, center = headCenter, style = Stroke(1.2.dp.toPx()))
    drawLine(
        ink,
        Offset(headCenter.x + sizePx * 0.22f, headCenter.y),
        Offset(headCenter.x + sizePx * 0.22f, center.y - sizePx * 0.45f),
        strokeWidth = 1.4.dp.toPx(),
        cap = StrokeCap.Round
    )
    drawLine(
        ink,
        Offset(headCenter.x + sizePx * 0.22f, center.y - sizePx * 0.45f),
        Offset(headCenter.x + sizePx * 0.56f, center.y - sizePx * 0.30f),
        strokeWidth = 1.6.dp.toPx(),
        cap = StrokeCap.Round
    )
}
