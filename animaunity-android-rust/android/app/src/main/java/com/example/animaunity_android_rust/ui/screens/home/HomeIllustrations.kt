package com.example.animaunity_android_rust.ui.screens.home

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.Image
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.material3.MaterialTheme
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
import androidx.compose.ui.graphics.drawscope.DrawScope
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.drawscope.rotate
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.animaunity_android_rust.R
import com.example.animaunity_android_rust.core.designsystem.illustrations.drawIntroHeart
import com.example.animaunity_android_rust.core.designsystem.illustrations.drawIntroPaw
import com.example.animaunity_android_rust.core.designsystem.theme.AccentLavender
import com.example.animaunity_android_rust.core.designsystem.theme.AccentPink
import com.example.animaunity_android_rust.core.designsystem.theme.AccentYellow
import com.example.animaunity_android_rust.core.designsystem.theme.AquaBottom
import com.example.animaunity_android_rust.core.designsystem.theme.AquaTop
import com.example.animaunity_android_rust.core.designsystem.theme.BrandGreen
import com.example.animaunity_android_rust.core.designsystem.theme.CreamTop
import com.example.animaunity_android_rust.core.designsystem.theme.ForestGreen
import com.example.animaunity_android_rust.core.designsystem.theme.InfoBlue
import com.example.animaunity_android_rust.core.designsystem.theme.InkGreen
import com.example.animaunity_android_rust.core.designsystem.theme.Mint
import com.example.animaunity_android_rust.core.designsystem.theme.SuccessGreen
import com.example.animaunity_android_rust.core.designsystem.theme.WarningAmber

// Palet karakter maskot konsisten dengan OnboardingArt.kt
private val MascotMint = Color(0xFFC5E8D2)
private val MascotMintDeep = Color(0xFFB2DFC2)
private val MascotWhite = Color(0xFFFFFFFF)
private val MascotInk = Color(0xFF0B3D2E)
private val MascotIris = Color(0xFF2E8B6A)

/** Logo header identik dengan OnboardingScreen.kt (ic_logo_mark + Anima Unity®). */
@Composable
internal fun AnimaBrandMark(
    textColor: Color,
    modifier: Modifier = Modifier
) {
    Row(
        modifier = modifier,
        verticalAlignment = Alignment.CenterVertically
    ) {
        Image(
            painter = painterResource(R.drawable.ic_logo_mark),
            contentDescription = "Anima Unity",
            modifier = Modifier.size(width = 29.dp, height = 30.dp)
        )

        Spacer(Modifier.width(7.dp))

        Text(
            text = "Anima\nUnity®",
            style = MaterialTheme.typography.titleSmall,
            fontWeight = FontWeight.Bold,
            lineHeight = 15.sp,
            color = textColor
        )
    }
}

/** Latar awan lembut, dedaunan, dan bunga kecil di tepi hero Home. */
@Composable
internal fun HeroBotanicalBackdrop(modifier: Modifier = Modifier) {
    Canvas(modifier = modifier) {
        val w = size.width
        val h = size.height

        // Awan lembut di bagian atas
        drawCircle(color = Color.White.copy(alpha = 0.55f), radius = w * 0.16f, center = Offset(w * 0.42f, h * 0.24f))
        drawCircle(color = Color.White.copy(alpha = 0.65f), radius = w * 0.20f, center = Offset(w * 0.58f, h * 0.20f))
        drawCircle(color = Color.White.copy(alpha = 0.50f), radius = w * 0.14f, center = Offset(w * 0.72f, h * 0.28f))

        // Daun kiri
        rotate(degrees = -24f, pivot = Offset(0f, h * 0.55f)) {
            drawOval(
                color = BrandGreen.copy(alpha = 0.32f),
                topLeft = Offset(-w * 0.08f, h * 0.34f),
                size = Size(w * 0.16f, h * 0.42f)
            )
        }
        rotate(degrees = 28f, pivot = Offset(w * 0.04f, h * 0.72f)) {
            drawOval(
                color = ForestGreen.copy(alpha = 0.28f),
                topLeft = Offset(-w * 0.05f, h * 0.56f),
                size = Size(w * 0.15f, h * 0.32f)
            )
        }

        // Daun kanan
        rotate(degrees = 24f, pivot = Offset(w, h * 0.55f)) {
            drawOval(
                color = BrandGreen.copy(alpha = 0.30f),
                topLeft = Offset(w * 0.92f, h * 0.34f),
                size = Size(w * 0.16f, h * 0.42f)
            )
        }

        // Bunga kecil di sudut kiri & kanan bawah hero
        drawMiniBlossom(Offset(w * 0.03f, h * 0.80f), 10.dp.toPx(), AccentPink, AccentYellow)
        drawMiniBlossom(Offset(w * 0.96f, h * 0.79f), 10.dp.toPx(), AccentPink, AccentYellow)
    }
}

