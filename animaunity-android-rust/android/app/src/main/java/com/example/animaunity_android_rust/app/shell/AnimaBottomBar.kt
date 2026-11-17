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
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.selection.selectable
import androidx.compose.foundation.selection.selectableGroup
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.ui.draw.clip
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.drawWithCache
import androidx.compose.ui.draw.shadow
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.graphics.lerp
import androidx.compose.ui.hapticfeedback.HapticFeedbackType
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalHapticFeedback
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.clearAndSetSemantics
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.LayoutDirection
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.animaunity_android_rust.core.designsystem.theme.AnimaTheme
import com.example.animaunity_android_rust.core.designsystem.theme.BrandGreen
import com.example.animaunity_android_rust.core.designsystem.theme.ForestGreen
import com.example.animaunity_android_rust.core.designsystem.theme.MintGreen
import com.example.animaunity_android_rust.core.designsystem.theme.SlateGray
import coil.compose.AsyncImage
import kotlin.math.abs

/*
 * Proporsi (grid 2/4 dp):
 *
 *   ┌──────────────────────────────────────────┐
 *   │ 6dp                                      │  BarHeight        = 68dp
 *   │   ╭────────╮                             │  IndicatorInset   = 6dp (semua sisi)
 *   │   │  icon  │   ← IndicatorHeight = 56dp  │  IndicatorHeight  = 56dp
 *   │   │ label  │                             │  Radius indikator = 28dp = 34dp - 6dp
 *   │   ╰────────╯                             │  → konsentris dengan bar (radius 34dp)
 *   │ 6dp                                      │
 *   └──────────────────────────────────────────┘
 */
private val BarHeight = 68.dp
private val BarPaddingH = 4.dp
private val IndicatorInset = 6.dp
private val IndicatorHeight = BarHeight - IndicatorInset * 2
private val IndicatorGap = 2.dp          // celah indikator ke batas item (per sisi)
private val IndicatorMaxWidth = 88.dp    // supaya tidak melebar kalau tab sedikit
private val RingWidth = 1.dp
private val IconSize = 28.dp         // ikon dua-tone butuh ruang lebih untuk detail

private const val IconSelectedScale = 1.06f
private const val IdleIconAlpha = 0.85f  // ikon idle sedikit redup, state tetap jelas
private const val PressedScale = 0.92f
private const val StretchFactor = 0.30f  // squash & stretch saat berpindah

