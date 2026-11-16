package com.example.animaunity_android_rust.feature.home.components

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
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.animaunity_android_rust.core.designsystem.components.UiSymbol
import com.example.animaunity_android_rust.core.designsystem.components.VectorSymbol
import com.example.animaunity_android_rust.core.designsystem.illustrations.CutePetPortrait
import com.example.animaunity_android_rust.core.designsystem.theme.AccentPink
import com.example.animaunity_android_rust.core.designsystem.theme.BrandGreen
import com.example.animaunity_android_rust.core.designsystem.theme.ErrorRed
import com.example.animaunity_android_rust.core.designsystem.theme.InfoBlue
import com.example.animaunity_android_rust.core.designsystem.theme.InkGreen

internal data class AdoptionPreviewItem(
    val id: String,
    val name: String,
    val gender: String,
    val kind: String,
    val ageCity: String,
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
        verticalArrangement = Arrangement.spacedBy(7.dp)
    ) {
        HomeSectionHeader(
            title = "Rekomendasi Adopsi",
            actionLabel = "Lihat Semua",
            onAction = onOpenPets,
            modifier = Modifier.padding(horizontal = 16.dp),
            leadingIcon = {
                Text(
                    text = "♥",
                    fontSize = 16.sp,
                    color = AccentPink
                )
            }
        )

        LazyRow(
            contentPadding = PaddingValues(horizontal = 16.dp),
            horizontalArrangement = Arrangement.spacedBy(8.dp)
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
        shape = RoundedCornerShape(14.dp),
        color = scheme.surface,
        border = BorderStroke(1.dp, scheme.outline),
        shadowElevation = 1.dp,
        modifier = Modifier.width(110.dp)
    ) {
        Column {
            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .height(58.dp)
            ) {
                CutePetPortrait(
                    kind = item.kind,
                    accent = item.accent,
                    modifier = Modifier.fillMaxSize()
                )

                Box(
                    modifier = Modifier
                        .align(Alignment.TopEnd)
                        .padding(5.dp)
                        .size(26.dp)
                        .clip(CircleShape)
                        .background(Color.White.copy(alpha = 0.94f))
                        .clickable(
                            onClick = onToggleLike
                        ),
                    contentAlignment = Alignment.Center
                ) {
                    VectorSymbol(
                        symbol = if (liked) UiSymbol.HeartFilled else UiSymbol.HeartOutline,
                        tint = if (liked) ErrorRed else InkGreen,
                        size = 13.dp
                    )
                }
            }

            Column(
                modifier = Modifier.padding(
                    horizontal = 8.dp,
                    vertical = 6.dp
                ),
                verticalArrangement = Arrangement.spacedBy(2.dp)
            ) {
                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(4.dp)
                ) {
                    Text(
                        text = item.name,
                        fontSize = 11.sp,
                        fontWeight = FontWeight.Bold,
                        color = scheme.onSurface,
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis
                    )

                    Text(
                        text = item.gender,
                        fontSize = 10.5.sp,
                        fontWeight = FontWeight.Bold,
                        color = if (item.gender == "♂") InfoBlue else AccentPink
                    )
                }

                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(3.dp)
                ) {
                    VectorSymbol(
                        symbol = UiSymbol.Pin,
                        tint = BrandGreen,
                        size = 9.dp
                    )

                    Text(
                        text = item.ageCity,
                        fontSize = 8.8.sp,
                        color = scheme.onSurfaceVariant,
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis
                    )
                }
            }
        }
    }
}
