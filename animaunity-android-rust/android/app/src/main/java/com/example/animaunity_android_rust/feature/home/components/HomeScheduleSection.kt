package com.example.animaunity_android_rust.feature.home.components

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.CircleShape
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
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.animaunity_android_rust.core.designsystem.theme.AnimaFont
import com.example.animaunity_android_rust.core.designsystem.theme.AnimaSpacing

private val GroovyInk = Color(0xFF2B231D)
private val GroovyOrange = Color(0xFFE85D3F)
private val GroovyMarigold = Color(0xFFF59E2D)
private val GroovyButter = Color(0xFFFBE88E)
private val GroovySage = Color(0xFF7FB8B0)
private val DsPrimary = Color(0xFFE85A3C)
private val DsAccent = Color(0xFFF6C445)
private val DsNeutral = Color(0xFFF8F6EB)
private val DsDark = Color(0xFF2E1F1B)
private val DsSurface = Color(0xFFFFFFFF)

@Composable
internal fun HomeScheduleSection(
    petName: String,
    onClick: () -> Unit,
    modifier: Modifier = Modifier
) {
    val scheme = MaterialTheme.colorScheme
    val isDark = scheme.background.red < 0.25f
    val ink = if (isDark) scheme.onBackground else DsDark
    val cardBg = if (isDark) scheme.surface else DsSurface

    Surface(
        modifier = modifier
            .fillMaxWidth()
            .clip(RoundedCornerShape(16.dp))
            .clickable(role = Role.Button, onClick = onClick),
        shape = RoundedCornerShape(16.dp),
        color = cardBg,
        border = BorderStroke(1.dp, ink.copy(alpha = 0.12f)),
        shadowElevation = 3.dp
    ) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .padding(horizontal = 14.dp, vertical = 14.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(AnimaSpacing.md)
        ) {
            // Stiker 70s Groovy Calendar tanpa kotak pembatas kaku
            Box(
                modifier = Modifier.size(48.dp),
                contentAlignment = Alignment.Center
            ) {
                RetroGroovyScheduleSticker()
            }

            Column(
                modifier = Modifier.weight(1f),
                verticalArrangement = Arrangement.spacedBy(5.dp)
            ) {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Text(
                        text = "Kontrol Rutin – $petName",
                        fontSize = AnimaFont.title,
                        fontWeight = FontWeight.Bold,
                        color = ink
                    )

                    Box(
                        modifier = Modifier
                            .clip(CircleShape)
                            .background(DsAccent.copy(alpha = 0.30f))
                            .padding(horizontal = 8.dp, vertical = 2.dp)
                    ) {
                        Text(
                            text = "Terjadwal",
                            fontSize = 10.sp,
                            fontWeight = FontWeight.SemiBold,
                            color = ink
                        )
                    }
                }

                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    Box(
                        modifier = Modifier
                            .weight(1f)
                            .height(7.dp)
                            .clip(CircleShape)
                            .background(DsNeutral)
                    ) {
                        Box(
                            modifier = Modifier
                                .fillMaxWidth(0.68f)
                                .fillMaxHeight()
                                .clip(CircleShape)
                                .background(DsPrimary)
                        )
                    }
                    Text(
                        text = "68%",
                        fontSize = AnimaFont.small,
                        fontWeight = FontWeight.Bold,
                        color = ink
                    )
                }

                Text(
                    text = "Rab, 20 Nov 2026 • 10:00 WIB",
                    fontSize = AnimaFont.small,
                    color = ink.copy(alpha = 0.70f)
                )
            }
        }
    }
}

@Composable
private fun RetroGroovyScheduleSticker() {
    Canvas(modifier = Modifier.size(44.dp)) {
        val w = size.width
        val h = size.height
        val outline = Stroke(width = 1.45.dp.toPx(), cap = StrokeCap.Round, join = StrokeJoin.Round)
        val thinOutline = Stroke(width = 1.1.dp.toPx(), cap = StrokeCap.Round)

        // Badan kalender groovy Butter Yellow
        drawRoundRect(
            color = GroovyButter,
            topLeft = Offset(w * 0.16f, h * 0.24f),
            size = Size(w * 0.68f, h * 0.62f),
            cornerRadius = CornerRadius(7.dp.toPx())
        )
        // Header atas Sage Teal
        drawRoundRect(
            color = GroovySage,
            topLeft = Offset(w * 0.16f, h * 0.24f),
            size = Size(w * 0.68f, h * 0.20f),
            cornerRadius = CornerRadius(7.dp.toPx())
        )
        drawLine(GroovyInk, Offset(w * 0.16f, h * 0.43f), Offset(w * 0.84f, h * 0.43f), 1.35.dp.toPx())
        drawRoundRect(
            color = GroovyInk,
            topLeft = Offset(w * 0.16f, h * 0.24f),
            size = Size(w * 0.68f, h * 0.62f),
            cornerRadius = CornerRadius(7.dp.toPx()),
            style = outline
        )

        // Dua ring pengikat atas Marigold
        listOf(w * 0.32f, w * 0.68f).forEach { rx ->
            drawRoundRect(
                color = GroovyMarigold,
                topLeft = Offset(rx - 2.5.dp.toPx(), h * 0.15f),
                size = Size(5.dp.toPx(), h * 0.15f),
                cornerRadius = CornerRadius(2.5.dp.toPx())
            )
            drawRoundRect(
                color = GroovyInk,
                topLeft = Offset(rx - 2.5.dp.toPx(), h * 0.15f),
                size = Size(5.dp.toPx(), h * 0.15f),
                cornerRadius = CornerRadius(2.5.dp.toPx()),
                style = thinOutline
            )
        }

        // Hati Burnt Orange di tengah tanggal kalender
        val cx = w * 0.50f
        val cy = h * 0.63f
        val r = w * 0.14f
        val heart = Path().apply {
            moveTo(cx, cy + r * 0.85f)
            cubicTo(cx - r * 1.15f, cy + r * 0.12f, cx - r * 1.10f, cy - r * 0.82f, cx, cy - r * 0.32f)
            cubicTo(cx + r * 1.10f, cy - r * 0.82f, cx + r * 1.15f, cy + r * 0.12f, cx, cy + r * 0.85f)
            close()
        }
        drawPath(heart, GroovyOrange)
        drawPath(heart, GroovyInk, style = thinOutline)
    }
}