/** Maskot kucing mint dengan kalung tag "A", tanda seru kuning, dan rumah kecil di latar belakang. */
@Composable
internal fun HeroWelcomeCatMascot(modifier: Modifier = Modifier) {
    Canvas(modifier = modifier) {
        val w = size.width
        val h = size.height
        val cx = w * 0.54f
        val cy = h * 0.46f
        val headRx = w * 0.32f
        val headRy = h * 0.26f
        val outline = Stroke(width = 1.8.dp.toPx(), cap = StrokeCap.Round, join = StrokeJoin.Round)

        // Rumah kecil pastel di latar kanan & kiri bawah maskot
        drawMiniPetHouse(
            left = w * 0.02f,
            top = h * 0.62f,
            width = w * 0.28f,
            height = h * 0.34f,
            wallColor = CreamTop,
            roofColor = WarningAmber
        )
        drawMiniPetHouse(
            left = w * 0.74f,
            top = h * 0.52f,
            width = w * 0.26f,
            height = h * 0.44f,
            wallColor = CreamTop,
            roofColor = AccentPink
        )

        // Dua tanda seru kuning di kiri atas kepala maskot
        rotate(degrees = -16f, pivot = Offset(cx - headRx * 0.85f, cy - headRy * 1.15f)) {
            drawRoundRect(
                color = AccentYellow,
                topLeft = Offset(cx - headRx * 0.96f, cy - headRy * 1.55f),
                size = Size(5.dp.toPx(), 15.dp.toPx()),
                cornerRadius = CornerRadius(3.dp.toPx())
            )
            drawCircle(
                color = AccentYellow,
                radius = 2.6.dp.toPx(),
                center = Offset(cx - headRx * 0.96f + 2.5.dp.toPx(), cy - headRy * 1.55f + 19.dp.toPx())
            )
        }
        rotate(degrees = -4f, pivot = Offset(cx - headRx * 0.52f, cy - headRy * 1.35f)) {
            drawRoundRect(
                color = AccentYellow,
                topLeft = Offset(cx - headRx * 0.62f, cy - headRy * 1.72f),
                size = Size(5.dp.toPx(), 13.dp.toPx()),
                cornerRadius = CornerRadius(3.dp.toPx())
            )
        }

        // Badan & bahu maskot
        drawOval(
            color = MascotMintDeep,
            topLeft = Offset(cx - headRx * 0.78f, cy + headRy * 0.68f),
            size = Size(headRx * 1.56f, headRy * 1.15f)
        )
        drawOval(
            color = MascotWhite,
            topLeft = Offset(cx - headRx * 0.44f, cy + headRy * 0.86f),
            size = Size(headRx * 0.88f, headRy * 0.85f)
        )

        // Telinga
        drawCatEar(
            tip = Offset(cx - headRx * 0.76f, cy - headRy * 1.44f),
            baseLeft = Offset(cx - headRx * 0.90f, cy - headRy * 0.42f),
            baseRight = Offset(cx - headRx * 0.22f, cy - headRy * 0.82f),
            outerColor = MascotMint,
            innerColor = AccentPink
        )
        drawCatEar(
            tip = Offset(cx + headRx * 0.76f, cy - headRy * 1.44f),
            baseLeft = Offset(cx + headRx * 0.22f, cy - headRy * 0.82f),
            baseRight = Offset(cx + headRx * 0.90f, cy - headRy * 0.42f),
            outerColor = MascotMint,
            innerColor = AccentPink
        )

        // Kepala & moncong putih
        drawOval(
            color = MascotMint,
            topLeft = Offset(cx - headRx, cy - headRy),
            size = Size(headRx * 2f, headRy * 2f)
        )
        drawOval(
            color = MascotInk,
            topLeft = Offset(cx - headRx, cy - headRy),
            size = Size(headRx * 2f, headRy * 2f),
            style = outline
        )
        drawOval(
            color = MascotWhite,
            topLeft = Offset(cx - headRx * 0.52f, cy + headRy * 0.04f),
            size = Size(headRx * 1.04f, headRy * 0.66f)
        )

        // Mata emerald berbinar
        val eyeR = headRx * 0.20f
        listOf(cx - headRx * 0.36f, cx + headRx * 0.36f).forEach { ex ->
            val ey = cy - headRy * 0.05f
            drawCircle(color = MascotInk, radius = eyeR, center = Offset(ex, ey))
            drawCircle(color = MascotIris, radius = eyeR * 0.58f, center = Offset(ex, ey + eyeR * 0.16f))
            drawCircle(color = Color.White, radius = eyeR * 0.34f, center = Offset(ex + eyeR * 0.32f, ey - eyeR * 0.32f))
            drawCircle(color = Color.White.copy(alpha = 0.9f), radius = eyeR * 0.16f, center = Offset(ex - eyeR * 0.28f, ey + eyeR * 0.34f))
        }

        // Pipi, hidung & mulut ceria
        drawCircle(color = AccentPink.copy(alpha = 0.55f), radius = headRx * 0.13f, center = Offset(cx - headRx * 0.64f, cy + headRy * 0.22f))
        drawCircle(color = AccentPink.copy(alpha = 0.55f), radius = headRx * 0.13f, center = Offset(cx + headRx * 0.64f, cy + headRy * 0.22f))
        val nose = Path().apply {
            moveTo(cx - headRx * 0.08f, cy + headRy * 0.16f)
            lineTo(cx + headRx * 0.08f, cy + headRy * 0.16f)
            lineTo(cx, cy + headRy * 0.28f)
            close()
        }
        drawPath(nose, AccentPink)
        val mouth = Path().apply {
            moveTo(cx - headRx * 0.16f, cy + headRy * 0.30f)
            quadraticTo(cx, cy + headRy * 0.58f, cx + headRx * 0.16f, cy + headRy * 0.30f)
            close()
        }
        drawPath(mouth, AccentPink)
        drawPath(mouth, MascotInk, style = Stroke(width = 1.4.dp.toPx(), join = StrokeJoin.Round))

        // Kalung & tag "A" khas OnboardingArt
        drawRoundRect(
            color = MascotInk,
            topLeft = Offset(cx - headRx * 0.48f, cy + headRy * 0.86f),
            size = Size(headRx * 0.96f, headRy * 0.16f),
            cornerRadius = CornerRadius(3.dp.toPx())
        )
        val tagW = headRx * 0.34f
        val tagH = headRy * 0.38f
        val tagLeft = cx - tagW / 2f
        val tagTop = cy + headRy * 0.94f
        drawRoundRect(
            color = Mint,
            topLeft = Offset(tagLeft, tagTop),
            size = Size(tagW, tagH),
            cornerRadius = CornerRadius(3.dp.toPx())
        )
        drawRoundRect(
            color = MascotInk,
            topLeft = Offset(tagLeft, tagTop),
            size = Size(tagW, tagH),
            cornerRadius = CornerRadius(3.dp.toPx()),
            style = Stroke(width = 1.4.dp.toPx())
        )
        val letterA = Path().apply {
            moveTo(cx - tagW * 0.22f, tagTop + tagH * 0.78f)
            lineTo(cx, tagTop + tagH * 0.22f)
            lineTo(cx + tagW * 0.22f, tagTop + tagH * 0.78f)
        }
        drawPath(letterA, MascotInk, style = Stroke(width = 1.4.dp.toPx(), cap = StrokeCap.Round, join = StrokeJoin.Round))
    }
}

