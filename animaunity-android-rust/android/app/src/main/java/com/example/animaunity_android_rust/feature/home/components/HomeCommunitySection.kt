package com.example.animaunity_android_rust.feature.home.components

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.border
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
import androidx.compose.material3.MaterialTheme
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
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.animaunity_android_rust.core.designsystem.components.InitialAvatar
import com.example.animaunity_android_rust.core.designsystem.illustrations.drawIntroHeart
import com.example.animaunity_android_rust.core.designsystem.illustrations.drawIntroSparkle
import com.example.animaunity_android_rust.core.designsystem.theme.AnimaFont
import kotlin.math.cos
import kotlin.math.sin

private val GroovyInk = Color(0xFF2B231D)
private val GroovyOrange = Color(0xFFE85D3F)
private val GroovyMarigold = Color(0xFFF59E2D)
private val GroovyButter = Color(0xFFFBE88E)
private val GroovySage = Color(0xFF7FB8B0)
private val GroovyCream = Color(0xFFE7DEC8)
private val DsPrimary = Color(0xFFE85A3C)
private val DsSecondary = Color(0xFF4EC0B2)
private val DsAccent = Color(0xFFF6C445)
private val DsPastel = Color(0xFFD9C6F7)
private val DsNeutral = Color(0xFFF8F6EB)
private val DsDark = Color(0xFF2E1F1B)
private val DsSurface = Color(0xFFFFFFFF)

@Composable
internal fun HomeCommunitySection(
    author: String,
    time: String,
    tag: String,
    snippet: String,
    likes: Int,
    comments: Int,
    onClick: () -> Unit,
    modifier: Modifier = Modifier
) {
    val scheme = MaterialTheme.colorScheme
    val isDark = scheme.background.red < 0.25f
    val ink = if (isDark) scheme.onBackground else DsDark
    val cardBg = if (isDark) scheme.surface else DsSurface

    Column(
        modifier = modifier.fillMaxWidth(),
        verticalArrangement = Arrangement.spacedBy(9.dp)
    ) {
        HomeSectionHeader(
            title = "Aktivitas Komunitas",
            actionLabel = "Semua",
            onAction = onClick,
            leadingIcon = {
                Canvas(modifier = Modifier.size(16.dp)) {
                    drawIntroSparkle(size.width / 2f, size.height / 2f, size.minDimension, DsPrimary)
                }
            }
        )

        Surface(
            onClick = onClick,
            shape = RoundedCornerShape(18.dp),
            color = cardBg,
            border = BorderStroke(1.dp, ink.copy(alpha = 0.14f)),
            shadowElevation = 3.dp,
            modifier = Modifier.fillMaxWidth()
        ) {
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(14.dp),
                verticalArrangement = Arrangement.spacedBy(10.dp)
            ) {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.SpaceBetween
                ) {
                    Row(
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.spacedBy(10.dp),
                        modifier = Modifier.weight(1f)
                    ) {
                        InitialAvatar(name = author, diameter = 38.dp)

                        Column(verticalArrangement = Arrangement.spacedBy(2.dp)) {
                            Text(
                                text = author,
                                fontSize = 15.sp,
                                fontWeight = FontWeight.Bold,
                                color = ink,
                                maxLines = 1,
                                overflow = TextOverflow.Ellipsis
                            )

                            Row(
                                verticalAlignment = Alignment.CenterVertically,
                                horizontalArrangement = Arrangement.spacedBy(6.dp)
                            ) {
                                Text(
                                    text = "$time •",
                                    fontSize = AnimaFont.small,
                                    color = ink.copy(alpha = 0.62f),
                                    maxLines = 1
                                )

                                Box(
                                    modifier = Modifier
                                        .clip(CircleShape)
                                        .background(DsPastel.copy(alpha = 0.65f))
                                        .padding(horizontal = 8.dp, vertical = 2.dp)
                                ) {
                                    Text(
                                        text = tag,
                                        fontSize = 10.sp,
                                        fontWeight = FontWeight.SemiBold,
                                        color = DsDark
                                    )
                                }
                            }
                        }
                    }

                    Box(
                        modifier = Modifier
                            .size(28.dp)
                            .clip(CircleShape)
                            .clickable(role = Role.Button, onClick = onClick),
                        contentAlignment = Alignment.Center
                    ) {
                        Text(
                            text = "⋮",
                            fontSize = 17.sp,
                            fontWeight = FontWeight.Bold,
                            color = ink.copy(alpha = 0.72f)
                        )
                    }
                }

                Text(
                    text = snippet,
                    fontSize = 13.5.sp,
                    lineHeight = 19.sp,
                    color = ink.copy(alpha = 0.90f),
                    maxLines = 3,
                    overflow = TextOverflow.Ellipsis
                )

                RetroCommunityMediaBanner(
                    tag = tag,
                    modifier = Modifier
                        .fillMaxWidth()
                        .height(126.dp)
                )

                // Footer Stiker 70s Groovy: Love, Comment, Share, Bookmark tanpa border kaku
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Row(
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.spacedBy(16.dp)
                    ) {
                        Row(
                            verticalAlignment = Alignment.CenterVertically,
                            horizontalArrangement = Arrangement.spacedBy(5.dp)
                        ) {
                            GroovyHeartSticker()
                            Text(
                                text = likes.toString(),
                                fontSize = AnimaFont.body,
                                fontWeight = FontWeight.SemiBold,
                                color = ink
                            )
                        }

                        Row(
                            verticalAlignment = Alignment.CenterVertically,
                            horizontalArrangement = Arrangement.spacedBy(5.dp)
                        ) {
                            GroovyCommentSticker()
                            Text(
                                text = comments.toString(),
                                fontSize = AnimaFont.body,
                                fontWeight = FontWeight.SemiBold,
                                color = ink
                            )
                        }

                        GroovyShareSticker()
                    }

                    GroovyBookmarkSticker()
                }
            }
        }
    }
}

