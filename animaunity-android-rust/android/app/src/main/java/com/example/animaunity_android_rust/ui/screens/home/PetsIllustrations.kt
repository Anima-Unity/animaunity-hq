package com.example.animaunity_android_rust.ui.screens.home

import androidx.compose.foundation.Canvas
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
import androidx.compose.ui.graphics.drawscope.DrawScope
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.drawscope.rotate
import androidx.compose.ui.unit.dp
import com.example.animaunity_android_rust.core.designsystem.illustrations.drawIntroHeart
import com.example.animaunity_android_rust.core.designsystem.illustrations.drawIntroPaw
import com.example.animaunity_android_rust.core.designsystem.illustrations.drawIntroSparkle
import com.example.animaunity_android_rust.core.designsystem.theme.AccentPink
import com.example.animaunity_android_rust.core.designsystem.theme.AccentYellow
import com.example.animaunity_android_rust.core.designsystem.theme.AquaBottom
import com.example.animaunity_android_rust.core.designsystem.theme.AquaTop
import com.example.animaunity_android_rust.core.designsystem.theme.BrandGreen
import com.example.animaunity_android_rust.core.designsystem.theme.CreamTop
import com.example.animaunity_android_rust.core.designsystem.theme.ForestGreen
import com.example.animaunity_android_rust.core.designsystem.theme.InfoBlue
import com.example.animaunity_android_rust.core.designsystem.theme.Mint
import com.example.animaunity_android_rust.core.designsystem.theme.WarningAmber

private val PetMascotMint = Color(0xFFC5E8D2)
private val PetMascotWhite = Color(0xFFFFFFFF)
private val PetMascotInk = Color(0xFF0B3D2E)
private val PetMascotIris = Color(0xFF2E8B6A)

