package com.example.animaunity_android_rust.feature.home.components

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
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
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.animaunity_android_rust.core.designsystem.components.UiSymbol
import com.example.animaunity_android_rust.core.designsystem.components.VectorSymbol
import com.example.animaunity_android_rust.core.designsystem.illustrations.drawIntroSparkle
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
private val GroovyBlue = Color(0xFF3D7896)
private val GroovyCream = Color(0xFFE7DEC8)
private val DsPrimary = Color(0xFFE85A3C)
private val DsSurface = Color(0xFFFFFFFF)

internal data class HomeFeatureItem(
    val key: String,
    val title: String,
    val startColor: Color,
    val endColor: Color
)

@Composable
internal fun HomeFeatureGrid(
    features: List<HomeFeatureItem>,
    onFeatureClick: (String) -> Unit,
    onSeeAll: () -> Unit,
    modifier: Modifier = Modifier
) {
    Column(
        modifier = modifier,
        verticalArrangement = Arrangement.spacedBy(10.dp)
    ) {
        HomeSectionHeader(
            title = "Fitur Utama",
            actionLabel = "Lihat Semua",
            onAction = onSeeAll,
            leadingIcon = {
                Canvas(modifier = Modifier.size(16.dp)) {
                    drawIntroSparkle(size.width / 2f, size.height / 2f, size.minDimension, DsPrimary)
                }
            }
        )

        features.chunked(2).forEach { rowItems ->
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(10.dp)
            ) {
                rowItems.forEach { item ->
                    FeatureCard(
                        item = item,
                        onClick = { onFeatureClick(item.key) },
                        modifier = Modifier.weight(1f)
                    )
                }

                if (rowItems.size == 1) {
                    Spacer(Modifier.weight(1f))
                }
            }
        }
    }
}

@Composable
private fun FeatureCard(
    item: HomeFeatureItem,
    onClick: () -> Unit,
    modifier: Modifier = Modifier
) {
    val scheme = MaterialTheme.colorScheme
    val isDark = scheme.background.red < 0.25f
    val ink = if (isDark) scheme.onBackground else GroovyInk
    val cardBg = if (isDark) scheme.surface else DsSurface

    Surface(
        modifier = modifier
            .height(68.dp)
            .clip(RoundedCornerShape(16.dp))
            .clickable(role = Role.Button, onClick = onClick),
        shape = RoundedCornerShape(16.dp),
        color = cardBg,
        border = BorderStroke(1.dp, ink.copy(alpha = 0.12f)),
        shadowElevation = 2.dp
    ) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .padding(horizontal = 10.dp, vertical = AnimaSpacing.sm),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(10.dp)
        ) {
            // Stiker bebas tanpa kotak pembatas kaku agar karakter 70s groovy tampil autentik
            Box(
                modifier = Modifier.size(44.dp),
                contentAlignment = Alignment.Center
            ) {
                RetroGroovyStickerIcon(key = item.key)
            }

            Text(
                text = item.title,
                modifier = Modifier.weight(1f),
                fontSize = AnimaFont.body,
                lineHeight = 15.sp,
                fontWeight = FontWeight.SemiBold,
                color = ink,
                maxLines = 2
            )

            VectorSymbol(
                symbol = UiSymbol.ArrowRight,
                tint = ink.copy(alpha = 0.45f),
                size = 13.dp
            )
        }
    }
}

