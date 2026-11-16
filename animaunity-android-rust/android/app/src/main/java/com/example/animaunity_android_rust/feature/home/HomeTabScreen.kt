package com.example.animaunity_android_rust.feature.home
import com.example.animaunity_android_rust.core.designsystem.theme.AnimaSpacing

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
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
import com.example.animaunity_android_rust.core.designsystem.theme.Peach
import com.example.animaunity_android_rust.core.designsystem.theme.SkyBlue
import com.example.animaunity_android_rust.core.model.PetUi
import com.example.animaunity_android_rust.core.model.PostUi
import com.example.animaunity_android_rust.core.model.SamplePosts
import com.example.animaunity_android_rust.feature.home.components.AdoptionPreviewItem as HomeAdoptionPreviewItem
import com.example.animaunity_android_rust.feature.home.components.HomeAdoptionSection
import com.example.animaunity_android_rust.feature.home.components.HomeCommunitySection
import com.example.animaunity_android_rust.feature.home.components.HomeFeatureGrid
import com.example.animaunity_android_rust.feature.home.components.HomeFeatureItem
import com.example.animaunity_android_rust.feature.home.components.HomeFooterBanner
import com.example.animaunity_android_rust.feature.home.components.HomeHero
import com.example.animaunity_android_rust.feature.home.components.HomePetsSection
import com.example.animaunity_android_rust.feature.home.components.HomePromoCarousel
import com.example.animaunity_android_rust.feature.home.components.HomeScheduleSection
import com.example.animaunity_android_rust.feature.home.components.HomeSearchBar

private data class CompactFeatureItem(
    val key: String,
    val title: String,
    val startColor: Color,
    val endColor: Color
)

private val CompactFeatures = listOf(
    CompactFeatureItem("adopt", "Adopsi\nHewan", Mint, AquaTop.copy(alpha = 0.55f)),
    CompactFeatureItem("consult", "Jadwalkan\nKonsultasi", Peach.copy(alpha = 0.35f), Peach.copy(alpha = 0.70f)),
    CompactFeatureItem("medical", "Rekam\nMedis", SkyBlue.copy(alpha = 0.22f), SkyBlue.copy(alpha = 0.42f)),
    CompactFeatureItem("donate", "Donasi\nPawHelp", CreamTop, AccentYellow.copy(alpha = 0.38f)),
    CompactFeatureItem("community", "Gabung\nKomunitas", AccentLavender.copy(alpha = 0.22f), AccentLavender.copy(alpha = 0.38f)),
    CompactFeatureItem("clinic", "Cari Klinik &\nDokter", Mint, BrandGreen.copy(alpha = 0.22f))
)

private val AdoptionRecommendations = listOf(
    HomeAdoptionPreviewItem("ad-1", "Luna", "♀", "Kucing", "3 bulan", "Jakarta", AccentLavender),
    HomeAdoptionPreviewItem("ad-2", "Max", "♂", "Anjing", "5 bulan", "Bekasi", AccentYellow),
    HomeAdoptionPreviewItem("ad-3", "Milo", "♀", "Kucing", "3 bulan", "Depok", AccentPink)
)

@Composable
fun HomeTabScreen(
    firstName: String,
    pets: List<PetUi>,
    posts: List<PostUi>,
    onOpenPets: () -> Unit,
    onOpenCommunity: () -> Unit,
    onOpenVetCare: () -> Unit = {},
    onOpenSettings: (() -> Unit)? = null,
    onOpenProfile: (() -> Unit)? = null,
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
                it.title.replace("\n", " ").contains(searchQuery.trim(), ignoreCase = true)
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
        ?: "Mochi"

    val featuredPost = posts.firstOrNull { it.tag.equals("Tips", ignoreCase = true) }
        ?: posts.firstOrNull()
        ?: SamplePosts[1]

    Column(
        modifier = Modifier
            .fillMaxSize()
            .background(MaterialTheme.colorScheme.background)
            .verticalScroll(rememberScrollState())
            .padding(bottom = 18.dp),
        verticalArrangement = Arrangement.spacedBy(14.dp)
    ) {
        Box(modifier = Modifier.fillMaxWidth()) {
            HomeHero(
                firstName = firstName,
                onOpenVetCare = onOpenVetCare,
                onOpenSettings = onOpenSettings,
                onOpenProfile = onOpenProfile,
                userName = userName,
                userAvatarUrl = userAvatarUrl
            )

            HomeSearchBar(
                query = searchQuery,
                onQueryChange = { searchQuery = it },
                onFilterClick = {
                    if (searchQuery.isNotEmpty()) searchQuery = "" else onOpenPets()
                },
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(horizontal = AnimaSpacing.lg)
                    .padding(top = 186.dp)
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
            modifier = Modifier.padding(horizontal = AnimaSpacing.lg)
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
            modifier = Modifier.padding(horizontal = AnimaSpacing.lg)
        )

        HomePromoCarousel(
            onOpenPets = onOpenPets,
            onOpenVetCare = onOpenVetCare,
            onOpenCommunity = onOpenCommunity,
            modifier = Modifier.fillMaxWidth()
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

        HomeCommunitySection(
            author = featuredPost.author,
            time = featuredPost.time,
            tag = featuredPost.tag,
            snippet = featuredPost.body,
            likes = featuredPost.likes,
            comments = featuredPost.comments,
            onClick = onOpenCommunity,
            modifier = Modifier.padding(horizontal = AnimaSpacing.lg)
        )

        HomeFooterBanner(
            onClick = onOpenCommunity,
            modifier = Modifier.padding(horizontal = AnimaSpacing.lg)
        )
    }
}
