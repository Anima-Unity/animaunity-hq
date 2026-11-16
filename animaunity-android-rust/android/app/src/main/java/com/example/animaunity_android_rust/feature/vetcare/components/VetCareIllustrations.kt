package com.example.animaunity_android_rust.feature.vetcare.components

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.layout.size
import androidx.compose.runtime.Composable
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
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import com.example.animaunity_android_rust.core.designsystem.illustrations.drawIntroPaw
import com.example.animaunity_android_rust.core.designsystem.theme.AccentYellow
import com.example.animaunity_android_rust.core.designsystem.theme.AquaTop
import com.example.animaunity_android_rust.core.designsystem.theme.BrandGreen
import com.example.animaunity_android_rust.core.designsystem.theme.ForestGreen
import com.example.animaunity_android_rust.core.designsystem.theme.InkGreen
import com.example.animaunity_android_rust.core.designsystem.theme.Mint

/** Ilustrasi maskot kucing dokter hewan berjas putih + stetoskop di hero Vet Care. */
@Composable
internal fun VetDoctorCatMascot(modifier: Modifier = Modifier) {
    Canvas(modifier = modifier) {
        val w = size.width
        val h = size.height
        val furSlate = Color(0xFF3E5A54)
        val earInner = Color(0xFFF49CA8)
        val scrubTeal = Color(0xFF7AC5B4)
        val stroke = Stroke(width = 1.8.dp.toPx(), cap = StrokeCap.Round, join = StrokeJoin.Round)

        // Percikan kuning di kiri atas telinga
        drawLine(AccentYellow, Offset(w * 0.14f, h * 0.25f), Offset(w * 0.04f, h * 0.20f), 2.5.dp.toPx(), StrokeCap.Round)
        drawLine(AccentYellow, Offset(w * 0.19f, h * 0.18f), Offset(w * 0.14f, h * 0.09f), 2.5.dp.toPx(), StrokeCap.Round)

        // Jas dokter putih + kerah V biru-hijau
        val coat = Path().apply {
            moveTo(w * 0.24f, h * 0.92f)
            quadraticTo(w * 0.26f, h * 0.62f, w * 0.36f, h * 0.60f)
            lineTo(w * 0.76f, h * 0.60f)
            quadraticTo(w * 0.86f, h * 0.62f, w * 0.88f, h * 0.92f)
            close()
        }
        drawPath(coat, Color.White)
        drawPath(coat, InkGreen, style = stroke)

        val collar = Path().apply {
            moveTo(w * 0.42f, h * 0.60f)
            lineTo(w * 0.56f, h * 0.78f)
            lineTo(w * 0.70f, h * 0.60f)
            close()
        }
        drawPath(collar, scrubTeal)
        drawPath(collar, InkGreen, style = stroke)

        // Lencana paw di saku jas kanan
        val badgeCenter = Offset(w * 0.73f, h * 0.76f)
        drawCircle(ForestGreen, 9.dp.toPx(), badgeCenter)
        drawCircle(Color.White, 9.dp.toPx(), badgeCenter, style = Stroke(1.2.dp.toPx()))
        drawIntroPaw(badgeCenter.x, badgeCenter.y, 11.dp.toPx(), Color.White)

        // Stetoskop melingkari leher + diafragma bulat di kiri
        val stethTube = Path().apply {
            moveTo(w * 0.42f, h * 0.60f)
            quadraticTo(w * 0.36f, h * 0.74f, w * 0.28f, h * 0.82f)
            moveTo(w * 0.68f, h * 0.60f)
            quadraticTo(w * 0.70f, h * 0.72f, w * 0.58f, h * 0.76f)
        }
        drawPath(stethTube, InkGreen, style = Stroke(width = 2.4.dp.toPx(), cap = StrokeCap.Round))
        drawCircle(Color(0xFF9BB0B8), 9.dp.toPx(), Offset(w * 0.26f, h * 0.85f))
        drawCircle(InkGreen, 9.dp.toPx(), Offset(w * 0.26f, h * 0.85f), style = stroke)
        drawCircle(Color.White, 4.dp.toPx(), Offset(w * 0.26f, h * 0.85f))

        // Kepala kucing
        val cx = w * 0.56f
        val cy = h * 0.39f
        val rx = w * 0.29f
        val ry = h * 0.23f

        val leftEar = Path().apply {
            moveTo(cx - rx * 0.84f, cy - ry * 0.32f)
            lineTo(cx - rx * 0.72f, cy - ry * 1.44f)
            lineTo(cx - rx * 0.14f, cy - ry * 0.84f)
            close()
        }
        val rightEar = Path().apply {
            moveTo(cx + rx * 0.84f, cy - ry * 0.32f)
            lineTo(cx + rx * 0.72f, cy - ry * 1.44f)
            lineTo(cx + rx * 0.14f, cy - ry * 0.84f)
            close()
        }
        drawPath(leftEar, furSlate)
        drawPath(rightEar, furSlate)
        drawPath(leftEar, InkGreen, style = stroke)
        drawPath(rightEar, InkGreen, style = stroke)

        val leftEarInner = Path().apply {
            moveTo(cx - rx * 0.70f, cy - ry * 0.48f)
            lineTo(cx - rx * 0.62f, cy - ry * 1.18f)
            lineTo(cx - rx * 0.28f, cy - ry * 0.82f)
            close()
        }
        val rightEarInner = Path().apply {
            moveTo(cx + rx * 0.70f, cy - ry * 0.48f)
            lineTo(cx + rx * 0.62f, cy - ry * 1.18f)
            lineTo(cx + rx * 0.28f, cy - ry * 0.82f)
            close()
        }
        drawPath(leftEarInner, earInner)
        drawPath(rightEarInner, earInner)

        drawOval(Color.White, Offset(cx - rx, cy - ry), Size(rx * 2f, ry * 2f))
        drawArc(
            color = furSlate,
            startAngle = 185f,
            sweepAngle = 170f,
            useCenter = true,
            topLeft = Offset(cx - rx * 0.98f, cy - ry * 0.98f),
            size = Size(rx * 1.96f, ry * 1.32f)
        )
        val blaze = Path().apply {
            moveTo(cx, cy - ry * 0.14f)
            lineTo(cx - rx * 0.24f, cy + ry * 0.22f)
            lineTo(cx + rx * 0.24f, cy + ry * 0.22f)
            close()
        }
        drawPath(blaze, Color.White)
        drawOval(InkGreen, Offset(cx - rx, cy - ry), Size(rx * 2f, ry * 2f), style = stroke)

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

        drawCircle(InkGreen, 2.2.dp.toPx(), Offset(cx, cy + ry * 0.18f))
        val mouth = Path().apply {
            moveTo(cx - rx * 0.18f, cy + ry * 0.32f)
            quadraticTo(cx, cy + ry * 0.46f, cx, cy + ry * 0.26f)
            quadraticTo(cx, cy + ry * 0.46f, cx + rx * 0.18f, cy + ry * 0.32f)
        }
        drawPath(mouth, InkGreen, style = stroke)
    }
}

