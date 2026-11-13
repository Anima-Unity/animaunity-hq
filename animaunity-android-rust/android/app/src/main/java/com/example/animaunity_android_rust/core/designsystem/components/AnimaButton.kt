package com.example.animaunity_android_rust.core.designsystem.components

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.alpha
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp

/** CTA pill, gaya sama dengan tombol onboarding tetapi mengikuti warna tema (light/dark). */
@Composable
fun AnimaPrimaryButton(
    label: String,
    onClick: () -> Unit,
    modifier: Modifier = Modifier,
    enabled: Boolean = true,
    loading: Boolean = false,
    showArrow: Boolean = true
) {
    val scheme = MaterialTheme.colorScheme
    val content = scheme.onPrimary

    Box(
        modifier = modifier
            .fillMaxWidth()
            .height(56.dp)
            .alpha(if (enabled) 1f else 0.5f)
            .clip(CircleShape)
            .background(scheme.primary)
            .clickable(enabled = enabled && !loading, role = Role.Button, onClick = onClick),
        contentAlignment = Alignment.Center
    ) {
        if (loading) {
            CircularProgressIndicator(
                modifier = Modifier.size(22.dp),
                color = content,
                strokeWidth = 2.5.dp
            )
        } else {
            Row(
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(10.dp)
            ) {
                Text(
                    text = label,
                    style = MaterialTheme.typography.titleMedium,
                    fontWeight = FontWeight.SemiBold,
                    color = content
                )
                if (showArrow) {
                    Canvas(Modifier.size(18.dp)) {
                        val w = size.width
                        val h = size.height
                        val sw = 2.dp.toPx()
                        drawLine(content, Offset(w * 0.12f, h * 0.5f), Offset(w * 0.88f, h * 0.5f), strokeWidth = sw, cap = StrokeCap.Round)
                        drawLine(content, Offset(w * 0.55f, h * 0.17f), Offset(w * 0.88f, h * 0.5f), strokeWidth = sw, cap = StrokeCap.Round)
                        drawLine(content, Offset(w * 0.55f, h * 0.83f), Offset(w * 0.88f, h * 0.5f), strokeWidth = sw, cap = StrokeCap.Round)
                    }
                }
            }
        }
    }
}
