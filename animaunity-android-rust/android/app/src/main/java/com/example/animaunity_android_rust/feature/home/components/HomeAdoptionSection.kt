package com.example.animaunity_android_rust.feature.home.components
import com.example.animaunity_android_rust.core.designsystem.theme.inkStrong
import com.example.animaunity_android_rust.core.designsystem.theme.AnimaAlpha
import com.example.animaunity_android_rust.core.designsystem.theme.AnimaFont
import com.example.animaunity_android_rust.core.designsystem.theme.AnimaSpacing

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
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
import com.example.animaunity_android_rust.core.designsystem.components.UiSymbol
import com.example.animaunity_android_rust.core.designsystem.components.VectorSymbol
import com.example.animaunity_android_rust.core.designsystem.components.PetPortraitPlaceholder
import com.example.animaunity_android_rust.core.designsystem.theme.AccentPink
import com.example.animaunity_android_rust.core.designsystem.theme.ErrorRed
import com.example.animaunity_android_rust.core.designsystem.theme.ForestGreen
import com.example.animaunity_android_rust.core.designsystem.theme.InfoBlue
import com.example.animaunity_android_rust.core.designsystem.theme.InkGreen
import com.example.animaunity_android_rust.core.designsystem.theme.Mint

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
                VectorSymbol(
                    symbol = UiSymbol.HeartFilled,
                    tint = AccentPink,
                    size = 16.dp
                )
            }
        )

        LazyRow(
            contentPadding = PaddingValues(horizontal = AnimaSpacing.lg),
            horizontalArrangement = Arrangement.spacedBy(10.dp)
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

    Surface(
        onClick = onClick,
        shape = MaterialTheme.shapes.medium,
        color = scheme.surface,
        border = BorderStroke(1.dp, scheme.outline.copy(alpha = AnimaAlpha.outlineSoft)),
        shadowElevation = 2.dp,
        modifier = Modifier.width(152.dp)
    ) {
        Column {
            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .height(104.dp)
                    .padding(6.dp)
                    .clip(MaterialTheme.shapes.small)
            ) {
                PetPortraitPlaceholder(
                    kind = item.kind,
                    accent = item.accent,
                    modifier = Modifier.fillMaxSize()
                )

                Box(
                    modifier = Modifier
                        .align(Alignment.TopEnd)
                        .padding(6.dp)
                        .size(28.dp)
                        .clip(CircleShape)
                        .background(Color.White.copy(alpha = 0.94f))
                        .clickable(
                            role = Role.Button,
                            onClick = onToggleLike
                        ),
                    contentAlignment = Alignment.Center
                ) {
                    VectorSymbol(
                        symbol = if (liked) UiSymbol.HeartFilled else UiSymbol.HeartOutline,
                        tint = if (liked) ErrorRed else InkGreen,
                        size = 14.dp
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
                        color = scheme.onSurface,
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis
                    )

                    Text(
                        text = item.gender,
                        fontSize = AnimaFont.body,
                        fontWeight = FontWeight.Bold,
                        color = if (item.gender == "♂") InfoBlue else AccentPink
                    )
                }

                Text(
                    text = "${item.kind} • ${item.age}",
                    fontSize = AnimaFont.small,
                    color = scheme.onSurfaceVariant,
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis
                )

                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(3.dp)
                ) {
                    VectorSymbol(
                        symbol = UiSymbol.Pin,
                        tint = androidx.compose.material3.MaterialTheme.colorScheme.inkStrong,
                        size = 10.dp
                    )

                    Text(
                        text = item.city,
                        fontSize = AnimaFont.small,
                        color = scheme.onSurfaceVariant,
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis
                    )
                }

                Row(
                    modifier = Modifier
                        .padding(top = 5.dp)
                        .fillMaxWidth()
                        .clip(CircleShape)
                        .background(scheme.primary)
                        .padding(horizontal = 10.dp, vertical = 6.dp),
                    horizontalArrangement = Arrangement.Center,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Text(
                        text = "Adopsi Sekarang",
                        fontSize = AnimaFont.small,
                        fontWeight = FontWeight.SemiBold,
                        color = scheme.onPrimary,
                        maxLines = 1
                    )
                    VectorSymbol(
                        symbol = UiSymbol.ArrowRight,
                        tint = scheme.onPrimary,
                        size = 11.dp,
                        modifier = Modifier.padding(start = AnimaSpacing.xs)
                    )
                }
            }
        }
    }
}
