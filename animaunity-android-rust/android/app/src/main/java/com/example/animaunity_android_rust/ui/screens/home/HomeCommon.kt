package com.example.animaunity_android_rust.ui.screens.home

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.TransformOrigin
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.animaunity_android_rust.ui.screens.drawIntroHeart
import com.example.animaunity_android_rust.ui.screens.drawIntroPaw
import com.example.animaunity_android_rust.ui.theme.AccentLavender
import com.example.animaunity_android_rust.ui.theme.AccentPink
import com.example.animaunity_android_rust.ui.theme.AccentYellow
import com.example.animaunity_android_rust.ui.theme.AquaBottom
import com.example.animaunity_android_rust.ui.theme.AquaTop
import com.example.animaunity_android_rust.ui.theme.BubblegumBottom
import com.example.animaunity_android_rust.ui.theme.BubblegumTop
import com.example.animaunity_android_rust.ui.theme.CaveatFont
import com.example.animaunity_android_rust.ui.theme.CreamBottom
import com.example.animaunity_android_rust.ui.theme.CreamTop
import com.example.animaunity_android_rust.ui.theme.InkGreen
import com.example.animaunity_android_rust.ui.theme.SunnyBottom
import com.example.animaunity_android_rust.ui.theme.SunnyTop

/** Warna header per tab, mengikuti 4 slide onboarding. [accent] dipakai untuk hati di samping judul. */
internal data class TabStyle(val top: Color, val bottom: Color, val accent: Color)

internal val HomeStyle = TabStyle(SunnyTop, SunnyBottom, AccentPink)
internal val PetsStyle = TabStyle(AquaTop, AquaBottom, InkGreen)
internal val CommunityStyle = TabStyle(BubblegumTop, BubblegumBottom, AccentYellow)
internal val ProfileStyle = TabStyle(CreamTop, CreamBottom, AccentPink)

/** Header pastel bersudut bawah membulat. Gradien menjangkau status bar (edge-to-edge). */
@Composable
internal fun TabHeader(
    title: String,
    style: TabStyle,
    modifier: Modifier = Modifier,
    subtitle: String? = null,
    trailing: (@Composable () -> Unit)? = null
) {
    Box(
        modifier = modifier
            .fillMaxWidth()
            .clip(RoundedCornerShape(bottomStart = 28.dp, bottomEnd = 28.dp))
            .background(Brush.verticalGradient(listOf(style.top, style.bottom)))
            .statusBarsPadding()
            .padding(start = 24.dp, end = 24.dp, top = 12.dp, bottom = 22.dp)
    ) {
        Row(verticalAlignment = Alignment.Top) {
            Column(modifier = Modifier.weight(1f)) {
                Row(verticalAlignment = Alignment.Top) {
                    Text(
                        text = title,
                        fontFamily = CaveatFont,
                        fontWeight = FontWeight.Bold,
                        fontSize = 40.sp,
                        lineHeight = 44.sp,
                        color = InkGreen,
                        modifier = Modifier
                            .weight(1f, fill = false)
                            .graphicsLayer {
                                rotationZ = -3f
                                transformOrigin = TransformOrigin(0f, 0.5f)
                            }
                    )
                    Spacer(Modifier.width(8.dp))
                    Canvas(
                        modifier = Modifier
                            .padding(top = 6.dp)
                            .size(24.dp)
                    ) {
                        drawIntroHeart(size.width / 2f, size.height / 2f, size.minDimension, style.accent)
                    }
                }

                if (subtitle != null) {
                    Spacer(Modifier.size(6.dp))
                    Text(
                        text = subtitle,
                        style = MaterialTheme.typography.bodyMedium,
                        color = InkGreen.copy(alpha = 0.85f)
                    )
                }
            }

            if (trailing != null) {
                Spacer(Modifier.width(12.dp))
                trailing()
            }
        }
    }
}

/** Tombol pill kecil di pojok kanan header, mis. "+ Tambah". */
@Composable
internal fun HeaderPill(label: String, onClick: () -> Unit, modifier: Modifier = Modifier) {
    Box(
        modifier = modifier
            .heightIn(min = 48.dp)
            .clip(CircleShape)
            .background(InkGreen)
            .clickable(role = Role.Button, onClick = onClick)
            .padding(horizontal = 18.dp),
        contentAlignment = Alignment.Center
    ) {
        Text(
            text = label,
            style = MaterialTheme.typography.labelLarge,
            color = Color.White
        )
    }
}

@Composable
internal fun SectionHeader(
    title: String,
    modifier: Modifier = Modifier,
    actionLabel: String? = null,
    onAction: () -> Unit = {}
) {
    Row(
        modifier = modifier
            .fillMaxWidth()
            .heightIn(min = 40.dp),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.SpaceBetween
    ) {
        Text(
            text = title,
            style = MaterialTheme.typography.titleLarge,
            color = MaterialTheme.colorScheme.onBackground
        )
        if (actionLabel != null) {
            TextButton(onClick = onAction) {
                Text(actionLabel, style = MaterialTheme.typography.labelLarge)
            }
        }
    }
}

/** Avatar bulat berwarna dengan cap kaki, untuk hewan. */
@Composable
internal fun PetAvatar(accent: Color, diameter: Dp, modifier: Modifier = Modifier) {
    Box(
        modifier = modifier
            .size(diameter)
            .clip(CircleShape)
            .background(accent),
        contentAlignment = Alignment.Center
    ) {
        Canvas(Modifier.size(diameter * 0.5f)) {
            drawIntroPaw(size.width / 2f, size.height / 2f, size.minDimension, InkGreen)
        }
    }
}

private val AvatarPalette = listOf(AccentYellow, AccentPink, AccentLavender)

/** Avatar bulat dengan huruf pertama nama; warnanya konsisten per nama. */
@Composable
internal fun InitialAvatar(name: String, diameter: Dp, modifier: Modifier = Modifier) {
    val color = AvatarPalette[(name.hashCode() and 0x7fffffff) % AvatarPalette.size]
    Box(
        modifier = modifier
            .size(diameter)
            .clip(CircleShape)
            .background(color),
        contentAlignment = Alignment.Center
    ) {
        Text(
            text = name.trim().firstOrNull()?.uppercase() ?: "?",
            style = if (diameter >= 56.dp) {
                MaterialTheme.typography.titleLarge
            } else {
                MaterialTheme.typography.titleMedium
            },
            color = InkGreen
        )
    }
}
