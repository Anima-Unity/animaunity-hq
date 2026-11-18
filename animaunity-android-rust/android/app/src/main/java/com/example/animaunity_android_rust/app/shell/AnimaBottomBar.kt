package com.example.animaunity_android_rust.app.shell

import androidx.compose.animation.core.Animatable
import androidx.compose.animation.core.spring
import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.semantics.Role
import coil.compose.SubcomposeAsyncImage
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

private val BarHeight = 68.dp
private val DsPrimary = Color(0xFFE85A3C)
private val DsDark = Color(0xFF2E1F1B)
private val DsSurface = Color(0xFFFFFFFF)

@Composable
internal fun AnimaBottomBar(
    selected: HomeTab,
    darkTheme: Boolean,
    onSelect: (HomeTab) -> Unit,
    userAvatarUrl: String? = null,
    userName: String = ""
) {
    val scheme = MaterialTheme.colorScheme
    val isDark = darkTheme || scheme.background.red < 0.25f
    val ink = if (isDark) scheme.onBackground else DsDark
    val cardBg = if (isDark) scheme.surface else DsSurface
    val tabs = HomeTab.entries

    val palette = NavIconPalette(
        primary = DsPrimary,
        soft = DsPrimary.copy(alpha = 0.35f),
        accent = DsPrimary
    )

    val position = remember { Animatable(selected.ordinal.toFloat()) }
    LaunchedEffect(selected) {
        position.animateTo(
            targetValue = selected.ordinal.toFloat(),
            animationSpec = spring(dampingRatio = 0.8f, stiffness = 400f)
        )
    }

    Box(
        modifier = Modifier
            .fillMaxWidth()
            .navigationBarsPadding()
            .padding(horizontal = 16.dp, vertical = 8.dp),
        contentAlignment = Alignment.Center
    ) {
        Surface(
            modifier = Modifier
                .fillMaxWidth()
                .height(BarHeight),
            shape = RoundedCornerShape(24.dp),
            color = cardBg,
            border = BorderStroke(1.dp, ink.copy(alpha = 0.12f)),
            shadowElevation = 8.dp
        ) {
            Row(
                modifier = Modifier
                    .fillMaxSize()
                    .padding(horizontal = 6.dp),
                horizontalArrangement = Arrangement.SpaceAround,
                verticalAlignment = Alignment.CenterVertically
            ) {
                tabs.forEach { tab ->
                    val isSelected = tab == selected
                    val itemColor = if (isSelected) DsPrimary else ink.copy(alpha = 0.60f)
                    val navKind = when (tab) {
                        HomeTab.Home -> NavIconKind.Home
                        HomeTab.Pets -> NavIconKind.Pets
                        HomeTab.Community -> NavIconKind.Community
                        HomeTab.VetCare -> NavIconKind.VetCare
                        HomeTab.Profile -> NavIconKind.Profile
                    }

                    Column(
                        modifier = Modifier
                            .weight(1f)
                            .height(BarHeight)
                            .clip(RoundedCornerShape(16.dp))
                            .clickable(
                                interactionSource = remember { MutableInteractionSource() },
                                indication = null,
                                role = Role.Tab,
                                onClick = { onSelect(tab) }
                            ),
                        horizontalAlignment = Alignment.CenterHorizontally,
                        verticalArrangement = Arrangement.Center
                    ) {
                        Box(contentAlignment = Alignment.Center) {
                            val cleanAvatarUrl = userAvatarUrl?.trim()?.takeIf { it.isNotEmpty() }
                            if (tab == HomeTab.Profile && cleanAvatarUrl != null) {
                                SubcomposeAsyncImage(
                                    model = cleanAvatarUrl,
                                    contentDescription = "Foto Profil ${userName.ifBlank { "Pengguna" }}",
                                    contentScale = ContentScale.Crop,
                                    modifier = Modifier
                                        .size(24.dp)
                                        .clip(CircleShape)
                                        .border(
                                            width = if (isSelected) 1.6.dp else 1.dp,
                                            color = if (isSelected) DsPrimary else ink.copy(alpha = 0.35f),
                                            shape = CircleShape
                                        ),
                                    loading = {
                                        AnimaNavIcon(
                                            kind = NavIconKind.Profile,
                                            palette = palette,
                                            iconSize = 24.dp
                                        )
                                    },
                                    error = {
                                        AnimaNavIcon(
                                            kind = NavIconKind.Profile,
                                            palette = palette,
                                            iconSize = 24.dp
                                        )
                                    }
                                )
                            } else {
                                AnimaNavIcon(
                                    kind = navKind,
                                    palette = palette,
                                    iconSize = 24.dp
                                )
                            }
                        }

                        Text(
                            text = tab.label,
                            fontSize = 11.sp,
                            fontWeight = if (isSelected) FontWeight.Bold else FontWeight.Medium,
                            color = itemColor,
                            maxLines = 1,
                            overflow = TextOverflow.Ellipsis,
                            textAlign = TextAlign.Center,
                            modifier = Modifier.padding(top = 2.dp)
                        )

                        Box(
                            modifier = Modifier
                                .padding(top = 3.dp)
                                .size(width = if (isSelected) 16.dp else 0.dp, height = 2.5.dp)
                                .clip(CircleShape)
                                .background(DsPrimary)
                        )
                    }
                }
            }
        }
    }
}
