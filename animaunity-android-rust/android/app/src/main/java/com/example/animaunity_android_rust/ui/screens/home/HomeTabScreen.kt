package com.example.animaunity_android_rust.ui.screens.home

import com.example.animaunity_android_rust.app.model.*
import com.example.animaunity_android_rust.core.designsystem.illustrations.*

import com.example.animaunity_android_rust.core.designsystem.components.*

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.IntrinsicSize
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.lazy.itemsIndexed
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.BasicTextField
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateMapOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.drawBehind
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.SolidColor
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.TransformOrigin
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.animaunity_android_rust.core.designsystem.components.AnimaIcon
import com.example.animaunity_android_rust.core.designsystem.components.AnimaIconGlyph
import com.example.animaunity_android_rust.core.designsystem.illustrations.drawIntroHeart
import com.example.animaunity_android_rust.core.designsystem.illustrations.drawIntroPaw
import com.example.animaunity_android_rust.core.designsystem.theme.AccentLavender
import com.example.animaunity_android_rust.core.designsystem.theme.AccentPink
import com.example.animaunity_android_rust.core.designsystem.theme.AccentYellow
import com.example.animaunity_android_rust.core.designsystem.theme.AquaBottom
import com.example.animaunity_android_rust.core.designsystem.theme.AquaTop
import com.example.animaunity_android_rust.core.designsystem.theme.BrandGreen
import com.example.animaunity_android_rust.core.designsystem.theme.CaveatFont
import com.example.animaunity_android_rust.core.designsystem.theme.CreamBottom
import com.example.animaunity_android_rust.core.designsystem.theme.CreamTop
import com.example.animaunity_android_rust.core.designsystem.theme.ErrorRed
import com.example.animaunity_android_rust.core.designsystem.theme.ForestGreen
import com.example.animaunity_android_rust.core.designsystem.theme.InfoBlue
import com.example.animaunity_android_rust.core.designsystem.theme.InkGreen
import com.example.animaunity_android_rust.core.designsystem.theme.Mint
import com.example.animaunity_android_rust.core.designsystem.theme.SuccessGreen
import com.example.animaunity_android_rust.core.designsystem.theme.WarningAmber

private data class CompactFeatureItem(
    val key: String,
    val title: String,
    val startColor: Color,
    val endColor: Color
)

private data class AdoptionPreviewItem(
    val id: String,
    val name: String,
    val gender: String,
    val kind: String,
    val ageCity: String,
    val accent: Color
)

private val CompactFeatures = listOf(
    CompactFeatureItem("adopt", "Adopsi\nHewan", Mint, AquaTop.copy(alpha = 0.50f)),
    CompactFeatureItem("consult", "Jadwalkan\nKonsultasi", AccentPink.copy(alpha = 0.20f), AccentPink.copy(alpha = 0.38f)),
    CompactFeatureItem("medical", "Rekam\nMedis", InfoBlue.copy(alpha = 0.14f), InfoBlue.copy(alpha = 0.28f)),
    CompactFeatureItem("donate", "Donasi\nPawHelp", CreamTop, AccentYellow.copy(alpha = 0.38f)),
    CompactFeatureItem("community", "Gabung\nKomunitas", AccentLavender.copy(alpha = 0.22f), AccentLavender.copy(alpha = 0.42f)),
    CompactFeatureItem("clinic", "Cari\nKlinik & Dokter", Mint, BrandGreen.copy(alpha = 0.22f))
)

private val AdoptionRecommendations = listOf(
    AdoptionPreviewItem("ad-1", "Ciko", "♂", "Kucing", "3 bulan • Jakarta", AccentLavender),
    AdoptionPreviewItem("ad-2", "Mochi", "♀", "Anjing", "4 bulan • Bandung", AccentYellow),
    AdoptionPreviewItem("ad-3", "Lili", "♀", "Kucing", "5 bulan • Depok", AccentPink)
)