/** Maskot kucing mint mengintip di atas search bar pada layar utama Pets. */
@Composable
internal fun PeekingPetsMascot(modifier: Modifier = Modifier) {
    Canvas(modifier = modifier) {
        val w = size.width
        val h = size.height
        val cx = w * 0.54f
        val cy = h * 0.54f
        val headRx = w * 0.34f
        val headRy = h * 0.30f
        val outline = Stroke(width = 1.8.dp.toPx(), cap = StrokeCap.Round, join = StrokeJoin.Round)

        // Daun botani latar belakang
        rotate(degrees = -26f, pivot = Offset(cx - headRx * 0.85f, cy)) {
            drawOval(
                color = BrandGreen.copy(alpha = 0.45f),
                topLeft = Offset(cx - headRx * 1.32f, cy - headRy * 0.52f),
                size = Size(headRx * 0.88f, headRy * 0.54f)
            )
        }
        rotate(degrees = 24f, pivot = Offset(cx + headRx * 0.85f, cy - headRy * 0.1f)) {
            drawOval(
                color = ForestGreen.copy(alpha = 0.40f),
                topLeft = Offset(cx + headRx * 0.44f, cy - headRy * 0.62f),
                size = Size(headRx * 0.92f, headRy * 0.54f)
            )
        }

        // Telinga
        drawPetsCatEar(
            tip = Offset(cx - headRx * 0.76f, cy - headRy * 1.46f),
            baseLeft = Offset(cx - headRx * 0.90f, cy - headRy * 0.44f),
            baseRight = Offset(cx - headRx * 0.22f, cy - headRy * 0.82f),
            outerColor = PetMascotMint,
            innerColor = AccentPink
        )
        drawPetsCatEar(
            tip = Offset(cx + headRx * 0.76f, cy - headRy * 1.46f),
            baseLeft = Offset(cx + headRx * 0.22f, cy - headRy * 0.82f),
            baseRight = Offset(cx + headRx * 0.90f, cy - headRy * 0.44f),
            outerColor = PetMascotMint,
            innerColor = AccentPink
        )

        // Kepala & moncong putih
        drawOval(
            color = PetMascotMint,
            topLeft = Offset(cx - headRx, cy - headRy),
            size = Size(headRx * 2f, headRy * 2f)
        )
        drawOval(
            color = PetMascotInk,
            topLeft = Offset(cx - headRx, cy - headRy),
            size = Size(headRx * 2f, headRy * 2f),
            style = outline
        )
        drawOval(
            color = PetMascotWhite,
            topLeft = Offset(cx - headRx * 0.52f, cy + headRy * 0.04f),
            size = Size(headRx * 1.04f, headRy * 0.66f)
        )

        // Sepasang mata emerald
        val eyeR = headRx * 0.20f
        listOf(cx - headRx * 0.36f, cx + headRx * 0.36f).forEach { ex ->
            val ey = cy - headRy * 0.05f
            drawCircle(color = PetMascotInk, radius = eyeR, center = Offset(ex, ey))
            drawCircle(color = PetMascotIris, radius = eyeR * 0.58f, center = Offset(ex, ey + eyeR * 0.16f))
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
            moveTo(cx - headRx * 0.15f, cy + headRy * 0.30f)
            quadraticTo(cx, cy + headRy * 0.56f, cx + headRx * 0.15f, cy + headRy * 0.30f)
            close()
        }
        drawPath(mouth, AccentPink)
        drawPath(mouth, PetMascotInk, style = Stroke(width = 1.4.dp.toPx(), join = StrokeJoin.Round))

        // Kalung tag
        val tagW = headRx * 0.32f
        val tagH = headRy * 0.36f
        val tagLeft = cx - tagW / 2f
        val tagTop = cy + headRy * 0.78f
        drawRoundRect(
            color = Mint,
            topLeft = Offset(tagLeft, tagTop),
            size = Size(tagW, tagH),
            cornerRadius = CornerRadius(3.dp.toPx())
        )
        drawRoundRect(
            color = PetMascotInk,
            topLeft = Offset(tagLeft, tagTop),
            size = Size(tagW, tagH),
            cornerRadius = CornerRadius(3.dp.toPx()),
            style = Stroke(width = 1.4.dp.toPx())
        )

        // Dua cakar putih bertumpu di tepi bawah
        val pawRx = headRx * 0.23f
        val pawRy = headRy * 0.19f
        val pawY = cy + headRy * 0.92f
        listOf(cx - headRx * 0.52f, cx + headRx * 0.52f).forEach { px ->
            drawOval(
                color = PetMascotWhite,
                topLeft = Offset(px - pawRx, pawY - pawRy),
                size = Size(pawRx * 2f, pawRy * 2f)
            )
            drawOval(
                color = PetMascotInk,
                topLeft = Offset(px - pawRx, pawY - pawRy),
                size = Size(pawRx * 2f, pawRy * 2f),
                style = Stroke(width = 1.6.dp.toPx())
            )
        }
    }
}

