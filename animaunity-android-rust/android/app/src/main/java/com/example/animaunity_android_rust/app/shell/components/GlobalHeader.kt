package com.example.animaunity_android_rust.app.shell.components

import androidx.compose.animation.core.Spring
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.spring
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.MaterialTheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.semantics.stateDescription
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import com.example.animaunity_android_rust.core.designsystem.components.UiSymbol
import com.example.animaunity_android_rust.core.designsystem.components.UserAvatar
import com.example.animaunity_android_rust.core.designsystem.components.VectorSymbol
import com.example.animaunity_android_rust.core.designsystem.illustrations.AnimaBrandMark
import com.example.animaunity_android_rust.core.designsystem.theme.ErrorRed
import com.example.animaunity_android_rust.core.designsystem.theme.ink
import com.example.animaunity_android_rust.core.designsystem.theme.inkStrong
import kotlin.math.PI
import kotlin.math.cos
import kotlin.math.sin

private val ActionSize = 40.dp
private val ActionShape = RoundedCornerShape(14.dp)
private val TouchTarget = 48.dp
private val TouchInset = (TouchTarget - ActionSize) / 2
private val BellIconSize = 24.dp
private val DotSize = 8.dp
private val DotRing = 1.5.dp
private val AvatarInset = 3.dp

@Composable
fun GlobalHeader(
    userName: String,
    userAvatarUrl: String?,
    onNotifications: () -> Unit,
    modifier: Modifier = Modifier,
    showNotificationDot: Boolean = true,
    showProfileAvatar: Boolean = true,
    onSettings: (() -> Unit)? = null,
    onProfileClick: (() -> Unit)? = null,
    trailingAction: (@Composable () -> Unit)? = null
) {
    val scheme = MaterialTheme.colorScheme

    Row(
        modifier = modifier.fillMaxWidth(),
        horizontalArrangement = Arrangement.SpaceBetween,
        verticalAlignment = Alignment.CenterVertically
    ) {
        AnimaBrandMark(textColor = scheme.inkStrong)

        Row(
            horizontalArrangement = Arrangement.spacedBy(4.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            NotificationAction(
                showDot = showNotificationDot,
                onClick = onNotifications
            )

            if (onSettings != null) {
                SettingsAction(onClick = onSettings)
            }

            trailingAction?.invoke()

            if (showProfileAvatar) {
                ProfileAvatar(
                    name = userName.ifBlank { "Sahabat" },
                    avatarUrl = userAvatarUrl,
                    onClick = onProfileClick
                )
            }
        }
    }
}

@Composable
private fun SettingsAction(onClick: () -> Unit) {
    val scheme = MaterialTheme.colorScheme
    Box(
        modifier = Modifier
            .size(TouchTarget)
            .clip(CircleShape)
            .semantics { contentDescription = "Pengaturan" }
            .clickable(role = Role.Button, onClick = onClick),
        contentAlignment = Alignment.Center
    ) {
        Box(
            modifier = Modifier
                .size(ActionSize)
                .background(scheme.primaryContainer, ActionShape)
                .border(1.dp, scheme.outline, ActionShape),
            contentAlignment = Alignment.Center
        ) {
            GearSymbol(tint = scheme.ink, size = 24.dp)
        }
    }
}

@Composable
private fun GearSymbol(tint: Color, size: Dp) {
    Canvas(modifier = Modifier.size(size)) {
        val cx = this.size.width / 2f
        val cy = this.size.height / 2f
        val outerR = this.size.minDimension * 0.34f
        val innerR = this.size.minDimension * 0.14f
        val toothLen = this.size.minDimension * 0.11f
        val sw = (this.size.width / 20f) * 1.75f

        drawCircle(color = tint, radius = outerR, center = Offset(cx, cy), style = Stroke(width = sw))
        drawCircle(color = tint, radius = innerR, center = Offset(cx, cy), style = Stroke(width = sw))
        for (i in 0 until 8) {
            val angle = i * PI / 4.0
            val start = Offset(
                cx + ((outerR + sw * 0.25f) * cos(angle)).toFloat(),
                cy + ((outerR + sw * 0.25f) * sin(angle)).toFloat()
            )
            val end = Offset(
                cx + ((outerR + toothLen) * cos(angle)).toFloat(),
                cy + ((outerR + toothLen) * sin(angle)).toFloat()
            )
            drawLine(color = tint, start = start, end = end, strokeWidth = sw, cap = StrokeCap.Round)
        }
    }
}

@Composable
private fun NotificationAction(
    showDot: Boolean,
    onClick: () -> Unit
) {
    val scheme = MaterialTheme.colorScheme

    val dot = animateFloatAsState(
        targetValue = if (showDot) 1f else 0f,
        animationSpec = spring(Spring.DampingRatioMediumBouncy, Spring.StiffnessMedium),
        label = "notificationDot"
    )

    Box(modifier = Modifier.size(TouchTarget)) {
        Box(
            modifier = Modifier
                .matchParentSize()
                .clip(CircleShape)
                .semantics {
                    contentDescription = "Notifikasi"
                    if (showDot) stateDescription = "Ada notifikasi baru"
                }
                .clickable(role = Role.Button, onClick = onClick),
            contentAlignment = Alignment.Center
        ) {
            Box(
                modifier = Modifier
                    .size(ActionSize)
                    .background(scheme.primaryContainer, ActionShape)
                    .border(1.dp, scheme.outline, ActionShape),
                contentAlignment = Alignment.Center
            ) {
                VectorSymbol(UiSymbol.Bell, scheme.ink, size = BellIconSize)
            }
        }

        Box(
            modifier = Modifier
                .align(Alignment.TopEnd)
                .padding(top = TouchInset, end = TouchInset)
                .size(DotSize + DotRing * 2)
                .graphicsLayer {
                    val s = dot.value
                    scaleX = s
                    scaleY = s
                    alpha = s.coerceIn(0f, 1f)
                }
                .background(scheme.background, CircleShape)
                .padding(DotRing)
                .background(ErrorRed, CircleShape)
        )
    }
}

@Composable
private fun ProfileAvatar(
    name: String,
    avatarUrl: String?,
    onClick: (() -> Unit)? = null
) {
    val scheme = MaterialTheme.colorScheme

    Box(
        modifier = Modifier
            .size(TouchTarget)
            .clip(CircleShape)
            .then(
                if (onClick != null) {
                    Modifier.clickable(role = Role.Button, onClick = onClick)
                } else {
                    Modifier
                }
            ),
        contentAlignment = Alignment.Center
    ) {
        Box(
            modifier = Modifier
                .size(ActionSize)
                .background(scheme.surface.copy(alpha = 0.92f), CircleShape)
                .border(1.dp, scheme.outline, CircleShape)
                .padding(AvatarInset),
            contentAlignment = Alignment.Center
        ) {
            UserAvatar(
                name = name,
                avatarUrl = avatarUrl,
                diameter = ActionSize - AvatarInset * 2
            )
        }
    }
}
