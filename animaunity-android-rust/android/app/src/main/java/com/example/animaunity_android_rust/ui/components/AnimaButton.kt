package com.example.animaunity_android_rust.ui.components

import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import com.example.animaunity_android_rust.core.designsystem.components.AnimaPrimaryButton as CoreAnimaPrimaryButton

// Compatibility wrapper; single source of truth lives in core.designsystem.components.AnimaButton.kt
@Composable
fun AnimaPrimaryButton(
    label: String,
    onClick: () -> Unit,
    modifier: Modifier = Modifier,
    enabled: Boolean = true,
    loading: Boolean = false,
    showArrow: Boolean = true
) {
    CoreAnimaPrimaryButton(
        label = label,
        onClick = onClick,
        modifier = modifier,
        enabled = enabled,
        loading = loading,
        showArrow = showArrow
    )
}
