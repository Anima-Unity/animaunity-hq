package com.example.animaunity_android_rust.app.shell.components

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.material3.MaterialTheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.unit.dp
import com.example.animaunity_android_rust.core.designsystem.components.UiSymbol
import com.example.animaunity_android_rust.core.designsystem.components.UserAvatar
import com.example.animaunity_android_rust.core.designsystem.components.VectorSymbol
import com.example.animaunity_android_rust.core.designsystem.illustrations.AnimaBrandMark
import com.example.animaunity_android_rust.core.designsystem.theme.ErrorRed

@Composable
fun GlobalHeader(
    userName: String,
    userAvatarUrl: String?,
    onNotifications: () -> Unit,
    modifier: Modifier = Modifier,
    showNotificationDot: Boolean = true,
    trailingAction: (@Composable () -> Unit)? = null
) {
    val scheme = MaterialTheme.colorScheme

    Row(
        modifier = modifier.fillMaxWidth(),
        horizontalArrangement = Arrangement.SpaceBetween,
        verticalAlignment = Alignment.CenterVertically
    ) {
        AnimaBrandMark(textColor = scheme.onBackground)

        Row(
            horizontalArrangement = Arrangement.spacedBy(8.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            Box(
                modifier = Modifier
                    .size(32.dp)
                    .clip(CircleShape)
                    .background(scheme.surface.copy(alpha = 0.92f))
                    .border(1.dp, scheme.outline, CircleShape)
                    .clickable(role = Role.Button, onClick = onNotifications),
                contentAlignment = Alignment.Center
            ) {
                VectorSymbol(UiSymbol.Bell, scheme.onSurface, size = 16.dp)

                if (showNotificationDot) {
                    Box(
                        modifier = Modifier
                            .align(Alignment.TopEnd)
                            .size(7.dp)
                            .clip(CircleShape)
                            .background(ErrorRed)
                    )
                }
            }

            trailingAction?.invoke()

            UserAvatar(
                name = userName.ifBlank { "Sahabat" },
                avatarUrl = userAvatarUrl,
                diameter = 32.dp,
                modifier = Modifier.border(1.5.dp, scheme.surface, CircleShape)
            )
        }
    }
}