/** Ikon 3D-style pastel untuk 6 kartu Fitur Utama. */
@Composable
internal fun FeatureTileIllustration(
    featureKey: String,
    modifier: Modifier = Modifier
) {
    Canvas(modifier = modifier) {
        val w = size.width
        val h = size.height
        val cx = w / 2f
        val cy = h / 2f

        when (featureKey) {
            "adopt" -> {
                // Rumah hijau dengan wajah anak kucing oranye
                val roof = Path().apply {
                    moveTo(cx, h * 0.14f)
                    lineTo(w * 0.14f, h * 0.48f)
                    lineTo(w * 0.86f, h * 0.48f)
                    close()
                }
                drawPath(roof, BrandGreen)
                drawRoundRect(
                    color = AquaBottom,
                    topLeft = Offset(w * 0.22f, h * 0.44f),
                    size = Size(w * 0.56f, h * 0.44f),
                    cornerRadius = CornerRadius(6.dp.toPx())
                )
                drawCircle(color = WarningAmber, radius = w * 0.18f, center = Offset(cx, h * 0.66f))
                drawCircle(color = MascotInk, radius = 1.8.dp.toPx(), center = Offset(cx - 4.dp.toPx(), h * 0.64f))
                drawCircle(color = MascotInk, radius = 1.8.dp.toPx(), center = Offset(cx + 4.dp.toPx(), h * 0.64f))
            }

            "consult" -> {
                // Kalender pink + stetoskop ungu
                drawRoundRect(
                    color = AccentPink,
                    topLeft = Offset(w * 0.16f, h * 0.22f),
                    size = Size(w * 0.56f, h * 0.58f),
                    cornerRadius = CornerRadius(6.dp.toPx())
                )
                drawRoundRect(
                    color = Color.White,
                    topLeft = Offset(w * 0.22f, h * 0.36f),
                    size = Size(w * 0.44f, h * 0.38f),
                    cornerRadius = CornerRadius(4.dp.toPx())
                )
                drawCircle(
                    color = AccentLavender,
                    radius = w * 0.14f,
                    center = Offset(w * 0.72f, h * 0.66f),
                    style = Stroke(width = 2.5.dp.toPx())
                )
            }

            "medical" -> {
                // Papan rekam medis biru + lencana hati merah muda
                drawRoundRect(
                    color = InfoBlue,
                    topLeft = Offset(w * 0.20f, h * 0.18f),
                    size = Size(w * 0.52f, h * 0.66f),
                    cornerRadius = CornerRadius(6.dp.toPx())
                )
                drawRoundRect(
                    color = Color.White,
                    topLeft = Offset(w * 0.26f, h * 0.28f),
                    size = Size(w * 0.40f, h * 0.48f),
                    cornerRadius = CornerRadius(4.dp.toPx())
                )
                drawIntroHeart(w * 0.72f, h * 0.66f, 15.dp.toPx(), AccentPink)
            }

            "donate" -> {
                // Tangan menadah hati hangat
                drawIntroHeart(cx, h * 0.38f, 18.dp.toPx(), AccentPink)
                drawRoundRect(
                    color = WarningAmber,
                    topLeft = Offset(w * 0.18f, h * 0.62f),
                    size = Size(w * 0.64f, h * 0.18f),
                    cornerRadius = CornerRadius(8.dp.toPx())
                )
            }

            "community" -> {
                // Tiga siluet anggota komunitas ungu-lavender
                drawCircle(color = AccentLavender, radius = w * 0.13f, center = Offset(w * 0.28f, h * 0.40f))
                drawCircle(color = AccentLavender, radius = w * 0.13f, center = Offset(w * 0.72f, h * 0.40f))
                drawCircle(color = InfoBlue, radius = w * 0.16f, center = Offset(cx, h * 0.36f))
                drawRoundRect(
                    color = InfoBlue,
                    topLeft = Offset(w * 0.24f, h * 0.56f),
                    size = Size(w * 0.52f, h * 0.26f),
                    cornerRadius = CornerRadius(10.dp.toPx())
                )
            }

            else -> {
                // Pin lokasi klinik dengan ikon paw
                drawRoundRect(
                    color = Mint,
                    topLeft = Offset(w * 0.16f, h * 0.54f),
                    size = Size(w * 0.68f, h * 0.28f),
                    cornerRadius = CornerRadius(6.dp.toPx())
                )
                drawCircle(color = BrandGreen, radius = w * 0.22f, center = Offset(cx, h * 0.40f))
                drawIntroPaw(cx, h * 0.40f, 12.dp.toPx(), Color.White)
            }
        }
    }
}

