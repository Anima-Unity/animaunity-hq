package com.example.animaunity_android_rust.app.shell.components

import androidx.compose.animation.core.Spring
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.spring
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
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.semantics.stateDescription
import androidx.compose.ui.unit.dp
import com.example.animaunity_android_rust.core.designsystem.components.UiSymbol
import com.example.animaunity_android_rust.core.designsystem.components.VectorSymbol
import com.example.animaunity_android_rust.core.designsystem.illustrations.AnimaBrandMark
import com.example.animaunity_android_rust.core.designsystem.theme.ErrorRed
import com.example.animaunity_android_rust.core.designsystem.theme.ink
import com.example.animaunity_android_rust.core.designsystem.theme.inkStrong

private val ActionSize = 40.dp
private val ActionShape = RoundedCornerShape(14.dp)
private val TouchTarget = 48.dp
private val TouchInset = (TouchTarget - ActionSize) / 2
private val BellIconSize = 24.dp
private val DotSize = 8.dp
private val DotRing = 1.5.dp

/**
 * Header global: logo + notifikasi. Pengaturan dan avatar sudah dipindah
 * (avatar ke tab Profile di bottom nav). Parameter userName, userAvatarUrl,
 * showProfileAvatar, onSettings, onProfileClick dipertahankan hanya agar
 * pemanggil lama tetap kompatibel; tidak dipakai.
 */
@Suppress("UNUSED_PARAMETER")
@Composable
fun GlobalHeader(
    userName: String = "",
    userAvatarUrl: String? = null,
    onNotifications: () -> Unit,
    modifier: Modifier = Modifier,
    showNotificationDot: Boolean = true,
    showProfileAvatar: Boolean = false,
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
