package com.example.animaunity_android_rust.app.shell

import androidx.compose.animation.animateColorAsState
import androidx.compose.animation.core.Animatable
import androidx.compose.animation.core.Spring
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.spring
import androidx.compose.animation.core.tween
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.interaction.collectIsPressedAsState
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.RowScope
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.selection.selectable
import androidx.compose.foundation.selection.selectableGroup
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.drawBehind
import androidx.compose.ui.draw.shadow
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.graphics.lerp
import androidx.compose.ui.hapticfeedback.HapticFeedbackType
import androidx.compose.ui.platform.LocalHapticFeedback
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.LayoutDirection
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.animaunity_android_rust.core.designsystem.components.AnimaIconGlyph
import com.example.animaunity_android_rust.core.designsystem.theme.BrandGreen
import com.example.animaunity_android_rust.core.designsystem.theme.ForestGreen
import kotlin.math.abs
import kotlin.math.cos
import kotlin.math.sin

private val BarHeight = 72.dp
private val BubbleOverflow = 6.dp
private val BubbleHeight = 76.dp
private val BarInset = 10.dp

// true = semua ikon filled seperti referensi. Kalau terlalu berat, ganti false.
private const val IdleIconsFilled = true

// kiri-atas ikon: -170°, -140°, -105°
private val SparkleAngles = floatArrayOf(-2.97f, -2.44f, -1.83f)

@Composable
internal fun AnimaBottomBar(
    selected: HomeTab,
    darkTheme: Boolean,
    onSelect: (HomeTab) -> Unit
) {
    val scheme = MaterialTheme.colorScheme
    val haptic = LocalHapticFeedback.current
    val tabs = HomeTab.entries

    val activeColor = if (darkTheme) scheme.primary else ForestGreen
    val accent = if (darkTheme) scheme.primary else BrandGreen
    val idleIconColor = activeColor.copy(alpha = 0.85f)
    val idleLabelColor = scheme.onSurfaceVariant.copy(alpha = 0.9f)

    // Bubble SOLID (tidak transparan) supaya bagian yang menonjol tidak beda warna
    val mintTop = lerp(scheme.surface, accent, if (darkTheme) 0.22f else 0.10f)
    val mintBottom = lerp(scheme.surface, accent, if (darkTheme) 0.34f else 0.22f)
    val glowColor = accent.copy(alpha = if (darkTheme) 0.16f else 0.12f)
    val ringColor = if (darkTheme) accent.copy(alpha = 0.35f) else Color.White.copy(alpha = 0.9f)

    val shadowTint = if (darkTheme) Color.Black else BrandGreen.copy(alpha = 0.40f)
    val shape = RoundedCornerShape(percent = 50)

    val position = remember { Animatable(selected.ordinal.toFloat()) }
    LaunchedEffect(selected) {
        position.animateTo(
            targetValue = selected.ordinal.toFloat(),
            animationSpec = spring(dampingRatio = 0.62f, stiffness = Spring.StiffnessMediumLow)
        )
    }

    Box(
        modifier = Modifier
            .fillMaxWidth()
            .navigationBarsPadding()
            .padding(start = 16.dp, end = 16.dp, top = BubbleOverflow + 6.dp, bottom = 10.dp)
    ) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .height(BarHeight)
                .shadow(
                    elevation = 16.dp,
                    shape = shape,
                    ambientColor = shadowTint,
                    spotColor = shadowTint
                )
                .background(scheme.surface, shape)
                .border(Dp.Hairline, scheme.outline.copy(alpha = 0.30f), shape)
                .drawBehind {
                    val inset = BarInset.toPx()
                    val itemW = (size.width - inset * 2) / tabs.size
                    val h = BubbleHeight.toPx()
                    val baseW = (itemW * 1.25f).coerceIn(h, h * 1.2f)

                    // melar saat bergerak (squash & stretch)
                    val dist = abs(position.targetValue - position.value).coerceAtMost(1f)
                    val w = baseW + dist * itemW * 0.35f

                    val cx0 = inset + itemW * (position.value + 0.5f)
                    val cx = if (layoutDirection == LayoutDirection.Rtl) size.width - cx0 else cx0
                    val left = cx - w / 2f
                    val top = -BubbleOverflow.toPx()
                    val glow = 4.dp.toPx()

                    // 1) halo lembut
                    drawRoundRect(
                        color = glowColor,
                        topLeft = Offset(left - glow, top - glow),
                        size = Size(w + glow * 2, h + glow * 2),
                        cornerRadius = CornerRadius(h / 2f + glow)
                    )
                    // 2) isi mint solid (gradasi tipis)
                    drawRoundRect(
                        brush = Brush.verticalGradient(
                            colors = listOf(mintTop, mintBottom),
                            startY = top,
                            endY = top + h
                        ),
                        topLeft = Offset(left, top),
                        size = Size(w, h),
                        cornerRadius = CornerRadius(h / 2f)
                    )
                    // 3) ring putih tipis ala glass
                    drawRoundRect(
                        color = ringColor,
                        topLeft = Offset(left, top),
                        size = Size(w, h),
                        cornerRadius = CornerRadius(h / 2f),
                        style = Stroke(width = 1.5.dp.toPx())
                    )
                }
                .selectableGroup()
                .padding(horizontal = BarInset),
            verticalAlignment = Alignment.CenterVertically
        ) {
            tabs.forEach { tab ->
                BottomBarItem(
                    tab = tab,
                    isSelected = tab == selected,
                    activeColor = activeColor,
                    idleIconColor = idleIconColor,
                    idleLabelColor = idleLabelColor,
                    accent = accent,
                    onClick = {
                        if (tab != selected) {
                            haptic.performHapticFeedback(HapticFeedbackType.TextHandleMove)
                        }
                        onSelect(tab)
                    }
                )
            }
        }
    }
}