@Composable
private fun GroovyHeartSticker() {
    Canvas(modifier = Modifier.size(22.dp)) {
        val w = size.width
        val h = size.height
        val cx = w * 0.50f
        val cy = h * 0.52f
        val r = w * 0.36f
        val heart = Path().apply {
            moveTo(cx, cy + r * 0.88f)
            cubicTo(cx - r * 1.15f, cy + r * 0.14f, cx - r * 1.10f, cy - r * 0.84f, cx, cy - r * 0.34f)
            cubicTo(cx + r * 1.10f, cy - r * 0.84f, cx + r * 1.15f, cy + r * 0.14f, cx, cy + r * 0.88f)
            close()
        }
        drawPath(heart, GroovyOrange)
        drawPath(heart, GroovyInk, style = Stroke(width = 1.3.dp.toPx(), cap = StrokeCap.Round, join = StrokeJoin.Round))
        drawCircle(GroovyButter, 1.4.dp.toPx(), Offset(cx - r * 0.42f, cy - r * 0.24f))
    }
}

@Composable
private fun GroovyCommentSticker() {
    Canvas(modifier = Modifier.size(22.dp)) {
        val w = size.width
        val h = size.height
        val outline = Stroke(width = 1.3.dp.toPx(), cap = StrokeCap.Round, join = StrokeJoin.Round)
        val bubble = Path().apply {
            moveTo(w * 0.22f, h * 0.72f)
            cubicTo(w * 0.10f, h * 0.56f, w * 0.14f, h * 0.22f, w * 0.50f, h * 0.22f)
            cubicTo(w * 0.86f, h * 0.22f, w * 0.90f, h * 0.68f, w * 0.54f, h * 0.72f)
            lineTo(w * 0.32f, h * 0.86f)
            lineTo(w * 0.34f, h * 0.72f)
            close()
        }
        drawPath(bubble, GroovyCream)
        drawPath(bubble, GroovyInk, style = outline)
        drawIntroHeart(w * 0.50f, h * 0.48f, w * 0.24f, GroovyOrange)
    }
}

@Composable
private fun GroovyShareSticker() {
    Canvas(modifier = Modifier.size(22.dp)) {
        val w = size.width
        val h = size.height
        val outline = Stroke(width = 1.3.dp.toPx(), cap = StrokeCap.Round, join = StrokeJoin.Round)
        val arrow = Path().apply {
            moveTo(w * 0.18f, h * 0.78f)
            quadraticTo(w * 0.24f, h * 0.40f, w * 0.56f, h * 0.40f)
            lineTo(w * 0.56f, h * 0.22f)
            lineTo(w * 0.86f, h * 0.48f)
            lineTo(w * 0.56f, h * 0.74f)
            lineTo(w * 0.56f, h * 0.56f)
            quadraticTo(w * 0.34f, h * 0.56f, w * 0.24f, h * 0.82f)
            close()
        }
        drawPath(arrow, GroovySage)
        drawPath(arrow, GroovyInk, style = outline)
    }
}

