package com.example.animaunity_android_rust.app.shell

import com.example.animaunity_android_rust.CommunityReplyItem
import com.example.animaunity_android_rust.PetItem
import com.example.animaunity_android_rust.PetMedicalRecordItem
import com.example.animaunity_android_rust.VetAppointmentItem
import com.example.animaunity_android_rust.VetClinicItem

import com.example.animaunity_android_rust.feature.community.CommunityTabScreen
import com.example.animaunity_android_rust.feature.profile.screens.ProfileTabScreen
import com.example.animaunity_android_rust.feature.vetcare.VetCareTabScreen

import com.example.animaunity_android_rust.feature.home.HomeTabScreen
import com.example.animaunity_android_rust.feature.pets.PetsTabScreen

import com.example.animaunity_android_rust.core.model.*
import com.example.animaunity_android_rust.core.designsystem.illustrations.*

import androidx.activity.compose.BackHandler
import androidx.compose.animation.Crossfade
import androidx.compose.animation.core.tween
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.saveable.rememberSaveableStateHolder
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.tooling.preview.Preview
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.animaunity_android_rust.core.designsystem.components.AnimaIcon
import com.example.animaunity_android_rust.core.designsystem.components.AnimaIconGlyph
import com.example.animaunity_android_rust.core.designsystem.theme.AnimaUnityTheme
import com.example.animaunity_android_rust.core.designsystem.theme.BrandGreen
import com.example.animaunity_android_rust.core.designsystem.theme.ForestGreen

enum class HomeTab(val label: String, val icon: AnimaIcon) {
    Home("Home", AnimaIcon.Home),
    Pets("Pets", AnimaIcon.Pets),
    Community("Community", AnimaIcon.Community),
    VetCare("Vet Care", AnimaIcon.Medical),
    Profile("Profile", AnimaIcon.Profile)
}

@Composable
fun MainShell(
    selectedTab: HomeTab,
    onTabSelected: (HomeTab) -> Unit,
    darkTheme: Boolean,
    onDarkThemeChange: (Boolean) -> Unit,
    onOpenEditProfile: () -> Unit = {},
    onOpenSecurity: () -> Unit = {},
    onOpenDesignSystem: () -> Unit,
    onLogout: () -> Unit,
    modifier: Modifier = Modifier,
    userName: String = "",
    userEmail: String = "",
    userAvatarUrl: String? = null,
    pets: List<PetUi> = SamplePets,
    backendPets: List<PetItem> = emptyList(),
    useBackendPets: Boolean = false,
    medicalRecordsByPetId: Map<String, List<PetMedicalRecordItem>> = emptyMap(),
    petsSubmitting: Boolean = false,
    petsError: String? = null,
    onCreatePet: ((name: String, kind: String, breed: String, birthDateIso: String, gender: String, onDone: () -> Unit) -> Unit)? = null,
    onLoadPetMedicalRecords: (String) -> Unit = {},
    posts: List<PostUi> = SamplePosts,
    repliesByPostId: Map<String, List<CommunityReplyItem>> = emptyMap(),
    communitySubmitting: Boolean = false,
    communityError: String? = null,
    onCreatePost: ((title: String, body: String, tag: String, onDone: () -> Unit) -> Unit)? = null,
    onTogglePostUpvote: (String) -> Unit = {},
    onLoadPostReplies: (String) -> Unit = {},
    onCreatePostReply: (postId: String, body: String, onDone: () -> Unit) -> Unit = { _, _, _ -> },
    vetClinics: List<VetClinicItem> = emptyList(),
    useBackendVetClinics: Boolean = false,
    vetAppointments: List<VetAppointmentItem> = emptyList(),
    vetSubmitting: Boolean = false,
    vetInfo: String? = null,
    vetError: String? = null,
    onBookVetAppointment: ((
        clinic: VetClinicItem,
        petId: String,
        petName: String,
        date: String,
        startTime: String,
        endTime: String,
        notes: String?,
        onDone: () -> Unit
    ) -> Unit)? = null,
    onCancelVetAppointment: (String) -> Unit = {}
) {
    val holder = rememberSaveableStateHolder()
    val displayName = userName.trim().ifBlank { "Sahabat" }
    val firstName = displayName.substringBefore(' ')

    BackHandler(enabled = selectedTab != HomeTab.Home) {
        onTabSelected(HomeTab.Home)
    }

    Scaffold(
        modifier = modifier,
        containerColor = MaterialTheme.colorScheme.background,
        contentWindowInsets = WindowInsets(0.dp, 0.dp, 0.dp, 0.dp),
        bottomBar = {
            AnimaBottomBar(
                selected = selectedTab,
                darkTheme = darkTheme,
                onSelect = onTabSelected
            )
        }
    ) { innerPadding ->
        Box(
            modifier = Modifier
                .fillMaxSize()
                .padding(innerPadding)
        ) {
            Crossfade(
                targetState = selectedTab,
                animationSpec = tween(durationMillis = 200),
                label = "tabCrossfade"
            ) { tab ->
                holder.SaveableStateProvider(tab.name) {
                    when (tab) {
                        HomeTab.Home -> HomeTabScreen(
                            firstName = firstName,
                            pets = pets,
                            posts = posts,
                            onOpenPets = { onTabSelected(HomeTab.Pets) },
                            onOpenCommunity = { onTabSelected(HomeTab.Community) },
                            onOpenVetCare = { onTabSelected(HomeTab.VetCare) }
                        )

                        HomeTab.Pets -> PetsTabScreen(
                            pets = pets,
                            onAddPet = {},
                            onOpenVetCare = { onTabSelected(HomeTab.VetCare) },
                            backendPets = backendPets,
                            useBackendSource = useBackendPets,
                            medicalRecordsByPetId = medicalRecordsByPetId,
                            isSubmitting = petsSubmitting,
                            errorMessage = petsError,
                            onCreatePet = onCreatePet,
                            onLoadMedicalRecords = onLoadPetMedicalRecords
                        )

                        HomeTab.Community -> CommunityTabScreen(
                            posts = posts,
                            onNewPost = {},
                            isSubmitting = communitySubmitting,
                            errorMessage = communityError,
                            repliesByPostId = repliesByPostId,
                            onCreatePost = onCreatePost,
                            onToggleUpvote = onTogglePostUpvote,
                            onLoadReplies = onLoadPostReplies,
                            onCreateReply = onCreatePostReply
                        )

                        HomeTab.VetCare -> VetCareTabScreen(
                            pets = pets,
                            onOpenPets = { onTabSelected(HomeTab.Pets) },
                            backendClinics = vetClinics,
                            useBackendClinics = useBackendVetClinics,
                            appointments = vetAppointments,
                            isSubmitting = vetSubmitting,
                            infoMessage = vetInfo,
                            errorMessage = vetError,
                            onBookAppointment = onBookVetAppointment,
                            onCancelAppointment = onCancelVetAppointment
                        )

                        HomeTab.Profile -> ProfileTabScreen(
                            userName = displayName,
                            userEmail = userEmail,
                            userAvatarUrl = userAvatarUrl,
                            darkTheme = darkTheme,
                            onDarkThemeChange = onDarkThemeChange,
                            onOpenEditProfile = onOpenEditProfile,
                            onOpenSecurity = onOpenSecurity,
                            onOpenDesignSystem = onOpenDesignSystem,
                            onLogout = onLogout
                        )
                    }
                }
            }
        }
    }
}