@Composable
private fun RowScope.BottomBarItem(
    tab: HomeTab,
    isSelected: Boolean,
    activeColor: Color,
    idleIconColor: Color,
    idleLabelColor: Color,
    accent: Color,
    onClick: () -> Unit
) {
    val interaction = remember { MutableInteractionSource() }
    val pressed by interaction.collectIsPressedAsState()

    val iconTint by animateColorAsState(
        targetValue = if (isSelected) activeColor else idleIconColor,
        animationSpec = tween(180),
        label = "iconTint"
    )
    val labelTint by animateColorAsState(
        targetValue = if (isSelected) activeColor else idleLabelColor,
        animationSpec = tween(180),
        label = "labelTint"
    )
    val pop by animateFloatAsState(
        targetValue = if (isSelected) 1f else 0f,
        animationSpec = spring(dampingRatio = 0.5f, stiffness = Spring.StiffnessMedium),
        label = "pop"
    )
    val press by animateFloatAsState(
        targetValue = if (pressed) 0.9f else 1f,
        animationSpec = spring(Spring.DampingRatioMediumBouncy, Spring.StiffnessMedium),
        label = "press"
    )
    val underline by animateFloatAsState(
        targetValue = if (isSelected) 1f else 0f,
        animationSpec = tween(220),
        label = "underline"
    )

    Column(
        modifier = Modifier
            .weight(1f)
            .fillMaxHeight()
            .selectable(
                selected = isSelected,
                interactionSource = interaction,
                indication = null,
                role = Role.Tab,
                onClick = onClick
            )
            .graphicsLayer {
                scaleX = press
                scaleY = press
                // konten tab aktif naik sedikit supaya center di dalam bubble
                translationY = -3.dp.toPx() * pop
            },
        horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.Center
    ) {
        Box(
            modifier = Modifier
                .size(32.dp)
                .graphicsLayer {
                    val s = 1f + 0.10f * pop
                    scaleX = s
                    scaleY = s
                }
                .drawBehind {
                    val p = pop.coerceIn(0f, 1f)
                    if (p > 0.01f) {
                        val c = Offset(size.width / 2f, size.height / 2f)
                        val r0 = 19.dp.toPx()
                        val len = 6.dp.toPx() * p
                        SparkleAngles.forEach { a ->
                            val dx = cos(a)
                            val dy = sin(a)
                            drawLine(
                                color = accent.copy(alpha = p),
                                start = Offset(c.x + dx * r0, c.y + dy * r0),
                                end = Offset(c.x + dx * (r0 + len), c.y + dy * (r0 + len)),
                                strokeWidth = 2.5.dp.toPx(),
                                cap = StrokeCap.Round
                            )
                        }
                    }
                },
            contentAlignment = Alignment.Center
        ) {
            AnimaIconGlyph(
                icon = tab.icon,
                tint = iconTint,
                filled = IdleIconsFilled || isSelected,
                iconSize = 28.dp
            )
        }

        Text(
            text = tab.label,
            fontSize = 11.5.sp,
            fontWeight = if (isSelected) FontWeight.Bold else FontWeight.Medium,
            color = labelTint,
            maxLines = 1,
            softWrap = false,
            overflow = TextOverflow.Ellipsis,
            modifier = Modifier.padding(top = 2.dp)
        )

        Box(
            modifier = Modifier
                .padding(top = 3.dp)
                .width(26.dp)
                .height(3.dp)
                .graphicsLayer {
                    val u = underline.coerceIn(0f, 1f)
                    scaleX = u
                    alpha = u
                }
                .background(activeColor, CircleShape)
        )
    }
}