/** Ilustrasi gedung klinik hewan 2D untuk kartu Klinik Mitra Terdekat. */
@Composable
internal fun ClinicBuildingIllustration(
    variant: Int,
    modifier: Modifier = Modifier
) {
    Canvas(modifier = modifier) {
        val w = size.width
        val h = size.height

        // Langit pastel & awan
        drawRect(
            brush = Brush.verticalGradient(
                colors = listOf(AquaTop.copy(alpha = 0.55f), Mint)
            )
        )
        drawCircle(Color.White.copy(alpha = 0.75f), w * 0.12f, Offset(w * 0.22f, h * 0.22f))
        drawCircle(Color.White.copy(alpha = 0.75f), w * 0.10f, Offset(w * 0.31f, h * 0.24f))
        drawCircle(Color.White.copy(alpha = 0.75f), w * 0.11f, Offset(w * 0.78f, h * 0.20f))

        // Semak & jalan di bawah
        drawCircle(BrandGreen.copy(alpha = 0.55f), w * 0.14f, Offset(w * 0.14f, h * 0.82f))
        drawCircle(BrandGreen.copy(alpha = 0.55f), w * 0.14f, Offset(w * 0.86f, h * 0.82f))
        drawRect(
            color = Color(0xFFD5E2DC),
            topLeft = Offset(0f, h * 0.86f),
            size = Size(w, h * 0.14f)
        )

        // Sayap bangunan samping
        drawRoundRect(
            color = Color(0xFFE6F0EC),
            topLeft = Offset(w * 0.14f, h * 0.50f),
            size = Size(w * 0.72f, h * 0.36f),
            cornerRadius = CornerRadius(3.dp.toPx())
        )

        // Blok utama gedung tengah
        drawRoundRect(
            color = Color(0xFFF6FAF8),
            topLeft = Offset(w * 0.28f, h * 0.34f),
            size = Size(w * 0.44f, h * 0.52f),
            cornerRadius = CornerRadius(4.dp.toPx())
        )

        // Atap hijau gelap
        val roof = Path().apply {
            moveTo(w * 0.24f, h * 0.36f)
            lineTo(w * 0.50f, h * 0.22f)
            lineTo(w * 0.76f, h * 0.36f)
            close()
        }
        drawPath(roof, ForestGreen)

        // Emblem medali putih di fasad atas (paw atau tanda +)
        val emblemCenter = Offset(w * 0.50f, h * 0.47f)
        drawCircle(Mint, w * 0.11f, emblemCenter)
        if (variant % 2 == 0) {
            drawIntroPaw(emblemCenter.x, emblemCenter.y, w * 0.13f, InkGreen)
        } else {
            drawRect(
                color = ForestGreen,
                topLeft = Offset(emblemCenter.x - 2.dp.toPx(), emblemCenter.y - 6.dp.toPx()),
                size = Size(4.dp.toPx(), 12.dp.toPx())
            )
            drawRect(
                color = ForestGreen,
                topLeft = Offset(emblemCenter.x - 6.dp.toPx(), emblemCenter.y - 2.dp.toPx()),
                size = Size(12.dp.toPx(), 4.dp.toPx())
            )
        }

        // Jendela samping & pintu masuk kaca
        drawRect(AquaTop, Offset(w * 0.18f, h * 0.58f), Size(w * 0.07f, h * 0.11f))
        drawRect(AquaTop, Offset(w * 0.75f, h * 0.58f), Size(w * 0.07f, h * 0.11f))
        drawRoundRect(
            color = InkGreen.copy(alpha = 0.75f),
            topLeft = Offset(w * 0.41f, h * 0.64f),
            size = Size(w * 0.18f, h * 0.22f),
            cornerRadius = CornerRadius(2.dp.toPx())
        )
    }
}