/** Maskot kucing mengedip ceria untuk banner Pilih Kategori. */
@Composable
internal fun WinkingCategoryMascot(modifier: Modifier = Modifier) {
    Canvas(modifier = modifier) {
        val w = size.width
        val h = size.height
        val cx = w * 0.56f
        val cy = h * 0.56f
        val rx = w * 0.33f
        val ry = h * 0.29f

        rotate(degrees = -14f, pivot = Offset(cx - rx * 0.85f, cy - ry * 1.15f)) {
            drawRoundRect(
                color = AccentYellow,
                topLeft = Offset(cx - rx * 0.95f, cy - ry * 1.50f),
                size = Size(4.5.dp.toPx(), 13.dp.toPx()),
                cornerRadius = CornerRadius(3.dp.toPx())
            )
        }

        drawPetsCatEar(
            tip = Offset(cx - rx * 0.75f, cy - ry * 1.42f),
            baseLeft = Offset(cx - rx * 0.88f, cy - ry * 0.42f),
            baseRight = Offset(cx - rx * 0.22f, cy - ry * 0.80f),
            outerColor = PetMascotMint,
            innerColor = AccentPink
        )
        drawPetsCatEar(
            tip = Offset(cx + rx * 0.75f, cy - ry * 1.42f),
            baseLeft = Offset(cx + rx * 0.22f, cy - ry * 0.80f),
            baseRight = Offset(cx + rx * 0.88f, cy - ry * 0.42f),
            outerColor = PetMascotMint,
            innerColor = AccentPink
        )

        drawOval(color = PetMascotMint, topLeft = Offset(cx - rx, cy - ry), size = Size(rx * 2f, ry * 2f))
        drawOval(color = PetMascotInk, topLeft = Offset(cx - rx, cy - ry), size = Size(rx * 2f, ry * 2f), style = Stroke(1.6.dp.toPx()))
        drawOval(color = PetMascotWhite, topLeft = Offset(cx - rx * 0.50f, cy + ry * 0.04f), size = Size(rx * 1.00f, ry * 0.64f))

        // Mata kiri terbuka, mata kanan mengedip
        val leftEye = Offset(cx - rx * 0.36f, cy - ry * 0.05f)
        val eyeR = rx * 0.20f
        drawCircle(color = PetMascotInk, radius = eyeR, center = leftEye)
        drawCircle(color = PetMascotIris, radius = eyeR * 0.58f, center = Offset(leftEye.x, leftEye.y + eyeR * 0.16f))
        drawCircle(color = Color.White, radius = eyeR * 0.34f, center = Offset(leftEye.x + eyeR * 0.32f, leftEye.y - eyeR * 0.32f))

        val wink = Path().apply {
            moveTo(cx + rx * 0.18f, cy - ry * 0.04f)
            quadraticTo(cx + rx * 0.38f, cy - ry * 0.24f, cx + rx * 0.56f, cy - ry * 0.04f)
        }
        drawPath(wink, PetMascotInk, style = Stroke(2.2.dp.toPx(), cap = StrokeCap.Round))

        val mouth = Path().apply {
            moveTo(cx - rx * 0.14f, cy + ry * 0.28f)
            quadraticTo(cx, cy + ry * 0.54f, cx + rx * 0.14f, cy + ry * 0.28f)
            close()
        }
        drawPath(mouth, AccentPink)
        drawPath(mouth, PetMascotInk, style = Stroke(1.3.dp.toPx(), join = StrokeJoin.Round))
    }
}

/** Ilustrasi kucing mint tertidur pulas di atas dedaunan untuk Empty State Pets. */
@Composable
internal fun SleepingEmptyPetsIllustration(modifier: Modifier = Modifier) {
    Canvas(modifier = modifier) {
        val w = size.width
        val h = size.height
        val cx = w * 0.48f
        val cy = h * 0.56f
        val rx = w * 0.24f
        val ry = h * 0.24f

        // Latar dedaunan & jejak paw pastel
        drawCircle(color = BrandGreen.copy(alpha = 0.22f), radius = w * 0.32f, center = Offset(cx, cy))
        drawIntroPaw(w * 0.20f, h * 0.30f, 24.dp.toPx(), BrandGreen.copy(alpha = 0.30f))
        drawIntroPaw(w * 0.78f, h * 0.64f, 26.dp.toPx(), BrandGreen.copy(alpha = 0.45f))
        drawIntroSparkle(w * 0.74f, h * 0.24f, 16.dp.toPx(), AccentYellow)

        // Bantal daun hijau di bawah kucing
        drawOval(
            color = ForestGreen.copy(alpha = 0.55f),
            topLeft = Offset(cx - rx * 1.45f, cy - ry * 0.15f),
            size = Size(rx * 2.90f, ry * 1.25f)
        )

        // Telinga
        drawPetsCatEar(
            tip = Offset(cx - rx * 0.74f, cy - ry * 1.38f),
            baseLeft = Offset(cx - rx * 0.90f, cy - ry * 0.38f),
            baseRight = Offset(cx - rx * 0.22f, cy - ry * 0.78f),
            outerColor = PetMascotMint,
            innerColor = AccentPink
        )
        drawPetsCatEar(
            tip = Offset(cx + rx * 0.74f, cy - ry * 1.38f),
            baseLeft = Offset(cx + rx * 0.22f, cy - ry * 0.78f),
            baseRight = Offset(cx + rx * 0.90f, cy - ry * 0.38f),
            outerColor = PetMascotMint,
            innerColor = AccentPink
        )

        // Kepala kucing tertidur
        drawOval(color = PetMascotMint, topLeft = Offset(cx - rx, cy - ry), size = Size(rx * 2f, ry * 2f))
        drawOval(color = PetMascotInk, topLeft = Offset(cx - rx, cy - ry), size = Size(rx * 2f, ry * 2f), style = Stroke(1.8.dp.toPx()))
        drawOval(color = PetMascotWhite, topLeft = Offset(cx - rx * 0.50f, cy + ry * 0.04f), size = Size(rx * 1.00f, ry * 0.64f))

        // Mata terpejam (u u)
        listOf(cx - rx * 0.36f, cx + rx * 0.36f).forEach { ex ->
            val eye = Path().apply {
                moveTo(ex - rx * 0.18f, cy - ry * 0.06f)
                quadraticTo(ex, cy + ry * 0.12f, ex + rx * 0.18f, cy - ry * 0.06f)
            }
            drawPath(eye, PetMascotInk, style = Stroke(2.dp.toPx(), cap = StrokeCap.Round))
        }

        drawCircle(color = AccentPink, radius = 3.dp.toPx(), center = Offset(cx, cy + ry * 0.22f))
    }
}