/** Potret karakter hewan bulat/kotak untuk kartu Ringkasan Hewan & Rekomendasi Adopsi. */
@Composable
internal fun CutePetPortrait(
    kind: String,
    accent: Color,
    modifier: Modifier = Modifier
) {
    Canvas(modifier = modifier) {
        val w = size.width
        val h = size.height
        val cx = w / 2f
        val cy = h * 0.55f
        val r = size.minDimension * 0.33f

        drawRect(
            brush = Brush.verticalGradient(
                colors = listOf(accent.copy(alpha = 0.35f), CreamTop)
            )
        )

        val isDog = kind.contains("anjing", ignoreCase = true)
        val isRabbit = kind.contains("kelinci", ignoreCase = true)

        if (isRabbit) {
            drawRoundRect(
                color = MascotWhite,
                topLeft = Offset(cx - r * 0.60f, cy - r * 1.70f),
                size = Size(r * 0.40f, r * 1.05f),
                cornerRadius = CornerRadius(10.dp.toPx())
            )
            drawRoundRect(
                color = MascotWhite,
                topLeft = Offset(cx + r * 0.20f, cy - r * 1.70f),
                size = Size(r * 0.40f, r * 1.05f),
                cornerRadius = CornerRadius(10.dp.toPx())
            )
        } else if (isDog) {
            drawOval(
                color = WarningAmber,
                topLeft = Offset(cx - r * 1.12f, cy - r * 0.52f),
                size = Size(r * 0.52f, r * 1.02f)
            )
            drawOval(
                color = WarningAmber,
                topLeft = Offset(cx + r * 0.60f, cy - r * 0.52f),
                size = Size(r * 0.52f, r * 1.02f)
            )
        } else {
            drawCatEar(
                tip = Offset(cx - r * 0.74f, cy - r * 1.36f),
                baseLeft = Offset(cx - r * 0.90f, cy - r * 0.38f),
                baseRight = Offset(cx - r * 0.22f, cy - r * 0.76f),
                outerColor = WarningAmber.copy(alpha = 0.85f),
                innerColor = AccentPink
            )
            drawCatEar(
                tip = Offset(cx + r * 0.74f, cy - r * 1.36f),
                baseLeft = Offset(cx + r * 0.22f, cy - r * 0.76f),
                baseRight = Offset(cx + r * 0.90f, cy - r * 0.38f),
                outerColor = WarningAmber.copy(alpha = 0.85f),
                innerColor = AccentPink
            )
        }

        val headColor = if (isDog) CreamTop else MascotWhite
        drawCircle(color = headColor, radius = r, center = Offset(cx, cy))
        if (!isDog && !isRabbit) {
            drawArc(
                color = WarningAmber.copy(alpha = 0.75f),
                startAngle = 195f,
                sweepAngle = 150f,
                useCenter = true,
                topLeft = Offset(cx - r * 0.96f, cy - r * 0.96f),
                size = Size(r * 1.92f, r * 1.25f)
            )
        }
        drawCircle(color = MascotInk, radius = r, center = Offset(cx, cy), style = Stroke(1.4.dp.toPx()))

        // Mata
        listOf(cx - r * 0.36f, cx + r * 0.36f).forEach { ex ->
            drawCircle(color = MascotInk, radius = r * 0.16f, center = Offset(ex, cy - r * 0.04f))
            drawCircle(color = Color.White, radius = r * 0.06f, center = Offset(ex + r * 0.05f, cy - r * 0.10f))
        }

        // Hidung & senyum
        drawCircle(color = AccentPink, radius = 2.2.dp.toPx(), center = Offset(cx, cy + r * 0.18f))
        val smile = Path().apply {
            moveTo(cx - r * 0.18f, cy + r * 0.30f)
            quadraticTo(cx, cy + r * 0.48f, cx + r * 0.18f, cy + r * 0.30f)
        }
        drawPath(smile, MascotInk, style = Stroke(1.4.dp.toPx(), cap = StrokeCap.Round))
    }
}

