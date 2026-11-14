package com.example.animaunity_android_rust.core.designsystem.illustrations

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
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.animaunity_android_rust.R
import com.example.animaunity_android_rust.core.designsystem.theme.AccentPink
import com.example.animaunity_android_rust.core.designsystem.theme.BrandGreen
import com.example.animaunity_android_rust.core.designsystem.theme.CreamTop
import com.example.animaunity_android_rust.core.designsystem.theme.ForestGreen
import com.example.animaunity_android_rust.core.designsystem.theme.InkGreen
import com.example.animaunity_android_rust.core.designsystem.theme.WarningAmber

private val SharedMascotInk = Color(0xFF0B3D2E)
private val MascotWhite = Color(0xFFFFFFFF)

@Composable
fun AnimaBrandMark(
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
fun CutePetPortrait(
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
                innerColor = AccentPink,
                strokeColor = SharedMascotInk
            )
            drawCatEar(
                tip = Offset(cx + r * 0.74f, cy - r * 1.36f),
                baseLeft = Offset(cx + r * 0.22f, cy - r * 0.76f),
                baseRight = Offset(cx + r * 0.90f, cy - r * 0.38f),
                outerColor = WarningAmber.copy(alpha = 0.85f),
                innerColor = AccentPink,
                strokeColor = SharedMascotInk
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
        drawCircle(color = SharedMascotInk, radius = r, center = Offset(cx, cy), style = Stroke(1.4.dp.toPx()))

        // Mata
        listOf(cx - r * 0.36f, cx + r * 0.36f).forEach { ex ->
            drawCircle(color = SharedMascotInk, radius = r * 0.16f, center = Offset(ex, cy - r * 0.04f))
            drawCircle(color = Color.White, radius = r * 0.06f, center = Offset(ex + r * 0.05f, cy - r * 0.10f))
        }

        // Hidung & senyum
        drawCircle(color = AccentPink, radius = 2.2.dp.toPx(), center = Offset(cx, cy + r * 0.18f))
        val smile = Path().apply {
            moveTo(cx - r * 0.18f, cy + r * 0.30f)
            quadraticTo(cx, cy + r * 0.48f, cx + r * 0.18f, cy + r * 0.30f)
        }
        drawPath(smile, SharedMascotInk, style = Stroke(1.4.dp.toPx(), cap = StrokeCap.Round))
    }
}

/** Ilustrasi kucing mint tidur tenang dengan stetoskop untuk banner Jadwal Berikutnya. */
