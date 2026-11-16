package com.example.animaunity_android_rust.feature.home.components
import com.example.animaunity_android_rust.core.designsystem.theme.ink
import com.example.animaunity_android_rust.core.designsystem.theme.inkStrong
import com.example.animaunity_android_rust.core.designsystem.theme.AnimaAlpha
import com.example.animaunity_android_rust.core.designsystem.theme.AnimaFont
import com.example.animaunity_android_rust.core.designsystem.theme.AnimaSpacing

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.itemsIndexed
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
import com.example.animaunity_android_rust.core.designsystem.components.PetPortraitPlaceholder
import com.example.animaunity_android_rust.core.designsystem.illustrations.drawIntroPaw
import com.example.animaunity_android_rust.core.designsystem.theme.AccentPink
import com.example.animaunity_android_rust.core.designsystem.theme.BrandGreen
import com.example.animaunity_android_rust.core.designsystem.theme.ForestGreen
import com.example.animaunity_android_rust.core.designsystem.theme.InfoBlue
import com.example.animaunity_android_rust.core.designsystem.theme.InkGreen
import com.example.animaunity_android_rust.core.designsystem.theme.SuccessGreen
import com.example.animaunity_android_rust.core.designsystem.theme.WarningAmber
import com.example.animaunity_android_rust.core.model.PetUi

@Composable
internal fun HomePetsSection(
    pets: List<PetUi>,
    selectedPetIndex: Int,
    onPetSelected: (Int) -> Unit,
    onOpenPets: () -> Unit,
    modifier: Modifier = Modifier
) {
    Column(
        modifier = modifier,
        verticalArrangement = Arrangement.spacedBy(10.dp)
    ) {
        HomeSectionHeader(
            title = "Hewan Peliharaan",
            actionLabel = "Kelola",
            onAction = onOpenPets,
            modifier = Modifier.padding(horizontal = AnimaSpacing.lg),
            leadingIcon = {
                val inkColor = androidx.compose.material3.MaterialTheme.colorScheme.ink; Canvas(modifier = Modifier.size(18.dp)) {
                    drawIntroPaw(size.width / 2f, size.height / 2f, size.minDimension, inkColor)
                }
            }
        )

        LazyRow(
            contentPadding = PaddingValues(horizontal = AnimaSpacing.lg),
            horizontalArrangement = Arrangement.spacedBy(10.dp)
        ) {
            itemsIndexed(pets, key = { _, pet -> pet.id }) { index, pet ->
                PetSummaryCard(
                    pet = pet,
                    index = index,
                    isSelected = index == selectedPetIndex,
                    onClick = {
                        onPetSelected(index)
                        onOpenPets()
                    }
                )
            }

            item(key = "add_pet_tile") {
                Surface(
                    onClick = onOpenPets,
                    shape = MaterialTheme.shapes.medium,
                    color = MaterialTheme.colorScheme.surface,
                    border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline.copy(alpha = AnimaAlpha.outlineSoft)),
                    modifier = Modifier
                        .width(88.dp)
                        .height(92.dp)
                ) {
                    Column(
                        modifier = Modifier
                            .fillMaxSize()
                            .padding(AnimaSpacing.sm),
                        horizontalAlignment = Alignment.CenterHorizontally,
                        verticalArrangement = Arrangement.Center
                    ) {
                        Box(
                            modifier = Modifier
                                .size(30.dp)
                                .clip(CircleShape)
                                .background(MaterialTheme.colorScheme.primary),
                            contentAlignment = Alignment.Center
                        ) {
                            VectorSymbol(
                                symbol = UiSymbol.Plus,
                                tint = MaterialTheme.colorScheme.onPrimary,
                                size = 16.dp
                            )
                        }

                        Text(
                            text = "Tambah",
                            modifier = Modifier.padding(top = 6.dp),
                            fontSize = AnimaFont.small,
                            lineHeight = 12.sp,
                            fontWeight = FontWeight.SemiBold,
                            color = MaterialTheme.colorScheme.onSurface
                        )
                    }
                }
            }
        }
    }
}

@Composable
private fun PetSummaryCard(
    pet: PetUi,
    index: Int,
    isSelected: Boolean,
    onClick: () -> Unit
) {
    val scheme = MaterialTheme.colorScheme
    val isHealthy = index % 2 == 0
    val genderSymbol = if (index % 2 == 0) "♀" else "♂"
    val genderColor = if (index % 2 == 0) AccentPink else InfoBlue
    val statusColor = if (isHealthy) SuccessGreen else WarningAmber
    val statusLabel = if (isHealthy) "Sehat" else "Perawatan"

    Surface(
        onClick = onClick,
        shape = MaterialTheme.shapes.medium,
        color = scheme.surface,
        border = BorderStroke(
            width = if (isSelected) 1.5.dp else 1.dp,
            color = if (isSelected) scheme.primary else scheme.outline.copy(alpha = AnimaAlpha.outlineSoft)
        ),
        shadowElevation = if (isSelected) 2.dp else 1.dp,
        modifier = Modifier
            .width(198.dp)
            .height(92.dp)
    ) {
        Row(
            modifier = Modifier
                .fillMaxSize()
                .padding(horizontal = 10.dp, vertical = 10.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(10.dp)
        ) {
            Box(
                modifier = Modifier
                    .size(56.dp)
                    .clip(CircleShape)
                    .border(2.dp, pet.accent.copy(alpha = 0.85f), CircleShape)
                    .padding(AnimaSpacing.xxs)
                    .clip(CircleShape)
            ) {
                PetPortraitPlaceholder(
                    kind = pet.kind,
                    accent = pet.accent,
                    modifier = Modifier.fillMaxSize()
                )
            }

            Column(
                modifier = Modifier.weight(1f),
                verticalArrangement = Arrangement.spacedBy(3.dp)
            ) {
                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(AnimaSpacing.xs)
                ) {
                    Text(
                        text = pet.name,
                        fontSize = AnimaFont.bodyLg,
                        fontWeight = FontWeight.Bold,
                        color = scheme.onSurface,
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis,
                        modifier = Modifier.weight(1f, fill = false)
                    )
                    Text(
                        text = genderSymbol,
                        fontSize = AnimaFont.body,
                        fontWeight = FontWeight.Bold,
                        color = genderColor
                    )
                }

                Text(
                    text = "${pet.kind} • ${pet.age}",
                    fontSize = AnimaFont.small,
                    color = scheme.onSurfaceVariant,
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis
                )

                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(6.dp)
                ) {
                    Row(
                        modifier = Modifier
                            .clip(CircleShape)
                            .background(statusColor.copy(alpha = 0.14f))
                            .padding(horizontal = 7.dp, vertical = 3.dp),
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.spacedBy(AnimaSpacing.xs)
                    ) {
                        Box(
                            modifier = Modifier
                                .size(12.dp)
                                .clip(CircleShape)
                                .background(statusColor),
                            contentAlignment = Alignment.Center
                        ) {
                            VectorSymbol(
                                symbol = UiSymbol.Check,
                                tint = Color.White,
                                size = 8.dp
                            )
                        }
                        Text(
                            text = statusLabel,
                            fontSize = AnimaFont.small,
                            fontWeight = FontWeight.SemiBold,
                            color = if (isHealthy) androidx.compose.material3.MaterialTheme.colorScheme.inkStrong else androidx.compose.material3.MaterialTheme.colorScheme.ink
                        )
                    }

                    VectorSymbol(
                        symbol = UiSymbol.ArrowRight,
                        tint = androidx.compose.material3.MaterialTheme.colorScheme.inkStrong,
                        size = 12.dp
                    )
                }
            }
        }
    }
}