/** Ilustrasi kucing mint tidur tenang dengan stetoskop untuk banner Jadwal Berikutnya. */
@Composable
internal fun SleepingVetCatIllustration(modifier: Modifier = Modifier) {
    Canvas(modifier = modifier) {
        val w = size.width
        val h = size.height
        val cx = w * 0.56f
        val cy = h * 0.56f
        val rx = w * 0.34f
        val ry = h * 0.28f

        // Hati outline merah muda di kiri atas kucing
        drawIntroHeart(w * 0.16f, h * 0.24f, 13.dp.toPx(), AccentPink)

        // Daun hijau di belakang
        drawOval(
            color = BrandGreen.copy(alpha = 0.45f),
            topLeft = Offset(cx - rx * 1.15f, cy - ry * 0.35f),
            size = Size(rx * 2.3f, ry * 1.35f)
        )

        // Telinga
        drawCatEar(
            tip = Offset(cx - rx * 0.72f, cy - ry * 1.35f),
            baseLeft = Offset(cx - rx * 0.86f, cy - ry * 0.38f),
            baseRight = Offset(cx - rx * 0.22f, cy - ry * 0.76f),
            outerColor = MascotMint,
            innerColor = AccentPink
        )
        drawCatEar(
            tip = Offset(cx + rx * 0.72f, cy - ry * 1.35f),
            baseLeft = Offset(cx + rx * 0.22f, cy - ry * 0.76f),
            baseRight = Offset(cx + rx * 0.86f, cy - ry * 0.38f),
            outerColor = MascotMint,
            innerColor = AccentPink
        )

        // Kepala kucing tertidur damai
        drawOval(color = MascotMint, topLeft = Offset(cx - rx, cy - ry), size = Size(rx * 2f, ry * 2f))
        drawOval(color = MascotInk, topLeft = Offset(cx - rx, cy - ry), size = Size(rx * 2f, ry * 2f), style = Stroke(1.5.dp.toPx()))

        // Mata terpejam tersenyum (^ ^)
        listOf(cx - rx * 0.36f, cx + rx * 0.36f).forEach { ex ->
            val eye = Path().apply {
                moveTo(ex - rx * 0.16f, cy - ry * 0.04f)
                quadraticTo(ex, cy - ry * 0.26f, ex + rx * 0.16f, cy - ry * 0.04f)
            }
            drawPath(eye, MascotInk, style = Stroke(1.8.dp.toPx(), cap = StrokeCap.Round))
        }

        // Stetoskop kecil di depan
        drawCircle(
            color = ForestGreen,
            radius = 7.dp.toPx(),
            center = Offset(cx - rx * 0.65f, cy + ry * 0.62f),
            style = Stroke(2.dp.toPx())
        )
        drawCircle(color = AquaTop, radius = 3.5.dp.toPx(), center = Offset(cx - rx * 0.65f, cy + ry * 0.62f))
    }
}