@Composable
internal fun HomeTabScreen(
    firstName: String,
    pets: List<PetUi>,
    posts: List<PostUi>,
    onOpenPets: () -> Unit,
    onOpenCommunity: () -> Unit,
    onOpenVetCare: () -> Unit = {}
) {
    val scheme = MaterialTheme.colorScheme
    var searchQuery by rememberSaveable { mutableStateOf("") }
    var selectedPetIndex by rememberSaveable { mutableStateOf(0) }
    val likedAdoptions = remember { mutableStateMapOf<String, Boolean>() }

    val filteredFeatures = remember(searchQuery) {
        if (searchQuery.isBlank()) {
            CompactFeatures
        } else {
            CompactFeatures.filter { it.title.contains(searchQuery.trim(), ignoreCase = true) }
        }
    }

    Column(
        modifier = Modifier
            .fillMaxSize()
            .background(scheme.background)
            .verticalScroll(rememberScrollState())
            .padding(bottom = 14.dp),
        verticalArrangement = Arrangement.spacedBy(11.dp)
    ) {
        // 1. Compact Hero Header (182dp) + Overlapping Search Bar (38dp)
        Box(modifier = Modifier.fillMaxWidth()) {
            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .height(186.dp)
                    .background(
                        Brush.verticalGradient(
                            colors = listOf(
                                InfoBlue.copy(alpha = 0.14f),
                                AquaTop.copy(alpha = 0.30f),
                                Mint.copy(alpha = 0.58f)
                            )
                        )
                    )
            ) {
                HeroBotanicalBackdrop(modifier = Modifier.fillMaxSize())

                Column(
                    modifier = Modifier
                        .fillMaxSize()
                        .statusBarsPadding()
                        .padding(start = 16.dp, end = 16.dp, top = 4.dp)
                ) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        AnimaBrandMark(textColor = scheme.onBackground)

                        Row(
                            horizontalArrangement = Arrangement.spacedBy(8.dp),
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            CompactBellButton(onClick = onOpenVetCare)
                            Box {
                                InitialAvatar(
                                    name = firstName,
                                    diameter = 32.dp,
                                    modifier = Modifier.border(1.5.dp, scheme.surface, CircleShape)
                                )
                                Box(
                                    modifier = Modifier
                                        .align(Alignment.BottomEnd)
                                        .size(8.dp)
                                        .clip(CircleShape)
                                        .background(SuccessGreen)
                                        .border(1.dp, scheme.surface, CircleShape)
                                )
                            }
                        }
                    }

                    Row(
                        modifier = Modifier
                            .fillMaxWidth()
                            .weight(1f),
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Column(
                            modifier = Modifier
                                .weight(0.58f)
                                .padding(bottom = 18.dp),
                            verticalArrangement = Arrangement.spacedBy(4.dp)
                        ) {
                            Row(verticalAlignment = Alignment.CenterVertically) {
                                Text(
                                    text = "Selamat Datang\ndi AnimaUnity",
                                    fontFamily = CaveatFont,
                                    fontWeight = FontWeight.Bold,
                                    fontSize = 25.sp,
                                    lineHeight = 25.sp,
                                    color = InkGreen,
                                    modifier = Modifier
                                        .graphicsLayer {
                                            rotationZ = -2.5f
                                            transformOrigin = TransformOrigin(0f, 0.5f)
                                        }
                                        .drawBehind {
                                            val y = size.height + 1.5.dp.toPx()
                                            val swoosh = Path().apply {
                                                moveTo(size.width * 0.03f, y)
                                                cubicTo(
                                                    size.width * 0.34f, y - 3.5.dp.toPx(),
                                                    size.width * 0.68f, y + 1.5.dp.toPx(),
                                                    size.width * 0.96f, y - 2.dp.toPx()
                                                )
                                            }
                                            drawPath(
                                                path = swoosh,
                                                color = AquaBottom,
                                                style = Stroke(width = 2.2.dp.toPx(), cap = StrokeCap.Round)
                                            )
                                        }
                                )
                                Spacer(Modifier.width(4.dp))
                                Canvas(
                                    modifier = Modifier
                                        .padding(top = 10.dp)
                                        .size(14.dp)
                                ) {
                                    drawIntroHeart(size.width / 2f, size.height / 2f, size.minDimension, AccentPink)
                                }
                            }

                            Row(verticalAlignment = Alignment.CenterVertically) {
                                Text(
                                    text = "Adopsi • Rawat • Peduli\nuntuk mereka yang butuh cinta",
                                    fontSize = 10.sp,
                                    lineHeight = 13.sp,
                                    color = InkGreen.copy(alpha = 0.85f)
                                )
                                Spacer(Modifier.width(4.dp))
                                Canvas(
                                    modifier = Modifier
                                        .align(Alignment.Bottom)
                                        .size(11.dp)
                                ) {
                                    drawIntroPaw(size.width / 2f, size.height / 2f, size.minDimension, InkGreen)
                                }
                            }
                        }

                        HeroWelcomeCatMascot(
                            modifier = Modifier
                                .weight(0.42f)
                                .fillMaxHeight()
                        )
                    }
                }
            }

            CompactSearchBar(
                query = searchQuery,
                onQueryChange = { searchQuery = it },
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(horizontal = 16.dp)
                    .padding(top = 166.dp)
            )
        }

        // 2. Fitur Utama (Grid 2x3 Compact, tinggi item 48dp)
        Column(
            modifier = Modifier.padding(horizontal = 16.dp),
            verticalArrangement = Arrangement.spacedBy(7.dp)
        ) {
            CompactSectionHeader(
                title = "Fitur Utama",
                actionLabel = "Lihat Semua Fitur",
                onAction = onOpenVetCare,
                leadingIcon = { VectorSymbol(UiSymbol.Grid, BrandGreen, size = 14.dp) }
            )

            filteredFeatures.chunked(2).forEach { rowItems ->
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    rowItems.forEach { item ->
                        CompactFeatureCard(
                            item = item,
                            onClick = {
                                when (item.key) {
                                    "adopt" -> onOpenPets()
                                    "consult", "medical", "clinic" -> onOpenVetCare()
                                    "donate", "community" -> onOpenCommunity()
                                }
                            },
                            modifier = Modifier.weight(1f)
                        )
                    }
                    if (rowItems.size == 1) Spacer(Modifier.weight(1f))
                }
            }
        }

        // 3. Ringkasan Hewan (Horizontal Row Compact, tinggi 68dp)
        Column(verticalArrangement = Arrangement.spacedBy(7.dp)) {
            CompactSectionHeader(
                title = "Ringkasan Hewan",
                actionLabel = "Kelola Hewan",
                onAction = onOpenPets,
                modifier = Modifier.padding(horizontal = 16.dp),
                leadingIcon = {
                    Canvas(modifier = Modifier.size(15.dp)) {
                        drawIntroPaw(size.width / 2f, size.height / 2f, size.minDimension, BrandGreen)
                    }
                }
            )

            LazyRow(
                contentPadding = PaddingValues(horizontal = 16.dp),
                horizontalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                itemsIndexed(pets, key = { _, pet -> pet.id }) { index, pet ->
                    val isSelected = index == selectedPetIndex
                    val isHealthy = index % 2 == 0
                    val genderSymbol = if (index % 2 == 0) "♂" else "♀"
                    val genderColor = if (index % 2 == 0) InfoBlue else AccentPink
                    val compactAge = if (index == 0) "2 bulan" else pet.age

                    CompactPetSummaryCard(
                        pet = pet,
                        genderSymbol = genderSymbol,
                        genderColor = genderColor,
                        ageLabel = compactAge,
                        isHealthy = isHealthy,
                        isSelected = isSelected,
                        onClick = {
                            selectedPetIndex = index
                            onOpenPets()
                        }
                    )
                }

                item(key = "add_pet_tile") {
                    Surface(
                        onClick = onOpenPets,
                        shape = RoundedCornerShape(14.dp),
                        color = scheme.surface,
                        border = BorderStroke(1.dp, scheme.outline),
                        modifier = Modifier
                            .width(72.dp)
                            .height(68.dp)
                    ) {
                        Column(
                            modifier = Modifier
                                .fillMaxSize()
                                .padding(4.dp),
                            horizontalAlignment = Alignment.CenterHorizontally,
                            verticalArrangement = Arrangement.Center
                        ) {
                            Box(
                                modifier = Modifier
                                    .size(24.dp)
                                    .clip(CircleShape)
                                    .background(BrandGreen),
                                contentAlignment = Alignment.Center
                            ) {
                                VectorSymbol(UiSymbol.Plus, Color.White, size = 13.dp)
                            }
                            Spacer(Modifier.height(4.dp))
                            Text(
                                text = "Tambah\nHewan",
                                fontSize = 9.5.sp,
                                lineHeight = 11.sp,
                                fontWeight = FontWeight.Medium,
                                color = scheme.onSurface,
                                maxLines = 2
                            )
                        }
                    }
                }
            }
        }

        // 4. Jadwal Berikutnya Banner Card
        val activePetName = pets.getOrNull(selectedPetIndex)?.name ?: pets.firstOrNull()?.name ?: "Milo"
        NextScheduleCompactBanner(
            petName = activePetName,
            onClick = onOpenVetCare,
            modifier = Modifier.padding(horizontal = 16.dp)
        )

        // 5. Rekomendasi Adopsi
        Column(verticalArrangement = Arrangement.spacedBy(7.dp)) {
            CompactSectionHeader(
                title = "Rekomendasi Adopsi",
                actionLabel = "Lihat Semua",
                onAction = onOpenPets,
                modifier = Modifier.padding(horizontal = 16.dp),
                leadingIcon = {
                    Canvas(modifier = Modifier.size(15.dp)) {
                        drawIntroHeart(size.width / 2f, size.height / 2f, size.minDimension, AccentPink)
                    }
                }
            )

            LazyRow(
                contentPadding = PaddingValues(horizontal = 16.dp),
                horizontalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                items(AdoptionRecommendations, key = { it.id }) { item ->
                    val liked = likedAdoptions[item.id] == true
                    CompactAdoptionCard(
                        item = item,
                        liked = liked,
                        onToggleLike = { likedAdoptions[item.id] = !liked },
                        onClick = onOpenPets
                    )
                }
            }
        }

        // 6. Baris Split 2 Kolom Sejajar (IntrinsicSize.Max, tanpa height statis)
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .height(IntrinsicSize.Max)
                .padding(horizontal = 16.dp),
            horizontalArrangement = Arrangement.spacedBy(10.dp)
        ) {
            Column(
                modifier = Modifier
                    .weight(1f)
                    .fillMaxHeight(),
                verticalArrangement = Arrangement.spacedBy(6.dp)
            ) {
                CompactMiniHeader(
                    title = "Aktivitas Komunitas",
                    actionLabel = "Semua",
                    onAction = onOpenCommunity,
                    leadingIcon = { VectorSymbol(UiSymbol.Megaphone, BrandGreen, size = 13.dp) }
                )

                val communityPost = posts.firstOrNull()
                CompactCommunitySplitCard(
                    author = "PetLover_ID",
                    time = communityPost?.time ?: "2 jam lalu",
                    snippet = "Siapa yang punya tips merawat kucing persia?",
                    onClick = onOpenCommunity,
                    modifier = Modifier.weight(1f)
                )
            }

            Column(
                modifier = Modifier
                    .weight(1f)
                    .fillMaxHeight(),
                verticalArrangement = Arrangement.spacedBy(6.dp)
            ) {
                CompactMiniHeader(
                    title = "PawHelp",
                    actionLabel = "Kampanye",
                    onAction = onOpenCommunity,
                    leadingIcon = { VectorSymbol(UiSymbol.HeartFilled, AccentPink, size = 13.dp) }
                )

                CompactPawHelpSplitCard(
                    onClick = onOpenCommunity,
                    modifier = Modifier.weight(1f)
                )
            }
        }
    }
}

