package com.example.animaunity_android_rust.ui.components

import androidx.compose.foundation.layout.ColumnScope
import androidx.compose.material3.MaterialTheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import com.example.animaunity_android_rust.core.designsystem.components.AnimaCard as CoreAnimaCard

// Compatibility wrapper; single source of truth lives in core.designsystem.components.AnimaCard.kt
@Composable
fun AnimaCard(
    modifier: Modifier = Modifier,
    onClick: (() -> Unit)? = null,
    containerColor: Color = MaterialTheme.colorScheme.surface,
    content: @Composable ColumnScope.() -> Unit
) {
    CoreAnimaCard(
        modifier = modifier,
        onClick = onClick,
        containerColor = containerColor,
        content = content
    )
}