/** Ilustrasi anak anjing dan kucing berpelukan untuk kartu PawHelp. */
@Composable
internal fun HuggingPetsIllustration(modifier: Modifier = Modifier) {
    Canvas(modifier = modifier) {
        val w = size.width
        val h = size.height

        // Kucing abu-mint di kiri bawah
        val catCx = w * 0.36f
        val catCy = h * 0.66f
        val catR = size.minDimension * 0.25f
        drawCatEar(
            tip = Offset(catCx - catR * 0.7f, catCy - catR * 1.35f),
            baseLeft = Offset(catCx - catR * 0.85f, catCy - catR * 0.35f),
            baseRight = Offset(catCx - catR * 0.2f, catCy - catR * 0.7f),
            outerColor = MascotMintDeep,
            innerColor = AccentPink
        )
        drawCatEar(
            tip = Offset(catCx + catR * 0.7f, catCy - catR * 1.35f),
            baseLeft = Offset(catCx + catR * 0.2f, catCy - catR * 0.7f),
            baseRight = Offset(catCx + catR * 0.85f, catCy - catR * 0.35f),
            outerColor = MascotMintDeep,
            innerColor = AccentPink
        )
        drawCircle(color = MascotMint, radius = catR, center = Offset(catCx, catCy))
        drawCircle(color = MascotInk, radius = catR, center = Offset(catCx, catCy), style = Stroke(1.3.dp.toPx()))
        drawCircle(color = MascotInk, radius = 1.8.dp.toPx(), center = Offset(catCx - catR * 0.32f, catCy))
        drawCircle(color = MascotInk, radius = 1.8.dp.toPx(), center = Offset(catCx + catR * 0.32f, catCy))

        // Anak anjing golden di kanan atas
        val dogCx = w * 0.68f
        val dogCy = h * 0.44f
        val dogR = size.minDimension * 0.27f
        drawOval(
            color = WarningAmber,
            topLeft = Offset(dogCx - dogR * 1.15f, dogCy - dogR * 0.4f),
            size = Size(dogR * 0.5f, dogR * 0.95f)
        )
        drawOval(
            color = WarningAmber,
            topLeft = Offset(dogCx + dogR * 0.65f, dogCy - dogR * 0.4f),
            size = Size(dogR * 0.5f, dogR * 0.95f)
        )
        drawCircle(color = CreamTop, radius = dogR, center = Offset(dogCx, dogCy))
        drawCircle(color = MascotInk, radius = dogR, center = Offset(dogCx, dogCy), style = Stroke(1.3.dp.toPx()))
        drawCircle(color = MascotInk, radius = 2.dp.toPx(), center = Offset(dogCx - dogR * 0.32f, dogCy - dogR * 0.05f))
        drawCircle(color = MascotInk, radius = 2.dp.toPx(), center = Offset(dogCx + dogR * 0.32f, dogCy - dogR * 0.05f))
        drawCircle(color = MascotInk, radius = 2.6.dp.toPx(), center = Offset(dogCx, dogCy + dogR * 0.22f))
    }
}