@Composable
private fun CompactBellButton(onClick: () -> Unit) {
    val scheme = MaterialTheme.colorScheme
    Box(
        modifier = Modifier
            .size(32.dp)
            .clip(CircleShape)
            .background(scheme.surface.copy(alpha = 0.92f))
            .border(1.dp, scheme.outline, CircleShape)
            .clickable(role = Role.Button, onClick = onClick),
        contentAlignment = Alignment.Center
    ) {
        VectorSymbol(UiSymbol.Bell, scheme.onSurface, size = 16.dp)
        Box(
            modifier = Modifier
                .align(Alignment.TopEnd)
                .padding(top = 6.dp, end = 6.dp)
                .size(6.dp)
                .clip(CircleShape)
                .background(ErrorRed)
        )
    }
}

@Composable
private fun CompactSearchBar(
    query: String,
    onQueryChange: (String) -> Unit,
    modifier: Modifier = Modifier
) {
    val scheme = MaterialTheme.colorScheme
    Surface(
        shape = CircleShape,
        color = scheme.surface,
        border = BorderStroke(1.dp, scheme.outline),
        shadowElevation = 2.dp,
        modifier = modifier.height(38.dp)
    ) {
        Row(
            modifier = Modifier
                .fillMaxSize()
                .padding(horizontal = 12.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(8.dp)
        ) {
            VectorSymbol(UiSymbol.Search, scheme.onSurfaceVariant, size = 14.dp)

            Box(modifier = Modifier.weight(1f), contentAlignment = Alignment.CenterStart) {
                if (query.isEmpty()) {
                    Text(
                        text = "Cari hewan, klinik, komunitas, atau layanan...",
                        fontSize = 11.sp,
                        color = scheme.onSurfaceVariant.copy(alpha = 0.75f),
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis
                    )
                }
                BasicTextField(
                    value = query,
                    onValueChange = onQueryChange,
                    singleLine = true,
                    textStyle = MaterialTheme.typography.bodySmall.copy(
                        fontSize = 11.sp,
                        color = scheme.onSurface
                    ),
                    cursorBrush = SolidColor(BrandGreen),
                    modifier = Modifier.fillMaxWidth()
                )
            }

            VectorSymbol(UiSymbol.Sliders, scheme.onSurfaceVariant, size = 14.dp)
        }
    }
}

@Composable
private fun CompactSectionHeader(
    title: String,
    actionLabel: String,
    onAction: () -> Unit,
    modifier: Modifier = Modifier,
    leadingIcon: @Composable () -> Unit
) {
    val scheme = MaterialTheme.colorScheme
    Row(
        modifier = modifier.fillMaxWidth(),
        horizontalArrangement = Arrangement.SpaceBetween,
        verticalAlignment = Alignment.CenterVertically
    ) {
        Row(
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(6.dp)
        ) {
            leadingIcon()
            Text(
                text = title,
                style = MaterialTheme.typography.titleSmall,
                fontSize = 13.5.sp,
                fontWeight = FontWeight.Bold,
                color = scheme.onBackground
            )
        }

        Row(
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(3.dp),
            modifier = Modifier
                .clip(RoundedCornerShape(8.dp))
                .clickable(role = Role.Button, onClick = onAction)
                .padding(horizontal = 4.dp, vertical = 2.dp)
        ) {
            Text(
                text = actionLabel,
                fontSize = 10.5.sp,
                fontWeight = FontWeight.SemiBold,
                color = BrandGreen
            )
            VectorSymbol(UiSymbol.ArrowRight, BrandGreen, size = 11.dp)
        }
    }
}

@Composable
private fun CompactFeatureCard(
    item: CompactFeatureItem,
    onClick: () -> Unit,
    modifier: Modifier = Modifier
) {
    val scheme = MaterialTheme.colorScheme
    Box(
        modifier = modifier
            .height(48.dp)
            .clip(RoundedCornerShape(14.dp))
            .background(Brush.horizontalGradient(listOf(item.startColor, item.endColor)))
            .border(1.dp, scheme.outline.copy(alpha = 0.65f), RoundedCornerShape(14.dp))
            .clickable(role = Role.Button, onClick = onClick)
            .padding(horizontal = 9.dp),
        contentAlignment = Alignment.Center
    ) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(7.dp)
        ) {
            FeatureTileIllustration(
                featureKey = item.key,
                modifier = Modifier.size(30.dp)
            )

            Text(
                text = item.title,
                fontSize = 11.sp,
                lineHeight = 13.sp,
                fontWeight = FontWeight.Bold,
                color = InkGreen,
                maxLines = 2,
                modifier = Modifier.weight(1f)
            )

            Box(
                modifier = Modifier
                    .size(20.dp)
                    .clip(CircleShape)
                    .background(Color.White.copy(alpha = 0.88f)),
                contentAlignment = Alignment.Center
            ) {
                VectorSymbol(UiSymbol.ArrowRight, InkGreen, size = 10.dp)
            }
        }
    }
}

