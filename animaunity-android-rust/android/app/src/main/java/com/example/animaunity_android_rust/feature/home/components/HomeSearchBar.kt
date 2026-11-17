package com.example.animaunity_android_rust.feature.home.components

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.BasicTextField
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.SolidColor
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.StrokeJoin
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import com.example.animaunity_android_rust.core.designsystem.theme.AnimaFont
import com.example.animaunity_android_rust.core.designsystem.theme.AnimaSpacing
import kotlin.math.PI
import kotlin.math.cos
import kotlin.math.sin

// Palet 70s Retro Groovy sesuai referensi 1000175963.jpg
private val GroovyInk = Color(0xFF2B231D)
private val GroovyOrange = Color(0xFFE85D3F)
private val GroovyMarigold = Color(0xFFF59E2D)
private val GroovyButter = Color(0xFFFBE88E)
private val GroovySage = Color(0xFF7FB8B0)
private val GroovyCream = Color(0xFFE7DEC8)
private val DsPrimary = Color(0xFFE85A3C)
private val DsNeutral = Color(0xFFF8F6EB)
private val DsSurface = Color(0xFFFFFFFF)

@Composable
fun HomeSearchBar(
    query: String,
    onQueryChange: (String) -> Unit,
    modifier: Modifier = Modifier,
    onFilterClick: () -> Unit = {}
) {
    val scheme = MaterialTheme.colorScheme
    val isDark = scheme.background.red < 0.25f
    val ink = if (isDark) scheme.onBackground else GroovyInk
    val cardBg = if (isDark) scheme.surface else DsSurface

    Surface(
        modifier = modifier
            .fillMaxWidth()
            .height(52.dp),
        shape = RoundedCornerShape(16.dp),
        color = cardBg,
        border = BorderStroke(1.dp, ink.copy(alpha = 0.16f)),
        shadowElevation = 4.dp
    ) {
        Row(
            modifier = Modifier
                .fillMaxSize()
                .padding(start = 10.dp, end = 10.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(8.dp)
        ) {
            // Stiker 70s Groovy Smiley Flower sebagai ikon search
            RetroGroovySearchFlowerIcon()

            Box(
                modifier = Modifier.weight(1f),
                contentAlignment = Alignment.CenterStart
            ) {
                if (query.isEmpty()) {
                    Text(
                        text = "Cari hewan, klinik, komunitas...",
                        color = ink.copy(alpha = 0.50f),
                        fontSize = AnimaFont.body,
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis
                    )
                }

                BasicTextField(
                    value = query,
                    onValueChange = onQueryChange,
                    singleLine = true,
                    textStyle = MaterialTheme.typography.bodyMedium.copy(
                        color = ink,
                        fontSize = AnimaFont.bodyLg
                    ),
                    cursorBrush = SolidColor(DsPrimary),
                    modifier = Modifier.fillMaxWidth()
                )
            }

            if (query.isNotEmpty()) {
                Box(
                    modifier = Modifier
                        .clip(RoundedCornerShape(10.dp))
                        .background(DsNeutral)
                        .clickable(role = Role.Button, onClick = { onQueryChange("") })
                        .padding(horizontal = AnimaSpacing.sm, vertical = AnimaSpacing.xs),
                    contentAlignment = Alignment.Center
                ) {
                    Text(
                        text = "Hapus",
                        color = ink,
                        fontWeight = FontWeight.SemiBold,
                        fontSize = AnimaFont.small
                    )
                }
            }

            // Stiker bebas 70s Groovy Heart Sunglasses sebagai tombol filter
            Box(
                modifier = Modifier
                    .size(40.dp)
                    .semantics { contentDescription = "Filter pencarian" }
                    .clickable(role = Role.Button, onClick = onFilterClick),
                contentAlignment = Alignment.Center
            ) {
                RetroGroovyHeartGlassesIcon()
            }
        }
    }
}

@Composable
private fun RetroGroovySearchFlowerIcon() {
    Canvas(modifier = Modifier.size(32.dp)) {
        val w = size.width
        val h = size.height
        val center = Offset(w * 0.46f, h * 0.46f)
        val outline = Stroke(width = 1.35.dp.toPx(), cap = StrokeCap.Round, join = StrokeJoin.Round)
        val thinOutline = Stroke(width = 1.05.dp.toPx(), cap = StrokeCap.Round)

        // Batang gagang kaca pembesar bergaya tangkai groovy Sage Teal
        val handle = Path().apply {
            moveTo(w * 0.64f, h * 0.64f)
            quadraticTo(w * 0.78f, h * 0.70f, w * 0.88f, h * 0.86f)
            lineTo(w * 0.81f, h * 0.90f)
            quadraticTo(w * 0.70f, h * 0.76f, w * 0.59f, h * 0.69f)
            close()
        }
        drawPath(handle, GroovySage)
        drawPath(handle, GroovyInk, style = thinOutline)

        // 6 kelopak bunga aster retro bergelombang (Marigold)
        val petalCount = 6
        val petalDist = w * 0.21f
        val petalR = w * 0.135f
        for (i in 0 until petalCount) {
            val angle = (i * 2.0 * PI) / petalCount
            val px = center.x + cos(angle).toFloat() * petalDist
            val py = center.y + sin(angle).toFloat() * petalDist
            drawCircle(GroovyMarigold, petalR, Offset(px, py))
            drawCircle(GroovyInk, petalR, Offset(px, py), style = thinOutline)
        }

        // Inti bunga Butter Yellow + wajah tersenyum 70s
        val coreR = w * 0.19f
        drawCircle(GroovyButter, coreR, center)
        drawCircle(GroovyInk, coreR, center, style = outline)

        drawCircle(GroovyInk, 1.3.dp.toPx(), Offset(center.x - coreR * 0.34f, center.y - coreR * 0.15f))
        drawCircle(GroovyInk, 1.3.dp.toPx(), Offset(center.x + coreR * 0.34f, center.y - coreR * 0.15f))

        val smile = Path().apply {
            moveTo(center.x - coreR * 0.36f, center.y + coreR * 0.14f)
            quadraticTo(center.x, center.y + coreR * 0.52f, center.x + coreR * 0.36f, center.y + coreR * 0.14f)
        }
        drawPath(smile, GroovyInk, style = Stroke(width = 1.15.dp.toPx(), cap = StrokeCap.Round))
    }
}

@Composable
private fun RetroGroovyHeartGlassesIcon() {
    Canvas(modifier = Modifier.size(38.dp)) {
        val w = size.width
        val h = size.height
        val outline = Stroke(width = 1.35.dp.toPx(), cap = StrokeCap.Round, join = StrokeJoin.Round)
        val thinOutline = Stroke(width = 1.0.dp.toPx(), cap = StrokeCap.Round, join = StrokeJoin.Round)

        // Tangkai kacamata kiri & kanan
        drawLine(GroovyInk, Offset(w * 0.06f, h * 0.44f), Offset(w * 0.16f, h * 0.44f), 1.6.dp.toPx(), StrokeCap.Round)
        drawLine(GroovyInk, Offset(w * 0.84f, h * 0.44f), Offset(w * 0.94f, h * 0.44f), 1.6.dp.toPx(), StrokeCap.Round)

        // Jembatan kacamata melengkung di tengah
        val bridge = Path().apply {
            moveTo(w * 0.44f, h * 0.44f)
            quadraticTo(w * 0.50f, h * 0.36f, w * 0.56f, h * 0.44f)
        }
        drawPath(bridge, GroovyInk, style = outline)

        // Bingkai hati kiri & kanan (Burnt Orange) + lensa dalam (Warm Cream)
        listOf(w * 0.29f, w * 0.71f).forEach { cx ->
            val outerHeart = buildGroovyHeartPath(cx, h * 0.52f, w * 0.18f)
            drawPath(outerHeart, GroovyOrange)
            drawPath(outerHeart, GroovyInk, style = outline)

            val innerLens = buildGroovyHeartPath(cx, h * 0.52f, w * 0.105f)
            drawPath(innerLens, GroovyCream)
            drawPath(innerLens, GroovyInk, style = thinOutline)
        }
    }
}

private fun buildGroovyHeartPath(cx: Float, cy: Float, r: Float): Path {
    return Path().apply {
        moveTo(cx, cy + r * 0.88f)
        cubicTo(cx - r * 1.15f, cy + r * 0.15f, cx - r * 1.10f, cy - r * 0.85f, cx, cy - r * 0.34f)
        cubicTo(cx + r * 1.10f, cy - r * 0.85f, cx + r * 1.15f, cy + r * 0.15f, cx, cy + r * 0.88f)
        close()
    }
}