private fun DrawScope.drawMiniBlossom(center: Offset, radius: Float, petalColor: Color, coreColor: Color) {
    val offsets = listOf(
        Offset(-radius * 0.45f, 0f),
        Offset(radius * 0.45f, 0f),
        Offset(0f, -radius * 0.45f),
        Offset(0f, radius * 0.45f)
    )
    offsets.forEach { d ->
        drawCircle(color = petalColor, radius = radius * 0.42f, center = center + d)
    }
    drawCircle(color = coreColor, radius = radius * 0.28f, center = center)
}

private fun DrawScope.drawMiniPetHouse(
    left: Float,
    top: Float,
    width: Float,
    height: Float,
    wallColor: Color,
    roofColor: Color
) {
    val roofH = height * 0.42f
    val roof = Path().apply {
        moveTo(left + width / 2f, top)
        lineTo(left - width * 0.08f, top + roofH)
        lineTo(left + width * 1.08f, top + roofH)
        close()
    }
    drawPath(roof, roofColor)
    drawRoundRect(
        color = wallColor,
        topLeft = Offset(left, top + roofH * 0.92f),
        size = Size(width, height - roofH * 0.92f),
        cornerRadius = CornerRadius(4.dp.toPx())
    )
}

private fun DrawScope.drawCatEar(
    tip: Offset,
    baseLeft: Offset,
    baseRight: Offset,
    outerColor: Color,
    innerColor: Color
) {
    val outer = Path().apply {
        moveTo(tip.x, tip.y)
        lineTo(baseLeft.x, baseLeft.y)
        lineTo(baseRight.x, baseRight.y)
        close()
    }
    drawPath(outer, outerColor)
    drawPath(outer, MascotInk, style = Stroke(width = 1.5.dp.toPx(), join = StrokeJoin.Round))

    val inner = Path().apply {
        moveTo(tip.x * 0.72f + (baseLeft.x + baseRight.x) * 0.14f, tip.y * 0.72f + (baseLeft.y + baseRight.y) * 0.14f)
        lineTo(baseLeft.x * 0.75f + baseRight.x * 0.25f, baseLeft.y * 0.75f + baseRight.y * 0.25f)
        lineTo(baseRight.x * 0.75f + baseLeft.x * 0.25f, baseRight.y * 0.75f + baseLeft.y * 0.25f)
        close()
    }
    drawPath(inner, innerColor)
}