@Composable
private fun CompactPetSummaryCard(
    pet: PetUi,
    genderSymbol: String,
    genderColor: Color,
    ageLabel: String,
    isHealthy: Boolean,
    isSelected: Boolean,
    onClick: () -> Unit
) {
    val scheme = MaterialTheme.colorScheme
    Surface(
        onClick = onClick,
        shape = RoundedCornerShape(14.dp),
        color = scheme.surface,
        border = BorderStroke(
            width = if (isSelected) 1.5.dp else 1.dp,
            color = if (isSelected) BrandGreen else scheme.outline
        ),
        shadowElevation = 1.dp,
        modifier = Modifier
            .width(160.dp)
            .height(68.dp)
    ) {
        Row(
            modifier = Modifier
                .fillMaxSize()
                .padding(7.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(8.dp)
        ) {
            CutePetPortrait(
                kind = pet.kind,
                accent = pet.accent,
                modifier = Modifier
                    .size(52.dp)
                    .clip(RoundedCornerShape(10.dp))
            )

            Column(
                modifier = Modifier.weight(1f),
                verticalArrangement = Arrangement.spacedBy(2.dp)
            ) {
                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(3.dp)
                ) {
                    Text(
                        text = pet.name,
                        fontSize = 12.sp,
                        fontWeight = FontWeight.Bold,
                        color = scheme.onSurface,
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis
                    )
                    Text(
                        text = genderSymbol,
                        fontSize = 11.5.sp,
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

                val badgeBg = if (isHealthy) SuccessGreen.copy(alpha = 0.14f) else WarningAmber.copy(alpha = 0.22f)
                val badgeFg = if (isHealthy) SuccessGreen else WarningAmber
                Row(
                    modifier = Modifier
                        .clip(CircleShape)
                        .background(badgeBg)
                        .padding(horizontal = 6.dp, vertical = 2.dp),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(4.dp)
                ) {
                    Box(
                        modifier = Modifier
                            .size(10.dp)
                            .clip(CircleShape)
                            .background(badgeFg),
                        contentAlignment = Alignment.Center
                    ) {
                        VectorSymbol(
                            symbol = if (isHealthy) UiSymbol.Check else UiSymbol.Calendar,
                            tint = Color.White,
                            size = 6.5.dp
                        )
                    }
                    Text(
                        text = if (isHealthy) "Sehat" else "Perawatan",
                        fontSize = 9.sp,
                        fontWeight = FontWeight.SemiBold,
                        color = if (isHealthy) SuccessGreen else InkGreen
                    )
                }
            }
        }
    }
}

@Composable
private fun NextScheduleCompactBanner(
    petName: String,
    onClick: () -> Unit,
    modifier: Modifier = Modifier
) {
    Box(
        modifier = modifier
            .fillMaxWidth()
            .clip(RoundedCornerShape(16.dp))
            .background(
                Brush.horizontalGradient(
                    colors = listOf(Mint, AquaTop.copy(alpha = 0.36f))
                )
            )
            .border(1.dp, BrandGreen.copy(alpha = 0.22f), RoundedCornerShape(16.dp))
            .clickable(role = Role.Button, onClick = onClick)
            .padding(start = 11.dp, end = 6.dp, top = 8.dp, bottom = 8.dp)
    ) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            verticalAlignment = Alignment.CenterVertically
        ) {
            Column(
                modifier = Modifier.weight(0.73f),
                verticalArrangement = Arrangement.spacedBy(5.dp)
            ) {
                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(7.dp)
                ) {
                    Box(
                        modifier = Modifier
                            .size(28.dp)
                            .clip(RoundedCornerShape(8.dp))
                            .background(BrandGreen),
                        contentAlignment = Alignment.Center
                    ) {
                        AnimaIconGlyph(icon = AnimaIcon.Calendar, tint = Color.White, iconSize = 15.dp)
                    }

                    Column {
                        Text(
                            text = "Jadwal Berikutnya",
                            fontSize = 9.sp,
                            color = InkGreen.copy(alpha = 0.75f)
                        )
                        Text(
                            text = "Kontrol Rutin – $petName",
                            fontSize = 12.5.sp,
                            fontWeight = FontWeight.Bold,
                            color = InkGreen
                        )
                    }
                }

                Row(
                    modifier = Modifier.fillMaxWidth(),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.SpaceBetween
                ) {
                    Column(verticalArrangement = Arrangement.spacedBy(2.dp)) {
                        Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(4.dp)) {
                            VectorSymbol(UiSymbol.Calendar, ForestGreen, size = 10.dp)
                            Text(text = "Rab, 20 Nov 2026 • 10:00", fontSize = 9.sp, color = InkGreen.copy(alpha = 0.85f))
                        }
                        Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(4.dp)) {
                            VectorSymbol(UiSymbol.Pin, ForestGreen, size = 10.dp)
                            Text(text = "Anima Vet Care (2,4 km)", fontSize = 9.sp, color = InkGreen.copy(alpha = 0.85f))
                        }
                    }

                    Row(
                        modifier = Modifier
                            .clip(CircleShape)
                            .background(ForestGreen)
                            .padding(horizontal = 9.dp, vertical = 5.dp),
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.spacedBy(4.dp)
                    ) {
                        Text(
                            text = "Lihat Detail",
                            fontSize = 9.5.sp,
                            fontWeight = FontWeight.SemiBold,
                            color = Color.White
                        )
                        VectorSymbol(UiSymbol.ArrowRight, Color.White, size = 9.5.dp)
                    }
                }
            }

            SleepingVetCatIllustration(
                modifier = Modifier
                    .weight(0.27f)
                    .height(68.dp)
            )
        }
    }
}