@Composable
private fun GroovyBookmarkSticker() {
    Canvas(modifier = Modifier.size(22.dp)) {
        val w = size.width
        val h = size.height
        val outline = Stroke(width = 1.3.dp.toPx(), cap = StrokeCap.Round, join = StrokeJoin.Round)
        val ribbon = Path().apply {
            moveTo(w * 0.26f, h * 0.16f)
            lineTo(w * 0.74f, h * 0.16f)
            lineTo(w * 0.74f, h * 0.86f)
            lineTo(w * 0.50f, h * 0.68f)
            lineTo(w * 0.26f, h * 0.86f)
            close()
        }
        drawPath(ribbon, GroovyMarigold)
        drawPath(ribbon, GroovyInk, style = outline)
        drawCircle(GroovyButter, 1.8.dp.toPx(), Offset(w * 0.50f, h * 0.38f))
    }
}

@Composable
private fun RetroCommunityMediaBanner(
    tag: String,
    modifier: Modifier = Modifier
) {
    Box(
        modifier = modifier
            .clip(RoundedCornerShape(14.dp))
            .background(
                Brush.horizontalGradient(
                    colors = listOf(
                        DsNeutral,
                        DsAccent.copy(alpha = 0.30f),
                        DsSecondary.copy(alpha = 0.24f)
                    )
                )
            )
            .border(1.dp, DsDark.copy(alpha = 0.14f), RoundedCornerShape(14.dp))
    ) {
        Canvas(modifier = Modifier.fillMaxSize()) {
            val w = size.width
            val h = size.height
            val stroke = Stroke(width = 1.4.dp.toPx(), cap = StrokeCap.Round, join = StrokeJoin.Round)

            val hill1 = Path().apply {
                moveTo(0f, h)
                lineTo(0f, h * 0.66f)
                quadraticTo(w * 0.34f, h * 0.44f, w * 0.72f, h * 0.70f)
                quadraticTo(w * 0.88f, h * 0.80f, w, h * 0.64f)
                lineTo(w, h)
                close()
            }
            drawPath(hill1, DsSecondary.copy(alpha = 0.35f))
            drawPath(hill1, DsDark.copy(alpha = 0.35f), style = stroke)

            val hill2 = Path().apply {
                moveTo(0f, h)
                lineTo(0f, h * 0.80f)
                quadraticTo(w * 0.50f, h * 0.58f, w, h * 0.82f)
                lineTo(w, h)
                close()
            }
            drawPath(hill2, DsAccent.copy(alpha = 0.40f))

            val origin = Offset(w * 0.76f, h * 0.34f)
            listOf(-0.65f, -0.35f, -0.05f).forEach { angle ->
                val dx = cos(angle)
                val dy = sin(angle)
                drawLine(
                    color = DsDark,
                    start = Offset(origin.x + dx * 10.dp.toPx(), origin.y + dy * 10.dp.toPx()),
                    end = Offset(origin.x + dx * 22.dp.toPx(), origin.y + dy * 22.dp.toPx()),
                    strokeWidth = 2.dp.toPx(),
                    cap = StrokeCap.Round
                )
            }

            drawIntroSparkle(w * 0.16f, h * 0.28f, 14.dp.toPx(), DsPrimary)
            drawIntroHeart(w * 0.88f, h * 0.68f, 15.dp.toPx(), DsPrimary)
        }

        Column(
            modifier = Modifier
                .align(Alignment.CenterStart)
                .padding(horizontal = 16.dp, vertical = 12.dp),
            verticalArrangement = Arrangement.spacedBy(4.dp)
        ) {
            Box(
                modifier = Modifier
                    .clip(CircleShape)
                    .background(DsSurface.copy(alpha = 0.92f))
                    .border(1.dp, DsDark.copy(alpha = 0.14f), CircleShape)
                    .padding(horizontal = 9.dp, vertical = 2.dp)
            ) {
                Text(
                    text = "✦ Cerita Komunitas • $tag",
                    fontSize = 10.sp,
                    fontWeight = FontWeight.SemiBold,
                    color = DsDark
                )
            }

            Text(
                text = "Tap untuk baca diskusi lengkap & komentar",
                fontSize = 12.sp,
                fontWeight = FontWeight.Bold,
                color = DsDark
            )
        }
    }
}