/** Ilustrasi kamera & foto hewan untuk kotak Unggah Foto Hewan. */
@Composable
internal fun UploadCameraIllustration(modifier: Modifier = Modifier) {
    Canvas(modifier = modifier) {
        val w = size.width
        val h = size.height
        val cx = w / 2f
        val cy = h * 0.56f

        // Kartu foto kecil melayang di kiri & kanan
        rotate(degrees = -14f, pivot = Offset(w * 0.24f, h * 0.44f)) {
            drawRoundRect(
                color = Color.White,
                topLeft = Offset(w * 0.12f, h * 0.26f),
                size = Size(w * 0.22f, h * 0.34f),
                cornerRadius = CornerRadius(6.dp.toPx())
            )
            drawRoundRect(
                color = AquaTop,
                topLeft = Offset(w * 0.145f, h * 0.30f),
                size = Size(w * 0.17f, h * 0.20f),
                cornerRadius = CornerRadius(4.dp.toPx())
            )
        }
        rotate(degrees = 14f, pivot = Offset(w * 0.76f, h * 0.44f)) {
            drawRoundRect(
                color = Color.White,
                topLeft = Offset(w * 0.66f, h * 0.26f),
                size = Size(w * 0.22f, h * 0.34f),
                cornerRadius = CornerRadius(6.dp.toPx())
            )
            drawRoundRect(
                color = AccentYellow.copy(alpha = 0.7f),
                topLeft = Offset(w * 0.685f, h * 0.30f),
                size = Size(w * 0.17f, h * 0.20f),
                cornerRadius = CornerRadius(4.dp.toPx())
            )
        }

        // Badan kamera hijau utama
        val camW = w * 0.38f
        val camH = h * 0.44f
        drawRoundRect(
            color = BrandGreen,
            topLeft = Offset(cx - camW * 0.28f, cy - camH * 0.66f),
            size = Size(camW * 0.56f, camH * 0.24f),
            cornerRadius = CornerRadius(5.dp.toPx())
        )
        drawRoundRect(
            color = ForestGreen,
            topLeft = Offset(cx - camW / 2f, cy - camH / 2f),
            size = Size(camW, camH),
            cornerRadius = CornerRadius(10.dp.toPx())
        )
        drawCircle(color = Color.White, radius = camH * 0.32f, center = Offset(cx, cy))
        drawCircle(color = PetMascotInk, radius = camH * 0.22f, center = Offset(cx, cy))
        drawCircle(color = AquaBottom, radius = camH * 0.10f, center = Offset(cx + 3.dp.toPx(), cy - 3.dp.toPx()))
    }
}