@Composable
private fun CompactAdoptionCard(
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
                        .size(20.dp)
                        .clip(CircleShape)
                        .background(Color.White.copy(alpha = 0.92f))
                        .clickable(role = Role.Button, onClick = onToggleLike),
                    contentAlignment = Alignment.Center
                ) {
                    VectorSymbol(
                        symbol = if (liked) UiSymbol.HeartFilled else UiSymbol.HeartOutline,
                        tint = if (liked) ErrorRed else InkGreen,
                        size = 11.dp
                    )
                }
            }

            Column(
                modifier = Modifier.padding(horizontal = 8.dp, vertical = 6.dp),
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
                        color = scheme.onSurface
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
                    VectorSymbol(UiSymbol.Pin, BrandGreen, size = 9.dp)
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

@Composable
private fun CompactMiniHeader(
    title: String,
    actionLabel: String,
    onAction: () -> Unit,
    leadingIcon: @Composable () -> Unit
) {
    val scheme = MaterialTheme.colorScheme
    Row(
        modifier = Modifier.fillMaxWidth(),
        horizontalArrangement = Arrangement.SpaceBetween,
        verticalAlignment = Alignment.CenterVertically
    ) {
        Row(
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(4.dp),
            modifier = Modifier.weight(1f)
        ) {
            leadingIcon()
            Text(
                text = title,
                fontSize = 10.5.sp,
                fontWeight = FontWeight.Bold,
                color = scheme.onBackground,
                maxLines = 1,
                overflow = TextOverflow.Ellipsis
            )
        }

        Row(
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(2.dp),
            modifier = Modifier.clickable(role = Role.Button, onClick = onAction)
        ) {
            Text(
                text = actionLabel,
                fontSize = 9.sp,
                fontWeight = FontWeight.SemiBold,
                color = BrandGreen,
                maxLines = 1
            )
            VectorSymbol(UiSymbol.ArrowRight, BrandGreen, size = 9.dp)
        }
    }
}

@Composable
private fun CompactCommunitySplitCard(
    author: String,
    time: String,
    snippet: String,
    onClick: () -> Unit,
    modifier: Modifier = Modifier
) {
    val scheme = MaterialTheme.colorScheme
    Surface(
        onClick = onClick,
        shape = RoundedCornerShape(14.dp),
        color = scheme.surface,
        border = BorderStroke(1.dp, scheme.outline),
        shadowElevation = 1.dp,
        modifier = modifier.fillMaxWidth()
    ) {
        Column(
            modifier = Modifier
                .fillMaxSize()
                .padding(8.dp),
            verticalArrangement = Arrangement.SpaceBetween
        ) {
            Row(
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(5.dp)
            ) {
                InitialAvatar(name = author, diameter = 20.dp)
                Column {
                    Text(
                        text = author,
                        fontSize = 9.sp,
                        fontWeight = FontWeight.Bold,
                        color = scheme.onSurface,
                        maxLines = 1
                    )
                    Text(
                        text = time,
                        fontSize = 7.8.sp,
                        color = scheme.onSurfaceVariant,
                        maxLines = 1
                    )
                }
            }

            Spacer(Modifier.height(5.dp))

            Row(
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(5.dp)
            ) {
                Text(
                    text = snippet,
                    fontSize = 9.sp,
                    lineHeight = 11.5.sp,
                    color = scheme.onSurface,
                    maxLines = 3,
                    overflow = TextOverflow.Ellipsis,
                    modifier = Modifier.weight(1f)
                )

                CutePetPortrait(
                    kind = "Kucing",
                    accent = AccentYellow,
                    modifier = Modifier
                        .size(40.dp)
                        .clip(RoundedCornerShape(8.dp))
                )
            }

            Spacer(Modifier.height(6.dp))

            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(6.dp)
                ) {
                    Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(2.dp)) {
                        VectorSymbol(UiSymbol.HeartOutline, scheme.onSurfaceVariant, size = 10.dp)
                        Text(text = "1.2K", fontSize = 8.sp, color = scheme.onSurfaceVariant)
                    }
                    Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(2.dp)) {
                        VectorSymbol(UiSymbol.Comment, scheme.onSurfaceVariant, size = 10.dp)
                        Text(text = "246", fontSize = 8.sp, color = scheme.onSurfaceVariant)
                    }
                }
                VectorSymbol(UiSymbol.Bookmark, scheme.onSurfaceVariant, size = 10.dp)
            }
        }
    }
}

