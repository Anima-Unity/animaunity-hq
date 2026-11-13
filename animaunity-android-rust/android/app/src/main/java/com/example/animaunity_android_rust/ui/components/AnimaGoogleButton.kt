package com.example.animaunity_android_rust.ui.components

import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import com.example.animaunity_android_rust.core.designsystem.components.AnimaGoogleButton as CoreAnimaGoogleButton
import com.example.animaunity_android_rust.core.designsystem.components.AnimaOrDivider as CoreAnimaOrDivider

// Compatibility wrappers; single source of truth lives in core.designsystem.components.AnimaGoogleButton.kt
@Composable
fun AnimaGoogleButton(
    label: String,
    onClick: () -> Unit,
    modifier: Modifier = Modifier,
    enabled: Boolean = true
) {
    CoreAnimaGoogleButton(
        label = label,
        onClick = onClick,
        modifier = modifier,
        enabled = enabled
    )
}

@Composable
fun AnimaOrDivider(
    modifier: Modifier = Modifier,
    label: String = "atau"
) {
    CoreAnimaOrDivider(
        modifier = modifier,
        label = label
    )
}