/** Potret kategori hewan (Kucing, Anjing, Kelinci, Burung) untuk kartu Pilih Kategori. */
@Composable
internal fun CategoryPetPortrait(
    category: String,
    accent: Color,
    modifier: Modifier = Modifier
) {
    if (!category.equals("Burung", ignoreCase = true)) {
        CutePetPortrait(kind = category, accent = accent, modifier = modifier)
        return
    }

    Canvas(modifier = modifier) {
        val w = size.width
        val h = size.height
        val cx = w / 2f
        val cy = h * 0.56f
        val r = size.minDimension * 0.32f

        drawRect(
            brush = Brush.verticalGradient(
                colors = listOf(accent.copy(alpha = 0.35f), CreamTop)
            )
        )

        // Jambul burung
        drawOval(
            color = AccentYellow,
            topLeft = Offset(cx - r * 0.18f, cy - r * 1.38f),
            size = Size(r * 0.36f, r * 0.55f)
        )
        // Badan & kepala burung pastel
        drawCircle(color = AccentYellow, radius = r, center = Offset(cx, cy))
        drawCircle(color = PetMascotInk, radius = r, center = Offset(cx, cy), style = Stroke(1.4.dp.toPx()))

        // Mata & paruh oranye
        listOf(cx - r * 0.34f, cx + r * 0.34f).forEach { ex ->
            drawCircle(color = PetMascotInk, radius = r * 0.15f, center = Offset(ex, cy - r * 0.08f))
            drawCircle(color = Color.White, radius = r * 0.06f, center = Offset(ex + r * 0.04f, cy - r * 0.13f))
        }
        val beak = Path().apply {
            moveTo(cx - r * 0.16f, cy + r * 0.12f)
            lineTo(cx + r * 0.16f, cy + r * 0.12f)
            lineTo(cx, cy + r * 0.36f)
            close()
        }
        drawPath(beak, WarningAmber)
        drawPath(beak, PetMascotInk, style = Stroke(1.2.dp.toPx(), join = StrokeJoin.Round))
    }
}

/** Ilustrasi dokter hewan kucing mini untuk banner bawah Pets. */
@Composable
internal fun MiniVetDoctorIllustration(modifier: Modifier = Modifier) {
    Canvas(modifier = modifier) {
        val w = size.width
        val h = size.height
        val cx = w * 0.54f
        val cy = h * 0.44f
        val r = size.minDimension * 0.28f

        drawPetsCatEar(
            tip = Offset(cx - r * 0.72f, cy - r * 1.32f),
            baseLeft = Offset(cx - r * 0.86f, cy - r * 0.38f),
            baseRight = Offset(cx - r * 0.22f, cy - r * 0.74f),
            outerColor = WarningAmber.copy(alpha = 0.85f),
            innerColor = AccentPink
        )
        drawPetsCatEar(
            tip = Offset(cx + r * 0.72f, cy - r * 1.32f),
            baseLeft = Offset(cx + r * 0.22f, cy - r * 0.74f),
            baseRight = Offset(cx + r * 0.86f, cy - r * 0.38f),
            outerColor = WarningAmber.copy(alpha = 0.85f),
            innerColor = AccentPink
        )

        // Jas dokter putih di bagian bawah
        drawRoundRect(
            color = Color.White,
            topLeft = Offset(cx - r * 0.95f, cy + r * 0.72f),
            size = Size(r * 1.90f, r * 0.95f),
            cornerRadius = CornerRadius(8.dp.toPx())
        )
        drawCircle(
            color = InfoBlue,
            radius = 3.5.dp.toPx(),
            center = Offset(cx + r * 0.38f, cy + r * 1.15f)
        )

        drawCircle(color = CreamTop, radius = r, center = Offset(cx, cy))
        drawCircle(color = PetMascotInk, radius = r, center = Offset(cx, cy), style = Stroke(1.3.dp.toPx()))
        drawCircle(color = PetMascotInk, radius = 2.dp.toPx(), center = Offset(cx - r * 0.34f, cy))
        drawCircle(color = PetMascotInk, radius = 2.dp.toPx(), center = Offset(cx + r * 0.34f, cy))
        drawIntroHeart(w * 0.84f, h * 0.22f, 11.dp.toPx(), AccentPink)
    }
}

private fun DrawScope.drawPetsCatEar(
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
    drawPath(outer, PetMascotInk, style = Stroke(width = 1.5.dp.toPx(), join = StrokeJoin.Round))

    val inner = Path().apply {
        moveTo(tip.x * 0.72f + (baseLeft.x + baseRight.x) * 0.14f, tip.y * 0.72f + (baseLeft.y + baseRight.y) * 0.14f)
        lineTo(baseLeft.x * 0.75f + baseRight.x * 0.25f, baseLeft.y * 0.75f + baseRight.y * 0.25f)
        lineTo(baseRight.x * 0.75f + baseLeft.x * 0.25f, baseRight.y * 0.75f + baseLeft.y * 0.25f)
        close()
    }
    drawPath(inner, innerColor)
}
