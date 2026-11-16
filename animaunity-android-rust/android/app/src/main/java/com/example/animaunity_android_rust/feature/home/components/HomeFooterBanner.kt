package com.example.animaunity_android_rust.feature.home.components
import com.example.animaunity_android_rust.core.designsystem.theme.MascotEarInner
import com.example.animaunity_android_rust.core.designsystem.theme.MascotFurSlate
import com.example.animaunity_android_rust.core.designsystem.theme.AnimaFont
import com.example.animaunity_android_rust.core.designsystem.theme.AnimaSpacing
import com.example.animaunity_android_rust.core.designsystem.theme.CaveatFont
import com.example.animaunity_android_rust.core.designsystem.theme.MintGreen

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.StrokeJoin
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.animaunity_android_rust.core.designsystem.illustrations.drawIntroHeart
import com.example.animaunity_android_rust.core.designsystem.illustrations.drawIntroPaw
import com.example.animaunity_android_rust.core.designsystem.theme.AccentPink
import com.example.animaunity_android_rust.core.designsystem.theme.AquaTop
import com.example.animaunity_android_rust.core.designsystem.theme.BrandGreen
import com.example.animaunity_android_rust.core.designsystem.theme.ForestGreen
import com.example.animaunity_android_rust.core.designsystem.theme.InkGreen
import com.example.animaunity_android_rust.core.designsystem.theme.Mint

@Composable
internal fun HomeFooterBanner(
    onClick: () -> Unit,
    modifier: Modifier = Modifier
) {
    Surface(
        modifier = modifier
            .fillMaxWidth()
            .height(94.dp)
            .clip(RoundedCornerShape(18.dp))
            .clickable(role = Role.Button, onClick = onClick),
        shape = RoundedCornerShape(18.dp)
    ) {
        Box(
            modifier = Modifier
                .fillMaxSize()
                .background(
                    Brush.horizontalGradient(
                        colors = listOf(
                            Mint,
                            AquaTop.copy(alpha = 0.55f),
                            MintGreen.copy(alpha = 0.55f)
                        )
                    )
                )
        ) {
            Row(
                modifier = Modifier
                    .align(Alignment.CenterStart)
                    .padding(start = 14.dp, end = 98.dp),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(AnimaSpacing.md)
            ) {
                Box(
                    modifier = Modifier
                        .size(44.dp)
                        .clip(CircleShape)
                        .background(ForestGreen),
                    contentAlignment = Alignment.Center
                ) {
                    Canvas(modifier = Modifier.size(22.dp)) {
                        drawIntroPaw(
                            cx = size.width / 2f,
                            cy = size.height / 2f,
                            s = size.minDimension,
                            color = Color.White
                        )
                    }
                }

                Column(verticalArrangement = Arrangement.spacedBy(AnimaSpacing.xxs)) {
                    Text(
                        text = "Bersama AnimaUnity",
                        fontFamily = CaveatFont,
                        fontSize = 22.sp,
                        fontWeight = FontWeight.Bold,
                        color = InkGreen
                    )
                    Text(
                        text = "Kita wujudkan dunia yang lebih baik untuk hewan kesayangan.",
                        fontSize = AnimaFont.small,
                        lineHeight = 13.5.sp,
                        color = InkGreen.copy(alpha = 0.85f)
                    )
                }
            }

            HuggingHeartCatMascot(
                modifier = Modifier
                    .align(Alignment.BottomEnd)
                    .size(width = 104.dp, height = 94.dp)
            )
        }
    }
}

@Composable
private fun HuggingHeartCatMascot(modifier: Modifier = Modifier) {
    Canvas(modifier = modifier) {
        val w = size.width
        val h = size.height
        val furSlate = MascotFurSlate
        val earInner = MascotEarInner
        val stroke = Stroke(width = 1.6.dp.toPx(), cap = StrokeCap.Round, join = StrokeJoin.Round)

        drawIntroHeart(w * 0.22f, h * 0.16f, 11.dp.toPx(), AccentPink.copy(alpha = 0.7f))
        drawIntroHeart(w * 0.88f, h * 0.14f, 10.dp.toPx(), AccentPink.copy(alpha = 0.7f))

        val cx = w * 0.56f
        val cy = h * 0.48f
        val rx = w * 0.26f
        val ry = h * 0.25f

        val leftEar = Path().apply {
            moveTo(cx - rx * 0.82f, cy - ry * 0.30f)
            lineTo(cx - rx * 0.70f, cy - ry * 1.38f)
            lineTo(cx - rx * 0.15f, cy - ry * 0.80f)
            close()
        }
        val rightEar = Path().apply {
            moveTo(cx + rx * 0.82f, cy - ry * 0.30f)
            lineTo(cx + rx * 0.70f, cy - ry * 1.38f)
            lineTo(cx + rx * 0.15f, cy - ry * 0.80f)
            close()
        }
        drawPath(leftEar, furSlate)
        drawPath(rightEar, furSlate)
        drawPath(leftEar, InkGreen, style = stroke)
        drawPath(rightEar, InkGreen, style = stroke)

        drawOval(Color.White, Offset(cx - rx, cy - ry), Size(rx * 2f, ry * 2f))
        drawArc(
            color = furSlate,
            startAngle = 185f,
            sweepAngle = 170f,
            useCenter = true,
            topLeft = Offset(cx - rx * 0.98f, cy - ry * 0.98f),
            size = Size(rx * 1.96f, ry * 1.30f)
        )
        drawOval(InkGreen, Offset(cx - rx, cy - ry), Size(rx * 2f, ry * 2f), style = stroke)

        val leftEye = Path().apply {
            moveTo(cx - rx * 0.50f, cy + ry * 0.04f)
            quadraticTo(cx - rx * 0.34f, cy - ry * 0.16f, cx - rx * 0.18f, cy + ry * 0.04f)
        }
        val rightEye = Path().apply {
            moveTo(cx + rx * 0.18f, cy + ry * 0.04f)
            quadraticTo(cx + rx * 0.34f, cy - ry * 0.16f, cx + rx * 0.50f, cy + ry * 0.04f)
        }
        drawPath(leftEye, InkGreen, style = stroke)
        drawPath(rightEye, InkGreen, style = stroke)

        drawIntroHeart(
            cx = cx - rx * 0.05f,
            cy = h * 0.80f,
            s = 34.dp.toPx(),
            color = earInner
        )
    }
}
