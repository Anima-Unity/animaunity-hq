package com.example.animaunity_android_rust.feature.home.components
import com.example.animaunity_android_rust.core.designsystem.theme.ink
import com.example.animaunity_android_rust.core.designsystem.theme.AnimaAlpha
import com.example.animaunity_android_rust.core.designsystem.theme.AnimaFont
import com.example.animaunity_android_rust.core.designsystem.theme.AnimaSpacing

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
import com.example.animaunity_android_rust.core.designsystem.components.UiSymbol
import com.example.animaunity_android_rust.core.designsystem.components.VectorSymbol
import com.example.animaunity_android_rust.core.designsystem.components.PetPortraitPlaceholder
import com.example.animaunity_android_rust.core.designsystem.theme.AccentYellow
import com.example.animaunity_android_rust.core.designsystem.theme.BrandGreen
import com.example.animaunity_android_rust.core.designsystem.theme.ErrorRed
import com.example.animaunity_android_rust.core.designsystem.theme.ForestGreen
import com.example.animaunity_android_rust.core.designsystem.theme.InkGreen
import com.example.animaunity_android_rust.core.designsystem.theme.Mint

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

    Column(
        modifier = modifier.fillMaxWidth(),
        verticalArrangement = Arrangement.spacedBy(9.dp)
    ) {
        HomeSectionHeader(
            title = "Aktivitas Komunitas",
            actionLabel = "Semua",
            onAction = onClick,
            leadingIcon = {
                Box(
                    modifier = Modifier
                        .size(20.dp)
                        .clip(RoundedCornerShape(6.dp))
                        .background(scheme.primary),
                    contentAlignment = Alignment.Center
                ) {
                    VectorSymbol(
                        symbol = UiSymbol.Comment,
                        tint = scheme.onPrimary,
                        size = 12.dp
                    )
                }
            }
        )

        Surface(
            onClick = onClick,
            shape = RoundedCornerShape(18.dp),
            color = scheme.surface,
            border = BorderStroke(1.dp, scheme.outline.copy(alpha = AnimaAlpha.outlineSoft)),
            shadowElevation = 2.dp,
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
                                    color = scheme.onSurface,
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
                                        color = scheme.onSurfaceVariant,
                                        maxLines = 1
                                    )

                                    Box(
                                        modifier = Modifier
                                            .clip(CircleShape)
                                            .background(Mint)
                                            .padding(horizontal = 7.dp, vertical = 1.5.dp)
                                    ) {
                                        Text(
                                            text = tag,
                                            fontSize = AnimaFont.small,
                                            fontWeight = FontWeight.SemiBold,
                                            color = ForestGreen
                                        )
                                    }
                                }
                            }
                        }

                        Text(
                            text = snippet,
                            fontSize = AnimaFont.body,
                            lineHeight = 16.sp,
                            color = scheme.onSurface,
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
                            accent = AccentYellow,
                            modifier = Modifier.matchParentSize()
                        )

                        Box(
                            modifier = Modifier
                                .align(Alignment.TopEnd)
                                .padding(AnimaSpacing.xs)
                                .size(20.dp)
                                .clip(CircleShape)
                                .background(Color.White.copy(alpha = 0.92f))
                                .clickable(role = Role.Button, onClick = onClick),
                            contentAlignment = Alignment.Center
                        ) {
                            Text(
                                text = "•••",
                                fontSize = AnimaFont.micro,
                                fontWeight = FontWeight.Bold,
                                color = InkGreen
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
                            tint = ErrorRed,
                            size = 14.dp
                        )
                        Text(
                            text = likes.toString(),
                            fontSize = AnimaFont.label,
                            fontWeight = FontWeight.SemiBold,
                            color = scheme.onSurface
                        )
                    }

                    Row(
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.spacedBy(AnimaSpacing.xs)
                    ) {
                        VectorSymbol(
                            symbol = UiSymbol.Comment,
                            tint = androidx.compose.material3.MaterialTheme.colorScheme.ink,
                            size = 14.dp
                        )
                        Text(
                            text = comments.toString(),
                            fontSize = AnimaFont.label,
                            fontWeight = FontWeight.SemiBold,
                            color = scheme.onSurface
                        )
                    }

                    ShareArrowSymbol(tint = androidx.compose.material3.MaterialTheme.colorScheme.ink, size = 14.dp)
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
