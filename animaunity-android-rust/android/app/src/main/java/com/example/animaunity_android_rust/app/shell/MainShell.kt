package com.example.animaunity_android_rust.app.shell

import androidx.activity.compose.BackHandler
import androidx.compose.animation.Crossfade
import androidx.compose.animation.core.tween
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Scaffold
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.saveable.rememberSaveableStateHolder
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.tooling.preview.Preview
import androidx.compose.ui.unit.dp
import com.example.animaunity_android_rust.CommunityReplyItem
import com.example.animaunity_android_rust.PetItem
import com.example.animaunity_android_rust.PetMedicalRecordItem
import com.example.animaunity_android_rust.VetAppointmentItem
import com.example.animaunity_android_rust.VetClinicItem
import com.example.animaunity_android_rust.VetDoctorItem
import com.example.animaunity_android_rust.core.designsystem.components.AnimaIcon
import com.example.animaunity_android_rust.core.designsystem.illustrations.GroovyBackdropStyle
import com.example.animaunity_android_rust.core.designsystem.illustrations.RetroGroovyCompactBackground
import com.example.animaunity_android_rust.core.designsystem.theme.AnimaUnityTheme
import com.example.animaunity_android_rust.core.model.PetUi
import com.example.animaunity_android_rust.core.model.PostUi
import com.example.animaunity_android_rust.core.model.SamplePets
import com.example.animaunity_android_rust.core.model.SamplePosts
import com.example.animaunity_android_rust.feature.community.CommunityTabScreen
import com.example.animaunity_android_rust.feature.home.HomeTabScreen
import com.example.animaunity_android_rust.feature.pets.PetsTabScreen
import com.example.animaunity_android_rust.feature.profile.screens.ProfileTabScreen
import com.example.animaunity_android_rust.feature.vetcare.VetCareTabScreen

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
    profileBio: String? = null,
    profileIsVerified: Boolean = false,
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
    doctorsByClinicId: Map<String, List<VetDoctorItem>> = emptyMap(),
    doctorsLoadingByClinicId: Map<String, Boolean> = emptyMap(),
    onLoadClinicDoctors: (String) -> Unit = {},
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
    var hideBottomBarForDetail by remember { mutableStateOf(false) }
    val displayName = userName.trim().ifBlank { "Sahabat" }
    val firstName = displayName.substringBefore(' ')

    BackHandler(enabled = selectedTab != HomeTab.Home) {
        onTabSelected(HomeTab.Home)
    }

    RetroGroovyCompactBackground(
        style = GroovyBackdropStyle.ContentSubtle
    ) {
    Scaffold(
        modifier = modifier,
        containerColor = Color.Transparent,
        contentWindowInsets = WindowInsets(0.dp, 0.dp, 0.dp, 0.dp),
        bottomBar = {
            if (!hideBottomBarForDetail) {
                AnimaBottomBar(
                    selected = selectedTab,
                    darkTheme = darkTheme,
                    onSelect = { tab ->
                        hideBottomBarForDetail = false
                        onTabSelected(tab)
                    },
                    userAvatarUrl = userAvatarUrl,
                    userName = displayName
                )
            }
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
                            onOpenVetCare = { onTabSelected(HomeTab.VetCare) },
                            onOpenSettings = onOpenSecurity,
                            onOpenProfile = { onTabSelected(HomeTab.Profile) },
                            userName = displayName,
                            userAvatarUrl = userAvatarUrl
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
                            onLoadMedicalRecords = onLoadPetMedicalRecords,
                            onOpenSettings = onOpenSecurity,
                            userName = displayName,
                            userAvatarUrl = userAvatarUrl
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
                            onCreateReply = onCreatePostReply,
                            userName = displayName,
                            userAvatarUrl = userAvatarUrl,
                            onDetailVisibilityChange = { hideBottomBarForDetail = it }
                        )

                        HomeTab.VetCare -> VetCareTabScreen(
                            pets = pets,
                            onOpenPets = { onTabSelected(HomeTab.Pets) },
                            backendClinics = vetClinics,
                            useBackendClinics = useBackendVetClinics,
                            doctorsByClinicId = doctorsByClinicId,
                            doctorsLoadingByClinicId = doctorsLoadingByClinicId,
                            onLoadClinicDoctors = onLoadClinicDoctors,
                            appointments = vetAppointments,
                            isSubmitting = vetSubmitting,
                            infoMessage = vetInfo,
                            errorMessage = vetError,
                            onBookAppointment = onBookVetAppointment,
                            onCancelAppointment = onCancelVetAppointment,
                            onOpenSettings = onOpenSecurity,
                            userName = displayName,
                            userAvatarUrl = userAvatarUrl
                        )

                        HomeTab.Profile -> ProfileTabScreen(
                            userName = displayName,
                            userEmail = userEmail,
                            userAvatarUrl = userAvatarUrl,
                            bio = profileBio,
                            isVerified = profileIsVerified,
                            darkTheme = darkTheme,
                            onDarkThemeChange = onDarkThemeChange,
                            onOpenEditProfile = onOpenEditProfile,
                            onOpenSecurity = onOpenSecurity,
                            onOpenDesignSystem = onOpenDesignSystem,
                            onLogout = onLogout,
                            petCount = if (useBackendPets) backendPets.size else null
                        )
                    }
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