@Composable
private fun RetroGroovyStickerIcon(key: String) {
    Canvas(modifier = Modifier.size(42.dp)) {
        val w = size.width
        val h = size.height
        val outline = Stroke(width = 1.45.dp.toPx(), cap = StrokeCap.Round, join = StrokeJoin.Round)
        val thinOutline = Stroke(width = 1.1.dp.toPx(), cap = StrokeCap.Round, join = StrokeJoin.Round)

        when (key) {
            // 1. Adopsi Hewan -> Pelangi groovy 3-lapis + bunga aster kuning di kedua ujung
            "adopt" -> {
                val bandColors = listOf(GroovyOrange, GroovyButter, GroovyBlue)
                val radii = listOf(w * 0.36f, w * 0.27f, w * 0.18f)
                val cx = w * 0.50f
                val cy = h * 0.64f

                bandColors.forEachIndexed { i, color ->
                    val r = radii[i]
                    drawArc(
                        color = color,
                        startAngle = 180f,
                        sweepAngle = 180f,
                        useCenter = true,
                        topLeft = Offset(cx - r, cy - r),
                        size = Size(r * 2f, r * 2f)
                    )
                    drawArc(
                        color = GroovyInk,
                        startAngle = 180f,
                        sweepAngle = 180f,
                        useCenter = false,
                        topLeft = Offset(cx - r, cy - r),
                        size = Size(r * 2f, r * 2f),
                        style = outline
                    )
                }
                // Lubang bawah pelangi bersih
                val innerR = w * 0.10f
                drawArc(
                    color = DsSurface,
                    startAngle = 180f,
                    sweepAngle = 180f,
                    useCenter = true,
                    topLeft = Offset(cx - innerR, cy - innerR),
                    size = Size(innerR * 2f, innerR * 2f)
                )
                drawArc(
                    color = GroovyInk,
                    startAngle = 180f,
                    sweepAngle = 180f,
                    useCenter = false,
                    topLeft = Offset(cx - innerR, cy - innerR),
                    size = Size(innerR * 2f, innerR * 2f),
                    style = outline
                )

                // Bunga aster kuning di kiri dan kanan bawah
                drawGroovyDaisy(Offset(w * 0.22f, h * 0.68f), w * 0.14f, GroovyButter, GroovyMarigold, thinOutline)
                drawGroovyDaisy(Offset(w * 0.78f, h * 0.68f), w * 0.14f, GroovyButter, GroovyMarigold, thinOutline)
            }

            // 2. Jadwalkan Konsultasi -> Telepon putar retro 70-an ber-kabel spiral (kanan bawah ref)
            "consult" -> {
                // Kabel keriting di kiri
                val cord = Path().apply {
                    moveTo(w * 0.25f, h * 0.44f)
                    cubicTo(w * 0.10f, h * 0.48f, w * 0.26f, h * 0.56f, w * 0.14f, h * 0.62f)
                    cubicTo(w * 0.08f, h * 0.68f, w * 0.25f, h * 0.74f, w * 0.22f, h * 0.80f)
                }
                drawPath(cord, GroovyInk, style = thinOutline)

                // Alas kuning krem
                drawRoundRect(
                    color = GroovyButter,
                    topLeft = Offset(w * 0.22f, h * 0.76f),
                    size = Size(w * 0.62f, h * 0.10f),
                    cornerRadius = CornerRadius(3.dp.toPx())
                )
                drawRoundRect(
                    color = GroovyInk,
                    topLeft = Offset(w * 0.22f, h * 0.76f),
                    size = Size(w * 0.62f, h * 0.10f),
                    cornerRadius = CornerRadius(3.dp.toPx()),
                    style = outline
                )

                // Badan trapesium merah-oranye
                val body = Path().apply {
                    moveTo(w * 0.34f, h * 0.44f)
                    lineTo(w * 0.72f, h * 0.44f)
                    lineTo(w * 0.82f, h * 0.76f)
                    lineTo(w * 0.24f, h * 0.76f)
                    close()
                }
                drawPath(body, GroovyOrange)
                drawPath(body, GroovyInk, style = outline)

                // Lingkaran dial putar krem di tengah
                drawCircle(GroovyCream, w * 0.11f, Offset(w * 0.53f, h * 0.61f))
                drawCircle(GroovyInk, w * 0.11f, Offset(w * 0.53f, h * 0.61f), style = thinOutline)

                // Gagang telepon retro melengkung di atas
                val handset = Path().apply {
                    moveTo(w * 0.20f, h * 0.36f)
                    cubicTo(w * 0.22f, h * 0.18f, w * 0.84f, h * 0.18f, w * 0.86f, h * 0.36f)
                    cubicTo(w * 0.86f, h * 0.44f, w * 0.70f, h * 0.44f, w * 0.68f, h * 0.34f)
                    lineTo(w * 0.38f, h * 0.34f)
                    cubicTo(w * 0.36f, h * 0.44f, w * 0.20f, h * 0.44f, w * 0.20f, h * 0.36f)
                    close()
                }
                drawPath(handset, GroovyOrange)
                drawPath(handset, GroovyInk, style = outline)
            }

            // 3. Rekam Medis -> Hati groovy terbelah garis pelangi & sinar matahari (kiri tengah ref)
            "medical" -> {
                val heart = Path().apply {
                    moveTo(w * 0.50f, h * 0.84f)
                    cubicTo(w * 0.14f, h * 0.60f, w * 0.14f, h * 0.22f, w * 0.50f, h * 0.36f)
                    cubicTo(w * 0.86f, h * 0.22f, w * 0.86f, h * 0.60f, w * 0.50f, h * 0.84f)
                    close()
                }
                // Bagian kanan garis-garis sage & biru
                drawPath(heart, GroovySage)
                val stripeBlue = Path().apply {
                    moveTo(w * 0.50f, h * 0.84f)
                    lineTo(w * 0.68f, h * 0.32f)
                    cubicTo(w * 0.84f, h * 0.36f, w * 0.80f, h * 0.62f, w * 0.50f, h * 0.84f)
                    close()
                }
                drawPath(stripeBlue, GroovyBlue)

                // Bagian kiri sage dengan matahari kuning
                val leftHalf = Path().apply {
                    moveTo(w * 0.50f, h * 0.84f)
                    cubicTo(w * 0.14f, h * 0.60f, w * 0.14f, h * 0.22f, w * 0.50f, h * 0.36f)
                    lineTo(w * 0.50f, h * 0.84f)
                    close()
                }
                drawPath(leftHalf, GroovySage)
                drawCircle(GroovyButter, w * 0.08f, Offset(w * 0.39f, h * 0.47f))
                drawCircle(GroovyInk, w * 0.08f, Offset(w * 0.39f, h * 0.47f), style = thinOutline)

                // Garis pemisah diagonal & outline hati
                drawLine(GroovyInk, Offset(w * 0.50f, h * 0.36f), Offset(w * 0.50f, h * 0.84f), 1.3.dp.toPx())
                drawLine(GroovyInk, Offset(w * 0.67f, h * 0.32f), Offset(w * 0.50f, h * 0.84f), 1.3.dp.toPx())
                drawPath(heart, GroovyInk, style = outline)
            }

            // 4. Donasi PawHelp -> Bintang jatuh berekor pelangi 3-warna (kanan tengah ref)
            "donate" -> {
                // Ekor pelangi ke kanan
                val tailTop = Path().apply {
                    moveTo(w * 0.42f, h * 0.38f)
                    lineTo(w * 0.90f, h * 0.44f)
                    lineTo(w * 0.46f, h * 0.52f)
                    close()
                }
                val tailMid = Path().apply {
                    moveTo(w * 0.46f, h * 0.52f)
                    lineTo(w * 0.90f, h * 0.44f)
                    lineTo(w * 0.44f, h * 0.64f)
                    close()
                }
                val tailBot = Path().apply {
                    moveTo(w * 0.44f, h * 0.64f)
                    lineTo(w * 0.90f, h * 0.44f)
                    lineTo(w * 0.36f, h * 0.74f)
                    close()
                }
                drawPath(tailTop, GroovyButter)
                drawPath(tailTop, GroovyInk, style = thinOutline)
                drawPath(tailMid, GroovySage)
                drawPath(tailMid, GroovyInk, style = thinOutline)
                drawPath(tailBot, GroovyBlue)
                drawPath(tailBot, GroovyInk, style = thinOutline)

                // Bintang 5-sudut oranye menyala di kiri
                drawFivePointStar(Offset(w * 0.34f, h * 0.52f), w * 0.25f, w * 0.11f, GroovyOrange, outline)
            }

            // 5. Gabung Komunitas -> Dua buah ceri tersenyum bertangkai daun (kiri tengah ref)
            "community" -> {
                // Tangkai melengkung & daun sage
                val stemL = Path().apply {
                    moveTo(w * 0.54f, h * 0.22f)
                    quadraticTo(w * 0.32f, h * 0.34f, w * 0.29f, h * 0.56f)
                }
                val stemR = Path().apply {
                    moveTo(w * 0.54f, h * 0.22f)
                    quadraticTo(w * 0.68f, h * 0.36f, w * 0.71f, h * 0.56f)
                }
                drawPath(stemL, GroovyInk, style = outline)
                drawPath(stemR, GroovyInk, style = outline)

                val leaf = Path().apply {
                    moveTo(w * 0.54f, h * 0.22f)
                    quadraticTo(w * 0.70f, h * 0.12f, w * 0.80f, h * 0.24f)
                    quadraticTo(w * 0.66f, h * 0.30f, w * 0.54f, h * 0.22f)
                    close()
                }
                drawPath(leaf, GroovySage)
                drawPath(leaf, GroovyInk, style = thinOutline)

                // Dua ceri tersenyum
                drawSmileyCircle(Offset(w * 0.28f, h * 0.68f), w * 0.17f, GroovyOrange, outline)
                drawSmileyCircle(Offset(w * 0.72f, h * 0.68f), w * 0.17f, GroovyOrange, outline)
            }

            // 6. Cari Klinik & Dokter -> Mobil van retro VW hippie (kiri bawah ref)
            else -> {
                // Roda kiri & kanan
                drawCircle(GroovyInk, w * 0.08f, Offset(w * 0.30f, h * 0.82f))
                drawCircle(GroovyInk, w * 0.08f, Offset(w * 0.70f, h * 0.82f))

                // Badan van atas (Sage Teal) & bawah (Marigold)
                drawRoundRect(
                    color = GroovySage,
                    topLeft = Offset(w * 0.20f, h * 0.24f),
                    size = Size(w * 0.60f, h * 0.56f),
                    cornerRadius = CornerRadius(12.dp.toPx())
                )
                // Bagian bawah oranye keemasan
                val lowerBody = Path().apply {
                    moveTo(w * 0.20f, h * 0.54f)
                    lineTo(w * 0.50f, h * 0.62f)
                    lineTo(w * 0.80f, h * 0.54f)
                    lineTo(w * 0.80f, h * 0.76f)
                    lineTo(w * 0.20f, h * 0.76f)
                    close()
                }
                drawPath(lowerBody, GroovyMarigold)
                drawRoundRect(
                    color = GroovyInk,
                    topLeft = Offset(w * 0.20f, h * 0.24f),
                    size = Size(w * 0.60f, h * 0.56f),
                    cornerRadius = CornerRadius(12.dp.toPx()),
                    style = outline
                )

                // Kaca depan terbelah dua
                drawRoundRect(
                    color = GroovyCream,
                    topLeft = Offset(w * 0.27f, h * 0.32f),
                    size = Size(w * 0.20f, h * 0.17f),
                    cornerRadius = CornerRadius(4.dp.toPx())
                )
                drawRoundRect(
                    color = GroovyInk,
                    topLeft = Offset(w * 0.27f, h * 0.32f),
                    size = Size(w * 0.20f, h * 0.17f),
                    cornerRadius = CornerRadius(4.dp.toPx()),
                    style = thinOutline
                )
                drawRoundRect(
                    color = GroovyCream,
                    topLeft = Offset(w * 0.53f, h * 0.32f),
                    size = Size(w * 0.20f, h * 0.17f),
                    cornerRadius = CornerRadius(4.dp.toPx())
                )
                drawRoundRect(
                    color = GroovyInk,
                    topLeft = Offset(w * 0.53f, h * 0.32f),
                    size = Size(w * 0.20f, h * 0.17f),
                    cornerRadius = CornerRadius(4.dp.toPx()),
                    style = thinOutline
                )

                // Lampu depan bulat krem + bumper
                drawCircle(GroovyCream, 2.5.dp.toPx(), Offset(w * 0.30f, h * 0.66f))
                drawCircle(GroovyInk, 2.5.dp.toPx(), Offset(w * 0.30f, h * 0.66f), style = thinOutline)
                drawCircle(GroovyCream, 2.5.dp.toPx(), Offset(w * 0.70f, h * 0.66f))
                drawCircle(GroovyInk, 2.5.dp.toPx(), Offset(w * 0.70f, h * 0.66f), style = thinOutline)
            }
        }
    }
}