@Composable
private fun AnimaBottomBar(
    selected: HomeTab,
    darkTheme: Boolean,
    onSelect: (HomeTab) -> Unit
) {
    val scheme = MaterialTheme.colorScheme
    val activeColor = if (darkTheme) scheme.primary else ForestGreen
    val underlineColor = if (darkTheme) scheme.primary else BrandGreen
    val idleColor = scheme.onSurfaceVariant.copy(alpha = 0.65f)

    Surface(
        color = scheme.surface,
        tonalElevation = 0.dp
    ) {
        Column(modifier = Modifier.navigationBarsPadding()) {
            HorizontalDivider(color = scheme.outline)

            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .height(60.dp)
                    .padding(horizontal = 4.dp),
                verticalAlignment = Alignment.CenterVertically
            ) {
                HomeTab.entries.forEach { tab ->
                    val isSelected = tab == selected
                    val tint = if (isSelected) activeColor else idleColor
                    val interactionSource = remember { MutableInteractionSource() }

                    Column(
                        modifier = Modifier
                            .weight(1f)
                            .fillMaxSize()
                            .clickable(
                                interactionSource = interactionSource,
                                indication = null,
                                role = Role.Tab,
                                onClick = { onSelect(tab) }
                            ),
                        horizontalAlignment = Alignment.CenterHorizontally,
                        verticalArrangement = Arrangement.Center
                    ) {
                        AnimaIconGlyph(
                            icon = tab.icon,
                            tint = tint,
                            filled = isSelected,
                            iconSize = 22.dp
                        )

                        Text(
                            text = tab.label,
                            fontSize = 10.5.sp,
                            fontWeight = if (isSelected) FontWeight.Bold else FontWeight.Medium,
                            color = tint,
                            maxLines = 1,
                            softWrap = false,
                            overflow = TextOverflow.Ellipsis,
                            modifier = Modifier.padding(top = 2.dp)
                        )

                        Box(
                            modifier = Modifier
                                .padding(top = 3.dp)
                                .width(26.dp)
                                .height(3.dp)
                                .clip(CircleShape)
                                .background(if (isSelected) underlineColor else Color.Transparent)
                        )
                    }
                }
            }
        }
    }
}

@Composable
private fun PreviewShell(dark: Boolean, start: HomeTab) {
    var tab by remember { mutableStateOf(start) }
    AnimaUnityTheme(darkTheme = dark) {
        MainShell(
            selectedTab = tab,
            onTabSelected = { tab = it },
            darkTheme = dark,
            onDarkThemeChange = {},
            onOpenDesignSystem = {},
            onLogout = {},
            userName = "Dita Pramesti",
            userEmail = "dita@email.com"
        )
    }
}

@Preview(name = "Shell · Light · Home", showBackground = true, widthDp = 360, heightDp = 800)
@Composable
private fun MainShellPreviewLight() = PreviewShell(dark = false, start = HomeTab.Home)

@Preview(name = "Shell · Dark · Vet Care", showBackground = true, widthDp = 360, heightDp = 800)
@Composable
private fun MainShellPreviewDark() = PreviewShell(dark = true, start = HomeTab.VetCare)
