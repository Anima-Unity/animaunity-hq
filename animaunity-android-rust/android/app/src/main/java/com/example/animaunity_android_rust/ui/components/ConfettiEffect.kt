package com.example.animaunity_android_rust.ui.components

import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import com.example.animaunity_android_rust.core.designsystem.components.PerformanceConfetti as CorePerformanceConfetti

// Compatibility wrapper; single source of truth lives in core.designsystem.components.ConfettiEffect.kt
@Composable
fun PerformanceConfetti(
    modifier: Modifier = Modifier,
    particleCount: Int = 75,
    durationMs: Long = 2800L
) {
    CorePerformanceConfetti(
        modifier = modifier,
        particleCount = particleCount,
        durationMs = durationMs
    )
}
