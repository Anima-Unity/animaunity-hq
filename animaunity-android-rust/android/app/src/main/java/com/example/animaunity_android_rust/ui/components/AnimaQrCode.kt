package com.example.animaunity_android_rust.ui.components

import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import com.example.animaunity_android_rust.core.designsystem.components.AnimaQrCode as CoreAnimaQrCode

// Compatibility wrapper; single source of truth lives in core.designsystem.components.AnimaQrCode.kt
@Composable
fun AnimaQrCode(
    content: String,
    modifier: Modifier = Modifier,
    size: Dp = 200.dp
) {
    CoreAnimaQrCode(
        content = content,
        modifier = modifier,
        size = size
    )
}