@Composable
internal fun AnimaBottomBar(
    selected: HomeTab,
    darkTheme: Boolean,
    onSelect: (HomeTab) -> Unit,
    userAvatarUrl: String? = null,
    userName: String = ""
) {
    val scheme = MaterialTheme.colorScheme
    val extended = AnimaTheme.colors
    val haptic = LocalHapticFeedback.current
    val tabs = HomeTab.entries
    val tabCount = tabs.size.toFloat()

    // Token warna tidak berubah, hanya cara pakainya yang dirapikan.
    val activeColor = if (darkTheme) scheme.primary else ForestGreen
    val accent = if (darkTheme) scheme.primary else ForestGreen
    val idleColor = if (darkTheme) scheme.onSurfaceVariant.copy(alpha = 0.9f) else SlateGray

    // Palet ikon dua-tone: tubuh (primary), sisi lembut (soft), detail (accent).
    val iconPalette = NavIconPalette(
        primary = activeColor,
        soft = if (darkTheme) lerp(scheme.surface, accent, 0.45f) else MintGreen,
        accent = accent
    )

    // Isi indikator solid (tidak transparan) dengan gradasi tipis.
    val fillTop = lerp(scheme.surface, if (darkTheme) accent else MintGreen, if (darkTheme) 0.22f else 0.30f)
    val fillBottom = lerp(scheme.surface, if (darkTheme) accent else MintGreen, if (darkTheme) 0.34f else 0.55f)
    val ringColor = if (darkTheme) accent.copy(alpha = 0.35f) else Color.White.copy(alpha = 0.9f)

    val shadowTint = if (darkTheme) Color.Black else ForestGreen.copy(alpha = 0.30f)
    val shape = RoundedCornerShape(percent = 50)

    // Satu-satunya sumber posisi. Indikator DAN semua item membaca nilai ini
    // di fase draw/layer, jadi tidak ada recomposition selama animasi berjalan.
    val position = remember { Animatable(selected.ordinal.toFloat()) }
    LaunchedEffect(selected) {
        position.animateTo(
            targetValue = selected.ordinal.toFloat(),
            animationSpec = spring(dampingRatio = 0.75f, stiffness = 500f)
        )
    }

    Box(
        modifier = Modifier
            .fillMaxWidth()
            .navigationBarsPadding()
            .padding(start = 16.dp, end = 16.dp, top = 8.dp, bottom = 12.dp)
            .height(BarHeight)
            // clip bawaan shadow() ikut memotong overshoot spring di tepi bar.
            .shadow(
                elevation = 12.dp,
                shape = shape,
                ambientColor = shadowTint,
                spotColor = shadowTint
            )
            .background(extended.surfaceGlass, shape)
            .border(1.dp, if (darkTheme) extended.borderGlow else scheme.outline.copy(alpha = 0.55f), shape)
            .drawWithCache {
                // Semua ukuran & brush dihitung sekali per perubahan size/warna,
                // bukan per frame.
                val top = IndicatorInset.toPx()
                val h = IndicatorHeight.toPx()
                val padH = BarPaddingH.toPx()
                val gap = IndicatorGap.toPx()
                val ring = RingWidth.toPx()
                val itemW = (size.width - padH * 2f) / tabCount
                val baseW = minOf(itemW - gap * 2f, IndicatorMaxWidth.toPx())
                val fill = Brush.verticalGradient(
                    colors = listOf(fillTop, fillBottom),
                    startY = top,
                    endY = top + h
                )

                onDrawBehind {
                    val current = position.value
                    val stretch = abs(position.targetValue - current).coerceAtMost(1f)
                    val w = baseW + itemW * StretchFactor * stretch

                    val cx0 = padH + itemW * (current + 0.5f)
                    val cx = if (layoutDirection == LayoutDirection.Rtl) size.width - cx0 else cx0
                    val left = cx - w / 2f
                    val radius = minOf(w, h) / 2f

                    // 1) isi
                    drawRoundRect(
                        brush = fill,
                        topLeft = Offset(left, top),
                        size = Size(w, h),
                        cornerRadius = CornerRadius(radius)
                    )
                    // 2) ring tipis, digambar di dalam batas supaya tepi tetap tajam
                    drawRoundRect(
                        color = ringColor,
                        topLeft = Offset(left + ring / 2f, top + ring / 2f),
                        size = Size(w - ring, h - ring),
                        cornerRadius = CornerRadius(radius - ring / 2f),
                        style = Stroke(width = ring)
                    )
                }
            }
    ) {
        Row(
            modifier = Modifier
                .fillMaxSize()
                .selectableGroup()
                .padding(horizontal = BarPaddingH),
            verticalAlignment = Alignment.CenterVertically
        ) {
            tabs.forEachIndexed { index, tab ->
                BottomBarItem(
                    tab = tab,
                    isSelected = tab == selected,
                    // 1f saat indikator tepat di item ini, 0f saat berjarak >= 1 item.
                    selection = { (1f - abs(position.value - index)).coerceIn(0f, 1f) },
                    palette = iconPalette,
                    activeColor = activeColor,
                    idleColor = idleColor,
                    avatarUrl = if (tab == HomeTab.Profile) userAvatarUrl else null,
                    userName = userName,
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
    selection: () -> Float,
    palette: NavIconPalette,
    activeColor: Color,
    idleColor: Color,
    avatarUrl: String?,
    userName: String,
    onClick: () -> Unit
) {
    val interaction = remember { MutableInteractionSource() }
    val pressed by interaction.collectIsPressedAsState()

    // State dibaca lambat di graphicsLayer, bukan via `by`, supaya
    // animasi tekan tidak memicu recomposition tiap frame.
    val pressScale = animateFloatAsState(
        targetValue = if (pressed) PressedScale else 1f,
        animationSpec = spring(Spring.DampingRatioLowBouncy, Spring.StiffnessMedium),
        label = "press"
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
                val s = pressScale.value
                scaleX = s
                scaleY = s
            },
        horizontalAlignment = Alignment.CenterHorizontally,
        // Konten selalu center di bar & indikator (konsentris), tanpa offset manual.
        verticalArrangement = Arrangement.spacedBy(2.dp, Alignment.CenterVertically)
    ) {
        // Skala & opacity mengikuti posisi indikator lewat graphicsLayer,
        // jadi tidak ada recomposition saat animasi. Ikon dekoratif; nama tab
        // dibaca dari label.
        val iconModifier = Modifier
            .graphicsLayer {
                val s = selection()
                val scale = 1f + (IconSelectedScale - 1f) * s
                scaleX = scale
                scaleY = scale
                alpha = IdleIconAlpha + (1f - IdleIconAlpha) * s
            }
            .clearAndSetSemantics { }

        val hasPhoto = tab == HomeTab.Profile && !avatarUrl.isNullOrBlank()
        var photoLoaded by remember(avatarUrl) { mutableStateOf(false) }
        val showPhoto = hasPhoto && photoLoaded

        Box(
            modifier = iconModifier
                .size(IconSize)
                .then(
                    if (showPhoto) {
                        Modifier
                            .border(
                                width = if (isSelected) 2.dp else 1.dp,
                                color = if (isSelected) activeColor else idleColor.copy(alpha = 0.5f),
                                shape = CircleShape
                            )
                            .padding(2.dp)
                            .clip(CircleShape)
                    } else {
                        Modifier
                    }
                ),
            contentAlignment = Alignment.Center
        ) {
            // Ikon Profile jadi fallback: tampil selama foto belum ada, dimuat, atau gagal.
            if (!showPhoto) {
                AnimaNavIcon(
                    kind = tab.navIconKind(),
                    palette = palette,
                    iconSize = IconSize
                )
            }
            if (hasPhoto) {
                AsyncImage(
                    model = avatarUrl,
                    contentDescription = null,
                    contentScale = ContentScale.Crop,
                    onSuccess = { photoLoaded = true },
                    onError = { photoLoaded = false },
                    modifier = Modifier.fillMaxSize()
                )
            }
        }

        BarLabel(
            text = tab.label,
            isSelected = isSelected,
            activeColor = activeColor,
            idleColor = idleColor
        )
    }
}

/**
 * Dipisah supaya animasi warna hanya me-recompose komponen kecil ini,
 * bukan seluruh item. Bobot font konstan agar lebar teks tidak bergeser.
 */
@Composable
private fun BarLabel(
    text: String,
    isSelected: Boolean,
    activeColor: Color,
    idleColor: Color
) {
    val color by animateColorAsState(
        targetValue = if (isSelected) activeColor else idleColor,
        animationSpec = tween(160),
        label = "labelTint"
    )
    val base = MaterialTheme.typography.labelSmall
    val style = remember(base) {
        base.copy(
            fontSize = 11.sp,
            lineHeight = 14.sp,
            letterSpacing = 0.1.sp,
            fontWeight = FontWeight.Medium
        )
    }

    Text(
        text = text,
        style = style,
        color = color,
        textAlign = TextAlign.Center,
        maxLines = 1,
        softWrap = false,
        overflow = TextOverflow.Ellipsis,
        modifier = Modifier.padding(horizontal = 2.dp)
    )
}

/**
 * Pemetaan tab -> ikon. Sesuaikan jika urutan HomeTab Anda berbeda
 * (Home, Pets, Community, Vet Care, Profile).
 */
private fun HomeTab.navIconKind(): NavIconKind = when (ordinal) {
    0 -> NavIconKind.Home
    1 -> NavIconKind.Pets
    2 -> NavIconKind.Community
    3 -> NavIconKind.VetCare
    else -> NavIconKind.Profile
}
