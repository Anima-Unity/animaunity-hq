package com.example.animaunity_android_rust.ui.screens.home

import androidx.activity.compose.BackHandler
import androidx.compose.animation.Crossfade
import androidx.compose.animation.core.tween
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.NavigationBar
import androidx.compose.material3.NavigationBarItem
import androidx.compose.material3.NavigationBarItemDefaults
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.saveable.rememberSaveableStateHolder
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.tooling.preview.Preview
import androidx.compose.ui.unit.dp
import com.example.animaunity_android_rust.ui.components.AnimaIcon
import com.example.animaunity_android_rust.ui.components.AnimaIconGlyph
import com.example.animaunity_android_rust.ui.theme.AccentYellow
import com.example.animaunity_android_rust.ui.theme.AnimaUnityTheme
import com.example.animaunity_android_rust.ui.theme.InkGreen

/** Label sengaja berbahasa Indonesia mengikuti UI lain; ubah di sini kalau mau Home/Pets/Community/Profile. */
enum class HomeTab(val label: String, val icon: AnimaIcon) {
    Home("Beranda", AnimaIcon.Home),
    Pets("Hewan", AnimaIcon.Pets),
    Community("Komunitas", AnimaIcon.Community),
    Profile("Profil", AnimaIcon.Profile)
}

/**
 * Cangkang halaman utama: 4 tab + bottom navigation.
 * Tab terpilih di-hoist supaya tetap sama setelah kembali dari layar lain (mis. Design System).
 * Scroll tiap tab dipertahankan saat berpindah tab lewat SaveableStateHolder.
 */
@Composable
fun MainShell(
    selectedTab: HomeTab,
    onTabSelected: (HomeTab) -> Unit,
    darkTheme: Boolean,
    onDarkThemeChange: (Boolean) -> Unit,
    onOpenDesignSystem: () -> Unit,
    onLogout: () -> Unit,
    modifier: Modifier = Modifier,
    userName: String = "",
    userEmail: String = ""
) {
    val holder = rememberSaveableStateHolder()
    val displayName = userName.trim().ifBlank { "Sahabat" }
    val firstName = displayName.substringBefore(' ')

    // Back dari tab selain Beranda kembali ke Beranda; back di Beranda keluar aplikasi.
    BackHandler(enabled = selectedTab != HomeTab.Home) {
        onTabSelected(HomeTab.Home)
    }

    Scaffold(
        modifier = modifier,
        containerColor = MaterialTheme.colorScheme.background,
        // Header pastel menjangkau status bar, jadi inset atas ditangani TabHeader sendiri.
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
                            pets = SamplePets,
                            posts = SamplePosts,
                            onOpenPets = { onTabSelected(HomeTab.Pets) },
                            onOpenCommunity = { onTabSelected(HomeTab.Community) }
                        )

                        HomeTab.Pets -> PetsTabScreen(
                            pets = SamplePets,
                            // TODO: layar tambah hewan.
                            onAddPet = {}
                        )

                        HomeTab.Community -> CommunityTabScreen(
                            posts = SamplePosts,
                            // TODO: layar tulis postingan.
                            onNewPost = {}
                        )

                        HomeTab.Profile -> ProfileTabScreen(
                            userName = displayName,
                            userEmail = userEmail,
                            darkTheme = darkTheme,
                            onDarkThemeChange = onDarkThemeChange,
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
    val indicator = if (darkTheme) scheme.primaryContainer else AccentYellow
    val active = if (darkTheme) scheme.onPrimaryContainer else InkGreen
    val idle = scheme.onSurfaceVariant.copy(alpha = 0.7f)

    Column {
        HorizontalDivider(color = scheme.outline)

        NavigationBar(
            containerColor = scheme.surface,
            tonalElevation = 0.dp
        ) {
            HomeTab.entries.forEach { tab ->
                val isSelected = tab == selected
                NavigationBarItem(
                    selected = isSelected,
                    onClick = { onSelect(tab) },
                    icon = {
                        AnimaIconGlyph(
                            icon = tab.icon,
                            tint = if (isSelected) active else idle,
                            filled = isSelected
                        )
                    },
                    label = { Text(tab.label, style = MaterialTheme.typography.labelMedium) },
                    colors = NavigationBarItemDefaults.colors(
                        selectedIconColor = active,
                        selectedTextColor = active,
                        unselectedIconColor = idle,
                        unselectedTextColor = idle,
                        indicatorColor = indicator
                    )
                )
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

@Preview(name = "Shell · Light · Beranda", showBackground = true, widthDp = 360, heightDp = 800)
@Composable
private fun MainShellPreviewLight() = PreviewShell(dark = false, start = HomeTab.Home)

@Preview(name = "Shell · Dark · Hewan", showBackground = true, widthDp = 360, heightDp = 800)
@Composable
private fun MainShellPreviewDark() = PreviewShell(dark = true, start = HomeTab.Pets)