private fun DrawScope.drawGroovyDaisy(
    center: Offset,
    radius: Float,
    petalColor: Color,
    coreColor: Color,
    outline: Stroke
) {
    val petalCount = 6
    for (i in 0 until petalCount) {
        val angle = (i * 2.0 * PI) / petalCount
        val px = center.x + cos(angle).toFloat() * radius * 0.58f
        val py = center.y + sin(angle).toFloat() * radius * 0.58f
        drawCircle(petalColor, radius * 0.42f, Offset(px, py))
        drawCircle(GroovyInk, radius * 0.42f, Offset(px, py), style = outline)
    }
    drawCircle(coreColor, radius * 0.36f, center)
    drawCircle(GroovyInk, radius * 0.36f, center, style = outline)
}

private fun DrawScope.drawFivePointStar(
    center: Offset,
    outerR: Float,
    innerR: Float,
    fill: Color,
    outline: Stroke
) {
    val path = Path()
    for (i in 0 until 10) {
        val r = if (i % 2 == 0) outerR else innerR
        val angle = -PI / 2.0 + (i * PI / 5.0)
        val x = center.x + cos(angle).toFloat() * r
        val y = center.y + sin(angle).toFloat() * r
        if (i == 0) path.moveTo(x, y) else path.lineTo(x, y)
    }
    path.close()
    drawPath(path, fill)
    drawPath(path, GroovyInk, style = outline)
}

private fun DrawScope.drawSmileyCircle(
    center: Offset,
    radius: Float,
    fill: Color,
    outline: Stroke
) {
    drawCircle(fill, radius, center)
    drawCircle(GroovyInk, radius, center, style = outline)
    // Mata titik retro
    drawCircle(GroovyInk, radius * 0.13f, Offset(center.x - radius * 0.30f, center.y - radius * 0.14f))
    drawCircle(GroovyInk, radius * 0.13f, Offset(center.x + radius * 0.30f, center.y - radius * 0.14f))
    // Senyum melengkung
    val smile = Path().apply {
        moveTo(center.x - radius * 0.34f, center.y + radius * 0.12f)
        quadraticTo(center.x, center.y + radius * 0.48f, center.x + radius * 0.34f, center.y + radius * 0.12f)
    }
    drawPath(smile, GroovyInk, style = Stroke(width = 1.2.dp.toPx(), cap = StrokeCap.Round))
}
