package com.example.animaunity_android_rust.feature.home.components

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxWidth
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
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.StrokeJoin
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.animaunity_android_rust.core.designsystem.components.InitialAvatar
import com.example.animaunity_android_rust.core.designsystem.components.PetPortraitPlaceholder
import com.example.animaunity_android_rust.core.designsystem.components.UiSymbol
import com.example.animaunity_android_rust.core.designsystem.components.VectorSymbol
import com.example.animaunity_android_rust.core.designsystem.illustrations.drawIntroSparkle
import com.example.animaunity_android_rust.core.designsystem.theme.AnimaFont
import com.example.animaunity_android_rust.core.designsystem.theme.AnimaSpacing

private val DsPrimary = Color(0xFFE85A3C)
private val DsAccent = Color(0xFFF6C445)
private val DsPastel = Color(0xFFD9C6F7)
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
            shape = RoundedCornerShape(16.dp),
            color = cardBg,
            border = BorderStroke(1.dp, ink.copy(alpha = 0.12f)),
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
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.Top
                ) {
                    Column(
                        modifier = Modifier
                            .weight(1f)
                            .padding(end = 10.dp),
                        verticalArrangement = Arrangement.spacedBy(AnimaSpacing.sm)
                    ) {
                        Row(
                            verticalAlignment = Alignment.CenterVertically,
                            horizontalArrangement = Arrangement.spacedBy(AnimaSpacing.sm)
                        ) {
                            InitialAvatar(
                                name = author,
                                diameter = 32.dp
                            )

                            Column(verticalArrangement = Arrangement.spacedBy(AnimaSpacing.xxs)) {
                                Text(
                                    text = author,
                                    fontSize = AnimaFont.bodyLg,
                                    fontWeight = FontWeight.Bold,
                                    color = ink,
                                    maxLines = 1,
                                    overflow = TextOverflow.Ellipsis
                                )

                                Row(
                                    verticalAlignment = Alignment.CenterVertically,
                                    horizontalArrangement = Arrangement.spacedBy(5.dp)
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
                                            text = "★ $tag",
                                            fontSize = 10.sp,
                                            fontWeight = FontWeight.SemiBold,
                                            color = DsDark
                                        )
                                    }
                                }
                            }
                        }

                        Text(
                            text = snippet,
                            fontSize = AnimaFont.body,
                            lineHeight = 16.sp,
                            color = ink.copy(alpha = 0.88f),
                            maxLines = 4,
                            overflow = TextOverflow.Ellipsis
                        )
                    }

                    Box(
                        modifier = Modifier
                            .size(72.dp)
                            .clip(RoundedCornerShape(14.dp))
                    ) {
                        PetPortraitPlaceholder(
                            kind = "Anjing",
                            accent = DsAccent,
                            modifier = Modifier.matchParentSize()
                        )

                        Box(
                            modifier = Modifier
                                .align(Alignment.TopEnd)
                                .padding(AnimaSpacing.xs)
                                .size(20.dp)
                                .clip(CircleShape)
                                .background(DsSurface.copy(alpha = 0.92f))
                                .clickable(role = Role.Button, onClick = onClick),
                            contentAlignment = Alignment.Center
                        ) {
                            Text(
                                text = "•••",
                                fontSize = AnimaFont.micro,
                                fontWeight = FontWeight.Bold,
                                color = DsDark
                            )
                        }
                    }
                }

                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(14.dp)
                ) {
                    Row(
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.spacedBy(AnimaSpacing.xs)
                    ) {
                        VectorSymbol(
                            symbol = UiSymbol.HeartFilled,
                            tint = DsPrimary,
                            size = 14.dp
                        )
                        Text(
                            text = likes.toString(),
                            fontSize = AnimaFont.label,
                            fontWeight = FontWeight.SemiBold,
                            color = ink
                        )
                    }

                    Row(
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.spacedBy(AnimaSpacing.xs)
                    ) {
                        VectorSymbol(
                            symbol = UiSymbol.Comment,
                            tint = ink.copy(alpha = 0.76f),
                            size = 14.dp
                        )
                        Text(
                            text = comments.toString(),
                            fontSize = AnimaFont.label,
                            fontWeight = FontWeight.SemiBold,
                            color = ink
                        )
                    }

                    ShareArrowSymbol(tint = ink.copy(alpha = 0.76f), size = 14.dp)
                }
            }
        }
    }
}

@Composable
private fun ShareArrowSymbol(tint: Color, size: Dp) {
    Canvas(modifier = Modifier.size(size)) {
        val w = this.size.width
        val h = this.size.height
        val sw = (w / 14f) * 1.5f
        val stroke = Stroke(width = sw, cap = StrokeCap.Round, join = StrokeJoin.Round)
        val path = Path().apply {
            moveTo(w * 0.20f, h * 0.78f)
            quadraticTo(w * 0.22f, h * 0.44f, w * 0.76f, h * 0.44f)
            moveTo(w * 0.56f, h * 0.24f)
            lineTo(w * 0.80f, h * 0.44f)
            lineTo(w * 0.56f, h * 0.64f)
        }
        drawPath(path, tint, style = stroke)
    }
}