@Composable
private fun CompactPawHelpSplitCard(
    onClick: () -> Unit,
    modifier: Modifier = Modifier
) {
    val scheme = MaterialTheme.colorScheme
    Box(
        modifier = modifier
            .fillMaxWidth()
            .clip(RoundedCornerShape(14.dp))
            .background(
                Brush.horizontalGradient(
                    colors = listOf(CreamBottom, AccentYellow.copy(alpha = 0.34f))
                )
            )
            .border(1.dp, scheme.outline, RoundedCornerShape(14.dp))
            .clickable(role = Role.Button, onClick = onClick)
            .padding(8.dp)
    ) {
        Row(
            modifier = Modifier.fillMaxSize(),
            verticalAlignment = Alignment.CenterVertically
        ) {
            Column(
                modifier = Modifier.weight(0.62f),
                verticalArrangement = Arrangement.spacedBy(5.dp)
            ) {
                Text(
                    text = "Bantu Perawatan\nHewan Terlantar",
                    fontSize = 9.5.sp,
                    lineHeight = 12.sp,
                    fontWeight = FontWeight.Bold,
                    color = InkGreen
                )

                Box(
                    modifier = Modifier
                        .fillMaxWidth()
                        .height(5.dp)
                        .clip(CircleShape)
                        .background(InkGreen.copy(alpha = 0.14f))
                ) {
                    Box(
                        modifier = Modifier
                            .fillMaxWidth(0.62f)
                            .fillMaxHeight()
                            .clip(CircleShape)
                            .background(BrandGreen)
                    )
                }

                Column {
                    Text(
                        text = "Rp 12.500.000",
                        fontSize = 9.5.sp,
                        fontWeight = FontWeight.Bold,
                        color = InkGreen
                    )
                    Text(
                        text = "dari Rp 20.000.000 (62%)",
                        fontSize = 7.8.sp,
                        color = InkGreen.copy(alpha = 0.78f),
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis
                    )
                }
            }

            HuggingPetsIllustration(
                modifier = Modifier
                    .weight(0.38f)
                    .height(82.dp)
            )
        }
    }
}
