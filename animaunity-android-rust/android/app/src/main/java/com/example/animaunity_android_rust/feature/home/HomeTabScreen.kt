package com.example.animaunity_android_rust.feature.home

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.IntrinsicSize
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.MaterialTheme
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateMapOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.dp
import com.example.animaunity_android_rust.core.designsystem.theme.AccentLavender
import com.example.animaunity_android_rust.core.designsystem.theme.AccentPink
import com.example.animaunity_android_rust.core.designsystem.theme.AccentYellow
import com.example.animaunity_android_rust.core.designsystem.theme.AquaTop
import com.example.animaunity_android_rust.core.designsystem.theme.BrandGreen
import com.example.animaunity_android_rust.core.designsystem.theme.CreamTop
import com.example.animaunity_android_rust.core.designsystem.theme.InfoBlue
import com.example.animaunity_android_rust.core.designsystem.theme.Mint
import com.example.animaunity_android_rust.core.model.PetUi
import com.example.animaunity_android_rust.core.model.PostUi
import com.example.animaunity_android_rust.feature.home.components.AdoptionPreviewItem as HomeAdoptionPreviewItem
import com.example.animaunity_android_rust.feature.home.components.HomeAdoptionSection
import com.example.animaunity_android_rust.feature.home.components.HomeCommunitySection
import com.example.animaunity_android_rust.feature.home.components.HomeFeatureGrid
import com.example.animaunity_android_rust.feature.home.components.HomeFeatureItem
import com.example.animaunity_android_rust.feature.home.components.HomeHero
import com.example.animaunity_android_rust.feature.home.components.HomePawHelpSection
import com.example.animaunity_android_rust.feature.home.components.HomePetsSection
import com.example.animaunity_android_rust.feature.home.components.HomeScheduleSection
import com.example.animaunity_android_rust.feature.home.components.HomeSearchBar

private data class CompactFeatureItem(
    val key: String,
    val title: String,
    val startColor: Color,
    val endColor: Color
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
    HomeAdoptionPreviewItem("ad-1", "Ciko", "♂", "Kucing", "3 bulan • Jakarta", AccentLavender),
    HomeAdoptionPreviewItem("ad-2", "Mochi", "♀", "Anjing", "4 bulan • Bandung", AccentYellow),
    HomeAdoptionPreviewItem("ad-3", "Lili", "♀", "Kucing", "5 bulan • Depok", AccentPink)
)

@Composable
fun HomeTabScreen(
    firstName: String,
    pets: List<PetUi>,
    posts: List<PostUi>,
    onOpenPets: () -> Unit,
    onOpenCommunity: () -> Unit,
    onOpenVetCare: () -> Unit = {},
    userName: String = firstName,
    userAvatarUrl: String? = null
) {
    var searchQuery by rememberSaveable { mutableStateOf("") }
    var selectedPetIndex by rememberSaveable { mutableStateOf(0) }
    val likedAdoptions = remember { mutableStateMapOf<String, Boolean>() }

    val filteredFeatures = remember(searchQuery) {
        if (searchQuery.isBlank()) {
            CompactFeatures
        } else {
            CompactFeatures.filter {
                it.title.contains(searchQuery.trim(), ignoreCase = true)
            }
        }
    }

    val homeFeatures = filteredFeatures.map {
        HomeFeatureItem(
            key = it.key,
            title = it.title,
            startColor = it.startColor,
            endColor = it.endColor
        )
    }

    val activePetName = pets.getOrNull(selectedPetIndex)?.name
        ?: pets.firstOrNull()?.name
        ?: "Milo"

    Column(
        modifier = Modifier
            .fillMaxSize()
            .background(MaterialTheme.colorScheme.background)
            .verticalScroll(rememberScrollState())
            .padding(bottom = 14.dp),
        verticalArrangement = Arrangement.spacedBy(11.dp)
    ) {
        Box(modifier = Modifier.fillMaxWidth()) {
            HomeHero(
                firstName = firstName,
                onOpenVetCare = onOpenVetCare,
                userName = userName,
                userAvatarUrl = userAvatarUrl
            )

            HomeSearchBar(
                query = searchQuery,
                onQueryChange = { searchQuery = it },
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(horizontal = 16.dp)
                    .padding(top = 166.dp)
            )
        }

        HomeFeatureGrid(
            features = homeFeatures,
            onFeatureClick = { key ->
                when (key) {
                    "adopt" -> onOpenPets()
                    "consult", "medical", "clinic" -> onOpenVetCare()
                    "donate", "community" -> onOpenCommunity()
                }
            },
            onSeeAll = onOpenVetCare,
            modifier = Modifier.padding(horizontal = 16.dp)
        )

        HomePetsSection(
            pets = pets,
            selectedPetIndex = selectedPetIndex,
            onPetSelected = { selectedPetIndex = it },
            onOpenPets = onOpenPets,
            modifier = Modifier.fillMaxWidth()
        )

        HomeScheduleSection(
            petName = activePetName,
            onClick = onOpenVetCare,
            modifier = Modifier.padding(horizontal = 16.dp)
        )

        HomeAdoptionSection(
            items = AdoptionRecommendations,
            isLiked = { id -> likedAdoptions[id] == true },
            onToggleLike = { id ->
                likedAdoptions[id] = likedAdoptions[id] != true
            },
            onOpenPets = onOpenPets,
            modifier = Modifier.fillMaxWidth()
        )

        Row(
            modifier = Modifier
                .fillMaxWidth()
                .height(IntrinsicSize.Max)
                .padding(horizontal = 16.dp),
            horizontalArrangement = Arrangement.spacedBy(10.dp)
        ) {
            val communityPost = posts.firstOrNull()

            HomeCommunitySection(
                author = "PetLover_ID",
                time = communityPost?.time ?: "2 jam lalu",
                snippet = "Siapa yang punya tips merawat kucing persia?",
                onClick = onOpenCommunity,
                modifier = Modifier.weight(1f)
            )

            HomePawHelpSection(
                onClick = onOpenCommunity,
                modifier = Modifier.weight(1f)
            )
        }
    }
}
