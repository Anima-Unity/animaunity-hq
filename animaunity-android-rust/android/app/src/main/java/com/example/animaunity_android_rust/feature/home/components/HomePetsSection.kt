package com.example.animaunity_android_rust.feature.home.components

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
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
import com.example.animaunity_android_rust.core.designsystem.components.PetPortraitPlaceholder
import com.example.animaunity_android_rust.core.designsystem.components.UiSymbol
import com.example.animaunity_android_rust.core.designsystem.components.VectorSymbol
import com.example.animaunity_android_rust.core.designsystem.illustrations.drawIntroSparkle
import com.example.animaunity_android_rust.core.designsystem.theme.AnimaFont
import com.example.animaunity_android_rust.core.designsystem.theme.AnimaSpacing
import com.example.animaunity_android_rust.core.model.PetUi

private val DsPrimary = Color(0xFFE85A3C)
private val DsSuccess = Color(0xFF4CAF7D)
private val DsWarning = Color(0xFFF6A623)
private val DsInfo = Color(0xFF5BC0EB)
private val DsNeutral = Color(0xFFF8F6EB)
private val DsDark = Color(0xFF2E1F1B)
private val DsSurface = Color(0xFFFFFFFF)

@Composable
internal fun HomePetsSection(
    pets: List<PetUi>,
    selectedPetIndex: Int,
    onPetSelected: (Int) -> Unit,
    onOpenPets: () -> Unit,
    modifier: Modifier = Modifier
) {
    val scheme = MaterialTheme.colorScheme
    val isDark = scheme.background.red < 0.25f
    val ink = if (isDark) scheme.onBackground else DsDark
    val cardBg = if (isDark) scheme.surface else DsSurface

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
                Canvas(modifier = Modifier.size(16.dp)) {
                    drawIntroSparkle(size.width / 2f, size.height / 2f, size.minDimension, DsPrimary)
                }
            }
        )

        LazyRow(
            contentPadding = PaddingValues(horizontal = AnimaSpacing.lg),
            horizontalArrangement = Arrangement.spacedBy(12.dp)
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
                    color = cardBg,
                    border = BorderStroke(1.dp, ink.copy(alpha = 0.14f)),
                    shadowElevation = 2.dp,
                    modifier = Modifier
                        .width(96.dp)
                        .height(104.dp)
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
                                .size(34.dp)
                                .clip(CircleShape)
                                .background(DsPrimary),
                            contentAlignment = Alignment.Center
                        ) {
                            VectorSymbol(
                                symbol = UiSymbol.Plus,
                                tint = Color.White,
                                size = 16.dp
                            )
                        }

                        Text(
                            text = "Tambah",
                            modifier = Modifier.padding(top = 7.dp),
                            fontSize = AnimaFont.small,
                            lineHeight = 12.sp,
                            fontWeight = FontWeight.SemiBold,
                            color = ink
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
    val isDark = scheme.background.red < 0.25f
    val ink = if (isDark) scheme.onBackground else DsDark
    val isHealthy = index % 2 == 0
    val genderSymbol = if (index % 2 == 0) "♀" else "♂"
    val genderColor = if (index % 2 == 0) DsPrimary else DsInfo
    val statusColor = if (isHealthy) DsSuccess else DsWarning
    val statusLabel = if (isHealthy) "Sehat" else "Perawatan"
    val cardBg = if (isDark) scheme.surface else DsSurface

    Surface(
        onClick = onClick,
        shape = RoundedCornerShape(16.dp),
        color = cardBg,
        border = BorderStroke(
            width = if (isSelected) 1.5.dp else 1.dp,
            color = if (isSelected) DsPrimary else ink.copy(alpha = 0.12f)
        ),
        shadowElevation = if (isSelected) 4.dp else 2.dp,
        modifier = Modifier
            .width(236.dp)
            .height(104.dp)
    ) {
        Row(
            modifier = Modifier
                .fillMaxSize()
                .padding(10.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(12.dp)
        ) {
            // Frame portrait proporsional seperti kartu Milo di Design System
            Box(
                modifier = Modifier
                    .size(82.dp)
                    .clip(RoundedCornerShape(14.dp))
                    .border(1.dp, ink.copy(alpha = 0.10f), RoundedCornerShape(14.dp))
            ) {
                PetPortraitPlaceholder(
                    kind = pet.kind,
                    accent = pet.accent,
                    modifier = Modifier.fillMaxSize()
                )
            }

            Column(
                modifier = Modifier
                    .weight(1f)
                    .fillMaxHeight(),
                verticalArrangement = Arrangement.SpaceBetween
            ) {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.Top
                ) {
                    Column(
                        modifier = Modifier.weight(1f),
                        verticalArrangement = Arrangement.spacedBy(2.dp)
                    ) {
                        Row(
                            verticalAlignment = Alignment.CenterVertically,
                            horizontalArrangement = Arrangement.spacedBy(4.dp)
                        ) {
                            Text(
                                text = pet.name,
                                fontSize = 16.sp,
                                fontWeight = FontWeight.Bold,
                                color = ink,
                                maxLines = 1,
                                overflow = TextOverflow.Ellipsis,
                                modifier = Modifier.weight(1f, fill = false)
                            )
                            Text(
                                text = genderSymbol,
                                fontSize = 14.sp,
                                fontWeight = FontWeight.Bold,
                                color = genderColor
                            )
                        }

                        Text(
                            text = "${pet.age} • ${pet.kind}",
                            fontSize = AnimaFont.small,
                            color = ink.copy(alpha = 0.66f),
                            maxLines = 1,
                            overflow = TextOverflow.Ellipsis
                        )
                    }

                    // Badge hati bulat di pojok kanan atas seperti kartu Milo di Design System
                    Box(
                        modifier = Modifier
                            .size(24.dp)
                            .clip(CircleShape)
                            .background(if (isSelected) DsPrimary else DsNeutral),
                        contentAlignment = Alignment.Center
                    ) {
                        VectorSymbol(
                            symbol = UiSymbol.HeartFilled,
                            tint = if (isSelected) Color.White else DsPrimary.copy(alpha = 0.55f),
                            size = 11.dp
                        )
                    }
                }

                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Row(
                        modifier = Modifier
                            .clip(CircleShape)
                            .background(statusColor.copy(alpha = 0.16f))
                            .padding(horizontal = 8.dp, vertical = 3.dp),
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.spacedBy(5.dp)
                    ) {
                        Box(
                            modifier = Modifier
                                .size(6.dp)
                                .clip(CircleShape)
                                .background(statusColor)
                        )
                        Text(
                            text = statusLabel,
                            fontSize = 10.5.sp,
                            fontWeight = FontWeight.SemiBold,
                            color = ink
                        )
                    }

                    VectorSymbol(
                        symbol = UiSymbol.ChevronRight,
                        tint = ink.copy(alpha = 0.55f),
                        size = 14.dp
                    )
                }
            }
        }
    }
}
