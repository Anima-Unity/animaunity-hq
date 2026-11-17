package com.example.animaunity_android_rust.feature.home.components

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.animaunity_android_rust.core.designsystem.components.PetPortraitPlaceholder
import com.example.animaunity_android_rust.core.designsystem.components.UiSymbol
import com.example.animaunity_android_rust.core.designsystem.components.VectorSymbol
import com.example.animaunity_android_rust.core.designsystem.illustrations.drawIntroSparkle
import com.example.animaunity_android_rust.core.designsystem.theme.AnimaFont
import com.example.animaunity_android_rust.core.designsystem.theme.AnimaSpacing

private val DsPrimary = Color(0xFFE85A3C)
private val DsSuccess = Color(0xFF4CAF7D)
private val DsInfo = Color(0xFF5BC0EB)
private val DsDark = Color(0xFF2E1F1B)
private val DsSurface = Color(0xFFFFFFFF)

internal data class AdoptionPreviewItem(
    val id: String,
    val name: String,
    val gender: String,
    val kind: String,
    val age: String,
    val city: String,
    val accent: Color
)

@Composable
internal fun HomeAdoptionSection(
    items: List<AdoptionPreviewItem>,
    isLiked: (String) -> Boolean,
    onToggleLike: (String) -> Unit,
    onOpenPets: () -> Unit,
    modifier: Modifier = Modifier
) {
    Column(
        modifier = modifier,
        verticalArrangement = Arrangement.spacedBy(9.dp)
    ) {
        HomeSectionHeader(
            title = "Rekomendasi Adopsi",
            actionLabel = "Lihat Semua",
            onAction = onOpenPets,
            modifier = Modifier.padding(horizontal = AnimaSpacing.lg),
            leadingIcon = {
                Canvas(modifier = Modifier.size(16.dp)) {
                    drawIntroSparkle(size.width / 2f, size.height / 2f, size.minDimension, DsPrimary)
                }
            }
        )

        LazyRow(
            contentPadding = PaddingValues(horizontal = AnimaSpacing.lg),
            horizontalArrangement = Arrangement.spacedBy(12.dp)
        ) {
            items(items, key = { it.id }) { item ->
                AdoptionCard(
                    item = item,
                    liked = isLiked(item.id),
                    onToggleLike = { onToggleLike(item.id) },
                    onClick = onOpenPets
                )
            }
        }
    }
}

@Composable
private fun AdoptionCard(
    item: AdoptionPreviewItem,
    liked: Boolean,
    onToggleLike: () -> Unit,
    onClick: () -> Unit
) {
    val scheme = MaterialTheme.colorScheme
    val isDark = scheme.background.red < 0.25f
    val ink = if (isDark) scheme.onBackground else DsDark
    val cardBg = if (isDark) scheme.surface else DsSurface

    Surface(
        onClick = onClick,
        shape = RoundedCornerShape(16.dp),
        color = cardBg,
        border = BorderStroke(1.dp, ink.copy(alpha = 0.12f)),
        shadowElevation = 3.dp,
        modifier = Modifier.width(160.dp)
    ) {
        Column {
            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .height(104.dp)
                    .padding(6.dp)
                    .clip(RoundedCornerShape(12.dp))
            ) {
                PetPortraitPlaceholder(
                    kind = item.kind,
                    accent = item.accent,
                    modifier = Modifier.fillMaxSize()
                )

                // Chip Available seperti pada Badges & Chips Design System
                Row(
                    modifier = Modifier
                        .align(Alignment.TopStart)
                        .padding(6.dp)
                        .clip(CircleShape)
                        .background(DsSurface.copy(alpha = 0.94f))
                        .padding(horizontal = 7.dp, vertical = 2.dp),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(4.dp)
                ) {
                    Box(
                        modifier = Modifier
                            .size(6.dp)
                            .clip(CircleShape)
                            .background(DsSuccess)
                    )
                    Text(
                        text = "Available",
                        fontSize = 9.sp,
                        fontWeight = FontWeight.SemiBold,
                        color = DsDark
                    )
                }

                Box(
                    modifier = Modifier
                        .align(Alignment.TopEnd)
                        .padding(6.dp)
                        .size(26.dp)
                        .clip(CircleShape)
                        .background(DsSurface.copy(alpha = 0.94f))
                        .border(1.dp, DsDark.copy(alpha = 0.12f), CircleShape)
                        .clickable(role = Role.Button, onClick = onToggleLike),
                    contentAlignment = Alignment.Center
                ) {
                    VectorSymbol(
                        symbol = if (liked) UiSymbol.HeartFilled else UiSymbol.HeartOutline,
                        tint = if (liked) DsPrimary else DsDark,
                        size = 13.dp
                    )
                }
            }

            Column(
                modifier = Modifier.padding(
                    start = 10.dp,
                    end = 10.dp,
                    top = 2.dp,
                    bottom = 10.dp
                ),
                verticalArrangement = Arrangement.spacedBy(3.dp)
            ) {
                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(AnimaSpacing.xs)
                ) {
                    Text(
                        text = item.name,
                        fontSize = AnimaFont.bodyLg,
                        fontWeight = FontWeight.Bold,
                        color = ink,
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis
                    )

                    Text(
                        text = item.gender,
                        fontSize = AnimaFont.body,
                        fontWeight = FontWeight.Bold,
                        color = if (item.gender == "♂") DsInfo else DsPrimary
                    )
                }

                Text(
                    text = "${item.age} • ${item.kind}",
                    fontSize = AnimaFont.small,
                    color = ink.copy(alpha = 0.66f),
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis
                )

                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(3.dp)
                ) {
                    VectorSymbol(
                        symbol = UiSymbol.Pin,
                        tint = DsPrimary,
                        size = 10.dp
                    )

                    Text(
                        text = item.city,
                        fontSize = AnimaFont.small,
                        color = ink.copy(alpha = 0.72f),
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis
                    )
                }

                Row(
                    modifier = Modifier
                        .padding(top = 5.dp)
                        .fillMaxWidth()
                        .clip(CircleShape)
                        .background(DsPrimary)
                        .padding(horizontal = 10.dp, vertical = 6.dp),
                    horizontalArrangement = Arrangement.Center,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Text(
                        text = "Adopsi Sekarang",
                        fontSize = AnimaFont.small,
                        fontWeight = FontWeight.SemiBold,
                        color = Color.White,
                        maxLines = 1
                    )
                    VectorSymbol(
                        symbol = UiSymbol.ArrowRight,
                        tint = Color.White,
                        size = 11.dp,
                        modifier = Modifier.padding(start = AnimaSpacing.xs)
                    )
                }
            }
        }
    }
}
