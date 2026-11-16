package com.example.animaunity_android_rust.feature.home.components

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.layout.height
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
import com.example.animaunity_android_rust.core.designsystem.illustrations.CutePetPortrait
import com.example.animaunity_android_rust.core.designsystem.components.UiSymbol
import com.example.animaunity_android_rust.core.designsystem.components.VectorSymbol
import com.example.animaunity_android_rust.core.designsystem.theme.BrandGreen
import com.example.animaunity_android_rust.core.designsystem.theme.InfoBlue
import com.example.animaunity_android_rust.core.designsystem.theme.AccentPink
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
            modifier = Modifier.padding(horizontal = 16.dp),
            leadingIcon = {
                Text(text = "🐾", fontSize = 17.sp)
            }
        )

        LazyRow(
            contentPadding = PaddingValues(horizontal = 16.dp),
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
                    shape = RoundedCornerShape(16.dp),
                    color = MaterialTheme.colorScheme.surface,
                    border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline),
                    modifier = Modifier
                        .width(88.dp)
                        .height(88.dp)
                ) {
                    Column(
                        modifier = Modifier
                            .fillMaxSize()
                            .padding(8.dp),
                        horizontalAlignment = Alignment.CenterHorizontally,
                        verticalArrangement = Arrangement.Center
                    ) {
                        Box(
                            modifier = Modifier
                                .size(30.dp)
                                .clip(CircleShape)
                                .background(BrandGreen),
                            contentAlignment = Alignment.Center
                        ) {
                            VectorSymbol(
                                symbol = UiSymbol.Plus,
                                tint = Color.White,
                                size = 16.dp
                            )
                        }

                        Text(
                            text = "Tambah Hewan",
                            modifier = Modifier.padding(top = 6.dp),
                            fontSize = 10.sp,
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
    val genderSymbol = if (index % 2 == 0) "♂" else "♀"
    val genderColor = if (index % 2 == 0) InfoBlue else AccentPink
    val ageLabel = if (index == 0) "2 bulan" else pet.age
    val statusColor = if (isHealthy) SuccessGreen else WarningAmber
    val statusLabel = if (isHealthy) "Sehat" else "Perawatan"

    Surface(
        onClick = onClick,
        shape = RoundedCornerShape(16.dp),
        color = scheme.surface,
        border = BorderStroke(
            width = if (isSelected) 1.5.dp else 1.dp,
            color = if (isSelected) BrandGreen else scheme.outline
        ),
        shadowElevation = if (isSelected) 2.dp else 0.dp,
        modifier = Modifier
            .width(184.dp)
            .height(88.dp)
    ) {
        Row(
            modifier = Modifier
                .fillMaxSize()
                .padding(9.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(9.dp)
        ) {
            CutePetPortrait(
                kind = pet.kind,
                accent = pet.accent,
                modifier = Modifier
                    .size(64.dp)
                    .clip(RoundedCornerShape(12.dp))
            )

            Column(
                modifier = Modifier.weight(1f),
                verticalArrangement = Arrangement.spacedBy(4.dp)
            ) {
                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(4.dp)
                ) {
                    Text(
                        text = pet.name,
                        fontSize = 12.sp,
                        fontWeight = FontWeight.Bold,
                        color = scheme.onSurface,
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis,
                        modifier = Modifier.weight(1f, fill = false)
                    )
                    Text(
                        text = genderSymbol,
                        fontSize = 11.sp,
                        fontWeight = FontWeight.Bold,
                        color = genderColor
                    )
                }

                Text(
                    text = "${pet.kind} • $ageLabel",
                    fontSize = 9.5.sp,
                    color = scheme.onSurfaceVariant,
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis
                )

                Row(
                    modifier = Modifier
                        .clip(CircleShape)
                        .background(statusColor.copy(alpha = 0.12f))
                        .padding(horizontal = 7.dp, vertical = 3.dp),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(4.dp)
                ) {
                    Box(
                        modifier = Modifier
                            .size(6.dp)
                            .clip(CircleShape)
                            .background(statusColor)
                    )
                    Text(
                        text = statusLabel,
                        fontSize = 9.sp,
                        fontWeight = FontWeight.SemiBold,
                        color = if (isHealthy) SuccessGreen else InkGreen
                    )
                }
            }
        }
    }
}
