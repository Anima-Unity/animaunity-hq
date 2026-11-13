package com.example.animaunity_android_rust.ui.components

import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import com.example.animaunity_android_rust.core.designsystem.components.AnimaIcon as CoreAnimaIcon
import com.example.animaunity_android_rust.core.designsystem.components.AnimaIconGlyph as CoreAnimaIconGlyph

// Compatibility wrappers; single source of truth lives in core.designsystem.components.AnimaIcons.kt
typealias AnimaIcon = CoreAnimaIcon

@Composable
fun AnimaIconGlyph(
    icon: AnimaIcon,
    tint: Color,
    modifier: Modifier = Modifier,
    filled: Boolean = false,
    iconSize: Dp = 24.dp
) {
    CoreAnimaIconGlyph(
        icon = icon,
        tint = tint,
        modifier = modifier,
        filled = filled,
        iconSize = iconSize
    )
}