/** Ikon layanan Vet Care: 0 = Plus medis, 1 = Kalender vaksin, 2 = Gedung klinik. */
@Composable
internal fun VetServiceGlyph(
    index: Int,
    tint: Color,
    size: Dp = 22.dp
) {
    Canvas(modifier = Modifier.size(size)) {
        val u = this.size.width / 24f
        val stroke = Stroke(width = 2.0f * u, cap = StrokeCap.Round, join = StrokeJoin.Round)

        when (index) {
            0 -> {
                // Ikon Plus medis dengan outline
                val plus = Path().apply {
                    moveTo(10f * u, 4f * u); lineTo(14f * u, 4f * u); lineTo(14f * u, 10f * u)
                    lineTo(20f * u, 10f * u); lineTo(20f * u, 14f * u); lineTo(14f * u, 14f * u)
                    lineTo(14f * u, 20f * u); lineTo(10f * u, 20f * u); lineTo(10f * u, 14f * u)
                    lineTo(4f * u, 14f * u); lineTo(4f * u, 10f * u); lineTo(10f * u, 10f * u)
                    close()
                }
                drawPath(plus, tint, style = stroke)
            }
            1 -> {
                // Ikon Kalender imunisasi
                drawRoundRect(
                    color = tint,
                    topLeft = Offset(4f * u, 6f * u),
                    size = Size(16f * u, 14f * u),
                    cornerRadius = CornerRadius(3f * u),
                    style = stroke
                )
                drawLine(tint, Offset(4f * u, 10.5f * u), Offset(20f * u, 10.5f * u), stroke.width)
                drawLine(tint, Offset(8.5f * u, 4f * u), Offset(8.5f * u, 7.5f * u), stroke.width, StrokeCap.Round)
                drawLine(tint, Offset(15.5f * u, 4f * u), Offset(15.5f * u, 7.5f * u), stroke.width, StrokeCap.Round)
                drawLine(tint, Offset(9f * u, 15f * u), Offset(15f * u, 15f * u), stroke.width, StrokeCap.Round)
            }
            else -> {
                // Ikon Gedung klinik / rekam medis
                drawRoundRect(
                    color = tint,
                    topLeft = Offset(5f * u, 5f * u),
                    size = Size(14f * u, 15f * u),
                    cornerRadius = CornerRadius(2.5f * u),
                    style = stroke
                )
                drawLine(tint, Offset(12f * u, 8.5f * u), Offset(12f * u, 13.5f * u), stroke.width, StrokeCap.Round)
                drawLine(tint, Offset(9.5f * u, 11f * u), Offset(14.5f * u, 11f * u), stroke.width, StrokeCap.Round)
                drawLine(tint, Offset(10f * u, 20f * u), Offset(10f * u, 16.5f * u), stroke.width, StrokeCap.Round)
                drawLine(tint, Offset(14f * u, 20f * u), Offset(14f * u, 16.5f * u), stroke.width, StrokeCap.Round)
            }
        }
    }
}
