package com.example.animaunity_android_rust.app.shell.components

import androidx.compose.animation.core.Spring
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.spring
import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.interaction.collectIsPressedAsState
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.semantics.stateDescription
import androidx.compose.ui.unit.dp
import com.example.animaunity_android_rust.core.designsystem.components.UiSymbol
import com.example.animaunity_android_rust.core.designsystem.components.VectorSymbol
import com.example.animaunity_android_rust.core.designsystem.illustrations.AnimaBrandMark

private val DsPrimary = Color(0xFFE85A3C)
private val DsDark = Color(0xFF2E1F1B)
private val DsSurface = Color(0xFFFFFFFF)

@Suppress("UNUSED_PARAMETER")
@Composable
fun GlobalHeader(
    userName: String = "",
    userAvatarUrl: String? = null,
    onNotifications: () -> Unit,
    modifier: Modifier = Modifier,
    showNotificationDot: Boolean = true,
    showNotifications: Boolean = true,
    showProfileAvatar: Boolean = false,
    onSettings: (() -> Unit)? = null,
    onProfileClick: (() -> Unit)? = null,
    trailingAction: (@Composable () -> Unit)? = null
) {
    val scheme = MaterialTheme.colorScheme
    val isDark = scheme.background.red < 0.25f
    val ink = if (isDark) scheme.onBackground else DsDark

    Row(
        modifier = modifier.fillMaxWidth(),
        horizontalArrangement = Arrangement.SpaceBetween,
        verticalAlignment = Alignment.CenterVertically
    ) {
        AnimaBrandMark(textColor = ink)

        Row(
            horizontalArrangement = Arrangement.spacedBy(6.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            if (showNotifications) {
                NotificationAction(
                    showDot = showNotificationDot,
                    onClick = onNotifications
                )
            }
            trailingAction?.invoke()
        }
    }
}

@Composable
private fun NotificationAction(
    showDot: Boolean,
    onClick: () -> Unit
) {
    val scheme = MaterialTheme.colorScheme
    val isDark = scheme.background.red < 0.25f
    val ink = if (isDark) scheme.onBackground else DsDark
    val pillBg = if (isDark) scheme.surface else DsSurface

    val interaction = remember { MutableInteractionSource() }
    val pressed by interaction.collectIsPressedAsState()
    val pressScale = animateFloatAsState(
        targetValue = if (pressed) 0.92f else 1f,
        animationSpec = spring(Spring.DampingRatioMediumBouncy, Spring.StiffnessMedium),
        label = "notif_press"
    )
    val dot = animateFloatAsState(
        targetValue = if (showDot) 1f else 0f,
        animationSpec = spring(Spring.DampingRatioMediumBouncy, Spring.StiffnessMedium),
        label = "notificationDot"
    )

    Box(
        modifier = Modifier
            .size(44.dp)
            .graphicsLayer {
                scaleX = pressScale.value
                scaleY = pressScale.value
            },
        contentAlignment = Alignment.Center
    ) {
        Surface(
            modifier = Modifier
                .size(38.dp)
                .clip(CircleShape)
                .semantics {
                    contentDescription = "Notifikasi"
                    if (showDot) stateDescription = "Ada notifikasi baru"
                }
                .clickable(
                    interactionSource = interaction,
                    indication = null,
                    role = Role.Button,
                    onClick = onClick
                ),
            shape = CircleShape,
            color = pillBg,
            border = BorderStroke(1.dp, ink.copy(alpha = 0.16f)),
            shadowElevation = 2.dp
        ) {
            Box(contentAlignment = Alignment.Center) {
                VectorSymbol(
                    symbol = UiSymbol.Bell,
                    tint = ink,
                    size = 19.dp
                )
                if (dot.value > 0.01f) {
                    Box(
                        modifier = Modifier
                            .align(Alignment.TopEnd)
                            .padding(top = 7.dp, end = 7.dp)
                            .size(8.dp)
                            .graphicsLayer {
                                scaleX = dot.value
                                scaleY = dot.value
                            }
                            .clip(CircleShape)
                            .background(DsPrimary)
                            .border(1.5.dp, pillBg, CircleShape)
                    )
                }
            }
        }
    }
}
