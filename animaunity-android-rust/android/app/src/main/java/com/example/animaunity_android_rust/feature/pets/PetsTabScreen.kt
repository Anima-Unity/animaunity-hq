package com.example.animaunity_android_rust.feature.pets

import com.example.animaunity_android_rust.feature.pets.components.PetKeyValueLineComponent

import com.example.animaunity_android_rust.feature.pets.components.InlineFormFieldComponent

import com.example.animaunity_android_rust.feature.pets.components.PetsPickerFieldComponent

import com.example.animaunity_android_rust.feature.pets.components.PetsFieldLabelComponent

import com.example.animaunity_android_rust.feature.pets.components.PetsTopBarComponent

import com.example.animaunity_android_rust.feature.pets.components.PetsSearchPillComponent

import com.example.animaunity_android_rust.feature.pets.components.PetsListCardComponent

import com.example.animaunity_android_rust.feature.pets.components.PetsListHeroComponent

import com.example.animaunity_android_rust.feature.pets.components.PetsConsultBannerComponent
import com.example.animaunity_android_rust.feature.pets.components.PetsEmptyStateComponent
import com.example.animaunity_android_rust.feature.pets.components.PetsFilterChipComponent

import com.example.animaunity_android_rust.app.shell.components.GlobalHeader

import com.example.animaunity_android_rust.PetItem
import com.example.animaunity_android_rust.PetMedicalRecordItem
import com.example.animaunity_android_rust.feature.pets.mapper.toAccentColor
import com.example.animaunity_android_rust.feature.pets.mapper.toFormattedAge
import com.example.animaunity_android_rust.feature.pets.mapper.toLocalizedSpecies

import com.example.animaunity_android_rust.core.model.*
import com.example.animaunity_android_rust.core.designsystem.illustrations.*

import com.example.animaunity_android_rust.core.designsystem.components.*

import androidx.activity.compose.BackHandler
import androidx.compose.ui.window.Dialog
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.platform.LocalContext
import androidx.compose.foundation.pager.rememberPagerState
import androidx.compose.foundation.pager.HorizontalPager
import android.content.Intent
import androidx.compose.animation.animateColorAsState
import androidx.compose.animation.core.Spring
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.spring
import androidx.compose.animation.core.tween
import androidx.compose.ui.draw.scale
import com.example.animaunity_android_rust.core.designsystem.theme.AnimaMotion
import com.example.animaunity_android_rust.core.designsystem.theme.AnimaTheme
import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.offset
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.BasicTextField
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.DatePicker
import androidx.compose.material3.DatePickerDialog
import androidx.compose.material3.DropdownMenu
import androidx.compose.material3.DropdownMenuItem
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.material3.rememberDatePickerState
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateListOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.drawBehind
import androidx.compose.ui.focus.onFocusChanged
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.PathEffect
import androidx.compose.ui.graphics.SolidColor
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.luminance
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.ui.zIndex
import com.example.animaunity_android_rust.core.designsystem.components.AnimaIcon
import com.example.animaunity_android_rust.core.designsystem.components.AnimaIconGlyph
import com.example.animaunity_android_rust.core.designsystem.illustrations.drawIntroHeart
import com.example.animaunity_android_rust.core.designsystem.illustrations.drawIntroPaw
import com.example.animaunity_android_rust.core.designsystem.theme.AccentLavender
import com.example.animaunity_android_rust.core.designsystem.theme.AccentPink
import com.example.animaunity_android_rust.core.designsystem.theme.AccentYellow
import com.example.animaunity_android_rust.core.designsystem.theme.AquaTop
import com.example.animaunity_android_rust.core.designsystem.theme.BrandGreen
import com.example.animaunity_android_rust.core.designsystem.theme.CaveatFont
import com.example.animaunity_android_rust.core.designsystem.theme.CreamTop
import com.example.animaunity_android_rust.core.designsystem.theme.ErrorRed
import com.example.animaunity_android_rust.core.designsystem.theme.ForestGreen
import com.example.animaunity_android_rust.core.designsystem.theme.InfoBlue
import com.example.animaunity_android_rust.core.designsystem.theme.InkGreen
import com.example.animaunity_android_rust.core.designsystem.theme.Mint
import com.example.animaunity_android_rust.core.designsystem.theme.SuccessGreen
import com.example.animaunity_android_rust.core.designsystem.theme.WarningAmber
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale
import java.util.TimeZone

private enum class PetsScreenRoute { List, PickCategory, AddForm, Detail }

private enum class PetDetailSubTab(val label: String) {
    Profil("Profil"),
    Kesehatan("Kesehatan"),
    Riwayat("Riwayat"),
    Foto("Foto")
}

internal data class ManagedPetItem(
    val id: String,
    val name: String,
    val kind: String,
    val age: String,
    val weight: String,
    val gender: String,
    val breed: String,
    val colorCoat: String,
    val birthDate: String,
    val microchip: String,
    val shelterName: String?,
    val distinctiveFeatures: String?,
    val about: String,
    val isHealthy: Boolean,
    val isFavorite: Boolean,
    val accent: Color
)

private data class PetCategoryOption(
    val title: String,
    val subtitle: String,
    val bgStart: Color,
    val bgEnd: Color,
    val accent: Color
)

private val PetCategoryOptions = listOf(
    PetCategoryOption("Kucing", "Teman manis\npenuh kasih", AccentPink.copy(alpha = 0.20f), AccentPink.copy(alpha = 0.36f), AccentPink),
    PetCategoryOption("Anjing", "Sahabat setia\nuntuk hidup sehat", Mint, AquaTop.copy(alpha = 0.48f), BrandGreen),
    PetCategoryOption("Kelinci", "Lucu dan mudah\ndirawat", AccentLavender.copy(alpha = 0.24f), AccentLavender.copy(alpha = 0.42f), AccentLavender),
    PetCategoryOption("Burung", "Meriahkan hari\ndengan kicauan", CreamTop, AccentYellow.copy(alpha = 0.40f), AccentYellow)
)

// Teks status "Perawatan" (amber gelap) agar kontras di atas chip kuning lembut.
private val AmberInk = Color(0xFF8A5A00)

private fun PetUi.toManagedPet(index: Int): ManagedPetItem {
    val isLuna = name.equals("Luna", ignoreCase = true) || kind.contains("anjing", ignoreCase = true)
    val isCiko = name.equals("Ciko", ignoreCase = true)
    return ManagedPetItem(
        id = id,
        name = name,
        kind = kind,
        age = age,
        weight = when {
            isLuna -> "11.4 kg"
            isCiko -> "3.6 kg"
            else -> "2.8 kg"
        },
        gender = if (isLuna) "Betina" else "Jantan",
        breed = when {
            isLuna -> "Golden Retriever"
            isCiko -> "British Shorthair"
            else -> "Domestic Short Hair"
        },
        colorCoat = when {
            isLuna -> "Krem Emas"
            isCiko -> "Abu Putih"
            else -> "Oranye Putih"
        },
        birthDate = when {
            isLuna -> "04 Mei 2025"
            isCiko -> "18 Agu 2023"
            else -> "12 Jan 2024"
        },
        microchip = "#${1234567890L + index * 111111L}",
        shelterName = null,
        distinctiveFeatures = null,
        about = if (isLuna) {
            "$name aktif diajak jalan pagi, ramah terhadap anak-anak, dan patuh saat pemeriksaan klinik."
        } else {
            "$name yang ceria, suka bermain, dan sangat manja. Selalu menemani di setiap aktivitas."
        },
        isHealthy = !isLuna,
        isFavorite = true,
        accent = accent
    )
}

private fun PetItem.toManagedPet(): ManagedPetItem {
    val localizedKind = toLocalizedSpecies()
    val localizedGender = when (gender?.trim()?.uppercase()) {
        "MALE", "JANTAN" -> "Jantan"
        "FEMALE", "BETINA" -> "Betina"
        else -> "Jantan"
    }
    return ManagedPetItem(
        id = id,
        name = name,
        kind = localizedKind,
        age = toFormattedAge(),
        weight = size?.takeIf { it.isNotBlank() } ?: "Normal",
        gender = localizedGender,
        breed = breed?.takeIf { it.isNotBlank() } ?: "Campuran",
        colorCoat = color?.takeIf { it.isNotBlank() } ?: "Alami",
        birthDate = dateOfBirth?.takeIf { it.isNotBlank() } ?: "-",
        microchip = microchipId?.takeIf { it.isNotBlank() } ?: "-",
        shelterName = shelterName?.takeIf { it.isNotBlank() },
        distinctiveFeatures = distinctiveFeatures?.takeIf { it.isNotBlank() },
        about = description?.takeIf { it.isNotBlank() }
            ?: "$name adalah ${localizedKind.lowercase()} kesayangan yang terdaftar di AnimaUnity.",
        isHealthy = !status.equals("SUSPENDED", ignoreCase = true),
        isFavorite = true,
        accent = toAccentColor()
    )
}

// ─────────────────────────────────────────────────────────────────────────────
// Entry point: state & routing TIDAK diubah, hanya UI di bawahnya.
// ─────────────────────────────────────────────────────────────────────────────

@Composable
fun PetsTabScreen(
    pets: List<PetUi>,
    onAddPet: () -> Unit,
    onOpenVetCare: () -> Unit = {},
    backendPets: List<PetItem> = emptyList(),
    useBackendSource: Boolean = false,
    medicalRecordsByPetId: Map<String, List<PetMedicalRecordItem>> = emptyMap(),
    isSubmitting: Boolean = false,
    errorMessage: String? = null,
    onCreatePet: ((name: String, kind: String, breed: String, birthDateIso: String, gender: String, onDone: () -> Unit) -> Unit)? = null,
    onLoadMedicalRecords: (String) -> Unit = {},
    onOpenSettings: () -> Unit = {},
    userName: String = "Sahabat",
    userAvatarUrl: String? = null
) {
    val managedPets = remember(pets, backendPets, useBackendSource) {
        mutableStateListOf<ManagedPetItem>().apply {
            if (useBackendSource) {
                addAll(backendPets.map { it.toManagedPet() })
            } else {
                addAll(pets.mapIndexed { idx, pet -> pet.toManagedPet(idx) })
            }
        }
    }

    var route by rememberSaveable { mutableStateOf(PetsScreenRoute.List) }
    var selectedPetId by rememberSaveable { mutableStateOf(managedPets.firstOrNull()?.id.orEmpty()) }
    var draftCategory by rememberSaveable { mutableStateOf("Kucing") }

    BackHandler(enabled = route != PetsScreenRoute.List) {
        route = when (route) {
            PetsScreenRoute.AddForm -> PetsScreenRoute.PickCategory
            else -> PetsScreenRoute.List
        }
    }

    when (route) {
        PetsScreenRoute.List -> {
            PetsListContent(
                pets = managedPets,
                userName = userName,
                userAvatarUrl = userAvatarUrl,
                onSelectPet = { pet ->
                    selectedPetId = pet.id
                    route = PetsScreenRoute.Detail
                },
                onToggleFavorite = { petId ->
                    val idx = managedPets.indexOfFirst { it.id == petId }
                    if (idx >= 0) {
                        managedPets[idx] = managedPets[idx].copy(isFavorite = !managedPets[idx].isFavorite)
                    }
                },
                onStartAddPet = { route = PetsScreenRoute.PickCategory },
                onOpenVetCare = onOpenVetCare,
                onOpenSettings = onOpenSettings
            )
        }

        PetsScreenRoute.PickCategory -> {
            PickPetCategoryContent(
                onBack = { route = PetsScreenRoute.List },
                onChooseCategory = { category ->
                    draftCategory = category
                    route = PetsScreenRoute.AddForm
                }
            )
        }

        PetsScreenRoute.AddForm -> {
            AddPetFormContent(
                initialCategory = draftCategory,
                isSubmitting = isSubmitting,
                errorMessage = errorMessage,
                onBack = { route = PetsScreenRoute.PickCategory },
                onSavePet = { name, kind, breed, birthDateIso, gender ->
                    if (onCreatePet != null) {
                        onCreatePet(name, kind, breed, birthDateIso, gender) {
                            onAddPet()
                            route = PetsScreenRoute.List
                        }
                    } else {
                        val newPet = ManagedPetItem(
                            id = "pet-${managedPets.size + 1}-${name.lowercase()}",
                            name = name,
                            kind = kind,
                            age = "Baru",
                            weight = "2.2 kg",
                            gender = gender,
                            breed = breed.ifBlank { "Campuran" },
                            colorCoat = "Alami",
                            birthDate = birthDateIso.ifBlank { "2026-11-14" },
                            microchip = "#${1234567890L + managedPets.size * 2468L}",
                            shelterName = null,
                            distinctiveFeatures = null,
                            about = "$name baru bergabung di keluarga AnimaUnity.",
                            isHealthy = true,
                            isFavorite = true,
                            accent = when (kind) {
                                "Anjing" -> BrandGreen
                                "Kelinci" -> AccentLavender
                                "Burung" -> AccentYellow
                                else -> AccentPink
                            }
                        )
                        managedPets.add(newPet)
                        selectedPetId = newPet.id
                        onAddPet()
                        route = PetsScreenRoute.List
                    }
                }
            )
        }

        PetsScreenRoute.Detail -> {
            val activePet = managedPets.firstOrNull { it.id == selectedPetId } ?: managedPets.firstOrNull()
            if (activePet == null) {
                route = PetsScreenRoute.List
            } else {
                LaunchedEffect(activePet.id) {
                    onLoadMedicalRecords(activePet.id)
                }
                PetDetailContent(
                    pet = activePet,
                    medicalRecords = medicalRecordsByPetId[activePet.id].orEmpty(),
                    onBack = { route = PetsScreenRoute.List },
                    onToggleFavorite = {
                        val idx = managedPets.indexOfFirst { it.id == activePet.id }
                        if (idx >= 0) {
                            managedPets[idx] = managedPets[idx].copy(isFavorite = !managedPets[idx].isFavorite)
                        }
                    },
                    onToggleHealthStatus = {
                        val idx = managedPets.indexOfFirst { it.id == activePet.id }
                        if (idx >= 0) {
                            managedPets[idx] = managedPets[idx].copy(isHealthy = !managedPets[idx].isHealthy)
                        }
                    },
                    onOpenVetCare = onOpenVetCare
                )
            }
        }
    }
}

// ─────────────────────────────────────────────────────────────────────────────
// Shared UI building blocks
// ─────────────────────────────────────────────────────────────────────────────

/** Latar halaman: gradasi mint lembut di atas + watermark paw samar (mengikuti referensi). */
@Composable
private fun Modifier.petsScreenBackground(): Modifier {
    val base = MaterialTheme.colorScheme.background
    val isDark = base.luminance() < 0.5f
    val topTint = Mint.copy(alpha = if (isDark) 0.10f else 0.55f)
    val midTint = AquaTop.copy(alpha = if (isDark) 0.04f else 0.14f)
    val pawTint = BrandGreen.copy(alpha = if (isDark) 0.08f else 0.06f)
    return this
        .background(Brush.verticalGradient(listOf(topTint, midTint, base)))
        .drawBehind {
            drawIntroPaw(size.width * 0.07f, size.height * 0.30f, 36.dp.toPx(), pawTint)
            drawIntroPaw(size.width * 0.95f, size.height * 0.52f, 40.dp.toPx(), pawTint)
            drawIntroPaw(size.width * 0.06f, size.height * 0.80f, 44.dp.toPx(), pawTint)
        }
}

/** Chip status yang dipakai di kartu list dan header detail. */
@Composable
internal fun PetsStatusChip(isHealthy: Boolean, modifier: Modifier = Modifier) {
    val bg = if (isHealthy) Mint.copy(alpha = 0.60f) else WarningAmber.copy(alpha = 0.20f)
    val fg = if (isHealthy) ForestGreen else AmberInk
    Row(
        modifier = modifier
            .clip(CircleShape)
            .background(bg)
            .padding(horizontal = 10.dp, vertical = 4.dp),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.spacedBy(5.dp)
    ) {
        VectorSymbol(
            symbol = if (isHealthy) UiSymbol.HeartFilled else UiSymbol.Calendar,
            tint = if (isHealthy) SuccessGreen else WarningAmber,
            size = 12.dp
        )
        Text(
            text = if (isHealthy) "Sehat" else "Perawatan",
            fontSize = 11.sp,
            fontWeight = FontWeight.SemiBold,
            color = fg
        )
    }
}

// ─────────────────────────────────────────────────────────────────────────────
// List
// ─────────────────────────────────────────────────────────────────────────────

@Composable
private fun PetsListContent(
    pets: List<ManagedPetItem>,
    userName: String,
    userAvatarUrl: String?,
    onSelectPet: (ManagedPetItem) -> Unit,
    onToggleFavorite: (String) -> Unit,
    onStartAddPet: () -> Unit,
    onOpenVetCare: () -> Unit,
    onOpenSettings: () -> Unit
) {
    val scheme = MaterialTheme.colorScheme
    var searchQuery by rememberSaveable { mutableStateOf("") }
    var selectedFilter by rememberSaveable { mutableStateOf("Semua") }
    var sortAscending by rememberSaveable { mutableStateOf(false) }

    val filters = listOf("Semua", "Kucing", "Anjing", "Lainnya")

    val displayedPets = remember(pets.size, pets.toList(), searchQuery, selectedFilter, sortAscending) {
        pets.filter { pet ->
            val matchesCategory = when (selectedFilter) {
                "Semua" -> true
                "Kucing" -> pet.kind.equals("Kucing", ignoreCase = true)
                "Anjing" -> pet.kind.equals("Anjing", ignoreCase = true)
                else -> !pet.kind.equals("Kucing", ignoreCase = true) && !pet.kind.equals("Anjing", ignoreCase = true)
            }
            val matchesQuery = searchQuery.isBlank() ||
                pet.name.contains(searchQuery.trim(), ignoreCase = true) ||
                pet.breed.contains(searchQuery.trim(), ignoreCase = true)
            matchesCategory && matchesQuery
        }.let { list ->
            if (sortAscending) list.sortedBy { it.name } else list
        }
    }

    Column(
        modifier = Modifier
            .fillMaxSize()
            .petsScreenBackground()
            .verticalScroll(rememberScrollState())
    ) {
        PetsListHeroComponent(
            userName = userName,
            userAvatarUrl = userAvatarUrl,
            onNotifications = onOpenVetCare,
            onSettings = onOpenSettings
        )

        // "Sheet" semi-transparan tempat search, filter, dan daftar hewan berada.
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .clip(RoundedCornerShape(topStart = 28.dp, topEnd = 28.dp))
                .background(scheme.surface.copy(alpha = 0.55f))
                .padding(start = 16.dp, end = 16.dp, top = 18.dp, bottom = 20.dp),
            verticalArrangement = Arrangement.spacedBy(12.dp)
        ) {
            // Search + tombol urutkan dalam satu baris
            Row(
                modifier = Modifier.fillMaxWidth(),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(10.dp)
            ) {
                PetsSearchPillComponent(
                    query = searchQuery,
                    onQueryChange = { searchQuery = it },
                    modifier = Modifier.weight(1f)
                )
                Box(
                    modifier = Modifier
                        .size(44.dp)
                        .clip(RoundedCornerShape(16.dp))
                        .background(if (sortAscending) Mint else scheme.surface)
                        .border(
                            width = 1.dp,
                            color = if (sortAscending) BrandGreen else scheme.outline,
                            shape = RoundedCornerShape(16.dp)
                        )
                        .clickable(onClickLabel = "Urutkan nama A-Z", role = Role.Button) {
                            sortAscending = !sortAscending
                        },
                    contentAlignment = Alignment.Center
                ) {
                    VectorSymbol(UiSymbol.Sort, InkGreen, size = 18.dp)
                }
            }

            // Filter chips berikon, lebar sama rata
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(6.dp)
            ) {
                filters.forEach { filter ->
                    PetsFilterChipComponent(
                        label = filter,
                        selected = filter == selectedFilter,
                        onClick = { selectedFilter = filter },
                        modifier = Modifier.weight(1f)
                    )
                }
            }

            // Tombol "+ Tambah Hewan Peliharaan"
            Surface(
                onClick = onStartAddPet,
                shape = RoundedCornerShape(16.dp),
                color = Mint.copy(alpha = 0.55f),
                border = BorderStroke(1.dp, BrandGreen.copy(alpha = 0.20f)),
                modifier = Modifier
                    .fillMaxWidth()
                    .height(48.dp)
            ) {
                Box(
                    modifier = Modifier
                        .fillMaxSize()
                        .padding(horizontal = 14.dp)
                ) {
                    Row(
                        modifier = Modifier.align(Alignment.Center),
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.spacedBy(8.dp)
                    ) {
                        Box(
                            modifier = Modifier
                                .size(22.dp)
                                .clip(CircleShape)
                                .background(BrandGreen),
                            contentAlignment = Alignment.Center
                        ) {
                            VectorSymbol(UiSymbol.Plus, Color.White, size = 12.dp)
                        }
                        Text(
                            text = "Tambah Hewan Peliharaan",
                            fontSize = 13.sp,
                            fontWeight = FontWeight.Bold,
                            color = InkGreen
                        )
                    }
                    VectorSymbol(
                        UiSymbol.ChevronRight,
                        BrandGreen,
                        size = 16.dp,
                        modifier = Modifier.align(Alignment.CenterEnd)
                    )
                }
            }

            // Daftar kartu atau empty state
            if (displayedPets.isEmpty()) {
                PetsEmptyStateComponent(
                    onAddPet = onStartAddPet,
                    modifier = Modifier.padding(vertical = 4.dp)
                )
            } else {
                Column(verticalArrangement = Arrangement.spacedBy(10.dp)) {
                    displayedPets.forEachIndexed { index, pet ->
                        PetsListCardComponent(
                            pet = pet,
                            highlighted = index == 0,
                            onClick = { onSelectPet(pet) },
                            onToggleFavorite = { onToggleFavorite(pet.id) }
                        )
                    }
                }
            }

            PetsConsultBannerComponent(onClick = onOpenVetCare)
        }
    }
}

// ─────────────────────────────────────────────────────────────────────────────
// Pick category
// ─────────────────────────────────────────────────────────────────────────────

@Composable
private fun PickPetCategoryContent(
    onBack: () -> Unit,
    onChooseCategory: (String) -> Unit
) {
    val scheme = MaterialTheme.colorScheme
    Column(
        modifier = Modifier
            .fillMaxSize()
            .petsScreenBackground()
            .statusBarsPadding()
            .verticalScroll(rememberScrollState())
            .padding(horizontal = 16.dp, vertical = 8.dp),
        verticalArrangement = Arrangement.spacedBy(14.dp)
    ) {
        PetsTopBarComponent(title = "Pilih Kategori", onBack = onBack)

        Box(
            modifier = Modifier
                .fillMaxWidth()
                .height(112.dp)
                .clip(RoundedCornerShape(24.dp))
                .background(
                    Brush.horizontalGradient(
                        colors = listOf(Mint, AccentYellow.copy(alpha = 0.34f))
                    )
                )
                .border(1.dp, BrandGreen.copy(alpha = 0.22f), RoundedCornerShape(24.dp))
                .padding(start = 16.dp, end = 6.dp)
        ) {
            Row(
                modifier = Modifier.fillMaxSize(),
                verticalAlignment = Alignment.CenterVertically
            ) {
                Row(
                    modifier = Modifier.weight(0.56f),
                    verticalAlignment = Alignment.Bottom
                ) {
                    Text(
                        text = "Hewan mana\nyang ingin kamu\npelihara?",
                        fontSize = 16.sp,
                        lineHeight = 20.sp,
                        fontWeight = FontWeight.Bold,
                        color = InkGreen
                    )
                    Spacer(Modifier.width(4.dp))
                    VectorSymbol(UiSymbol.HeartOutline, AccentPink, size = 14.dp, modifier = Modifier.padding(bottom = 2.dp))
                }
                WinkingCategoryMascot(
                    modifier = Modifier
                        .weight(0.44f)
                        .fillMaxHeight()
                )
            }
        }

        PetCategoryOptions.chunked(2).forEach { rowItems ->
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(12.dp)
            ) {
                rowItems.forEach { option ->
                    Box(
                        modifier = Modifier
                            .weight(1f)
                            .clip(RoundedCornerShape(22.dp))
                            .background(Brush.verticalGradient(listOf(option.bgStart, option.bgEnd)))
                            .border(1.dp, scheme.outline.copy(alpha = 0.6f), RoundedCornerShape(22.dp))
                            .clickable(role = Role.Button) { onChooseCategory(option.title) }
                            .padding(10.dp)
                    ) {
                        Column(
                            horizontalAlignment = Alignment.CenterHorizontally,
                            verticalArrangement = Arrangement.spacedBy(8.dp)
                        ) {
                            CategoryPetPortrait(
                                category = option.title,
                                accent = option.accent,
                                modifier = Modifier
                                    .fillMaxWidth()
                                    .height(96.dp)
                                    .clip(RoundedCornerShape(16.dp))
                            )

                            Text(
                                text = option.title,
                                fontSize = 15.sp,
                                fontWeight = FontWeight.Bold,
                                color = InkGreen
                            )

                            Row(
                                modifier = Modifier.fillMaxWidth(),
                                verticalAlignment = Alignment.CenterVertically,
                                horizontalArrangement = Arrangement.SpaceBetween
                            ) {
                                Text(
                                    text = option.subtitle,
                                    fontSize = 11.sp,
                                    lineHeight = 14.sp,
                                    color = InkGreen.copy(alpha = 0.8f),
                                    modifier = Modifier.weight(1f)
                                )
                                Box(
                                    modifier = Modifier
                                        .size(26.dp)
                                        .clip(CircleShape)
                                        .background(Color.White.copy(alpha = 0.85f)),
                                    contentAlignment = Alignment.Center
                                ) {
                                    VectorSymbol(UiSymbol.ArrowRight, InkGreen, size = 12.dp)
                                }
                            }
                        }
                    }
                }
            }
        }
    }
}

// ─────────────────────────────────────────────────────────────────────────────
// Add form
// ─────────────────────────────────────────────────────────────────────────────

@OptIn(ExperimentalMaterial3Api::class)
@Composable
private fun AddPetFormContent(
    initialCategory: String,
    isSubmitting: Boolean = false,
    errorMessage: String? = null,
    onBack: () -> Unit,
    onSavePet: (name: String, kind: String, breed: String, birthDate: String, gender: String) -> Unit
) {
    val scheme = MaterialTheme.colorScheme
    var name by rememberSaveable { mutableStateOf("") }
    var selectedKind by rememberSaveable { mutableStateOf(initialCategory) }
    var breed by rememberSaveable { mutableStateOf("") }
    var birthDate by rememberSaveable { mutableStateOf("") }
    var gender by rememberSaveable { mutableStateOf("Jantan") }
    var photoSelected by rememberSaveable { mutableStateOf(false) }
    var kindMenuExpanded by rememberSaveable { mutableStateOf(false) }
    var showDatePicker by rememberSaveable { mutableStateOf(false) }

    val kinds = listOf("Kucing", "Anjing", "Kelinci", "Burung", "Lainnya")

    Column(
        modifier = Modifier
            .fillMaxSize()
            .petsScreenBackground()
            .statusBarsPadding()
            .verticalScroll(rememberScrollState())
            .padding(horizontal = 16.dp, vertical = 8.dp),
        verticalArrangement = Arrangement.spacedBy(14.dp)
    ) {
        PetsTopBarComponent(
            title = "Tambah Hewan Peliharaan",
            onBack = onBack,
            trailing = {
                Box(
                    modifier = Modifier
                        .size(28.dp)
                        .clip(CircleShape)
                        .background(BrandGreen),
                    contentAlignment = Alignment.Center
                ) {
                    VectorSymbol(UiSymbol.Help, Color.White, size = 14.dp)
                }
            }
        )

        // Kotak unggah foto
        Box(
            modifier = Modifier
                .fillMaxWidth()
                .height(132.dp)
                .clip(RoundedCornerShape(24.dp))
                .background(Mint.copy(alpha = 0.50f))
                .drawBehind {
                    drawRoundRect(
                        color = BrandGreen.copy(alpha = 0.55f),
                        style = Stroke(
                            width = 1.4.dp.toPx(),
                            pathEffect = PathEffect.dashPathEffect(floatArrayOf(10f, 8f), 0f)
                        ),
                        cornerRadius = CornerRadius(24.dp.toPx())
                    )
                }
                .clickable(role = Role.Button) { photoSelected = !photoSelected }
                .padding(10.dp),
            contentAlignment = Alignment.Center
        ) {
            Column(
                horizontalAlignment = Alignment.CenterHorizontally,
                verticalArrangement = Arrangement.spacedBy(4.dp)
            ) {
                if (photoSelected) {
                    CategoryPetPortrait(
                        category = selectedKind,
                        accent = BrandGreen,
                        modifier = Modifier
                            .size(64.dp)
                            .clip(RoundedCornerShape(16.dp))
                    )
                } else {
                    UploadCameraIllustration(modifier = Modifier.size(width = 128.dp, height = 64.dp))
                }
                Text(
                    text = if (photoSelected) "Foto Pratinjau Siap (Ketuk untuk ganti)" else "Unggah Foto Hewan",
                    fontSize = 13.sp,
                    fontWeight = FontWeight.Bold,
                    color = InkGreen
                )
                Text(
                    text = "JPG, PNG (maks. 5MB)",
                    fontSize = 11.sp,
                    color = scheme.onSurfaceVariant
                )
            }
        }

        Text(
            text = "Informasi Hewan",
            fontSize = 15.sp,
            fontWeight = FontWeight.Bold,
            color = scheme.onBackground
        )

        // 1. Nama Hewan
        InlineFormFieldComponent(
            label = "Nama Hewan",
            icon = AnimaIcon.Pets,
            value = name,
            onValueChange = { name = it },
            placeholder = "Contoh: Milo"
        )

        // 2. Jenis Hewan (dropdown)
        Box {
            PetsPickerFieldComponent(
                label = "Jenis Hewan",
                icon = AnimaIcon.Home,
                text = selectedKind,
                isPlaceholder = false,
                onClick = { kindMenuExpanded = true },
                trailing = {
                    VectorSymbol(UiSymbol.ChevronDown, scheme.onSurfaceVariant, size = 16.dp)
                }
            )

            DropdownMenu(
                expanded = kindMenuExpanded,
                onDismissRequest = { kindMenuExpanded = false }
            ) {
                kinds.forEach { option ->
                    DropdownMenuItem(
                        text = { Text(option, fontSize = 13.sp) },
                        onClick = {
                            selectedKind = option
                            kindMenuExpanded = false
                        }
                    )
                }
            }
        }

        // 3. Ras
        InlineFormFieldComponent(
            label = "Ras",
            icon = AnimaIcon.IdCard,
            value = breed,
            onValueChange = { breed = it },
            placeholder = "Contoh: Persia"
        )

        // 4. Tanggal Lahir (DatePickerDialog)
        PetsPickerFieldComponent(
            label = "Tanggal Lahir",
            icon = AnimaIcon.Calendar,
            text = birthDate.ifBlank { "Pilih Tanggal" },
            isPlaceholder = birthDate.isBlank(),
            onClick = { showDatePicker = true },
            trailing = {
                VectorSymbol(UiSymbol.ChevronDown, scheme.onSurfaceVariant, size = 16.dp)
            }
        )

        // 5. Jenis Kelamin
        Column(verticalArrangement = Arrangement.spacedBy(6.dp)) {
            PetsFieldLabelComponent("Jenis Kelamin")
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(10.dp)
            ) {
                listOf("Jantan", "Betina").forEach { g ->
                    val selected = gender == g
                    val isMaleOption = g == "Jantan"
                    Row(
                        modifier = Modifier
                            .weight(1f)
                            .height(44.dp)
                            .clip(CircleShape)
                            .background(if (selected) Mint else scheme.surface)
                            .border(
                                width = if (selected) 1.5.dp else 1.dp,
                                color = if (selected) BrandGreen else scheme.outline,
                                shape = CircleShape
                            )
                            .clickable(role = Role.RadioButton) { gender = g },
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.Center
                    ) {
                        Text(
                            text = if (isMaleOption) "♂" else "♀",
                            fontSize = 14.sp,
                            fontWeight = FontWeight.Bold,
                            color = if (isMaleOption) InfoBlue else AccentPink
                        )
                        Spacer(Modifier.width(6.dp))
                        Text(
                            text = g,
                            fontSize = 13.sp,
                            fontWeight = if (selected) FontWeight.Bold else FontWeight.Medium,
                            color = InkGreen
                        )
                    }
                }
            }
        }

        if (!errorMessage.isNullOrBlank()) {
            Text(
                text = errorMessage,
                fontSize = 12.sp,
                color = ErrorRed,
                modifier = Modifier.fillMaxWidth()
            )
        }

        Spacer(Modifier.height(2.dp))

        Button(
            enabled = !isSubmitting,
            onClick = {
                val finalName = name.trim().ifBlank { "Mochi" }
                onSavePet(finalName, selectedKind, breed.trim(), birthDate.trim(), gender)
            },
            shape = CircleShape,
            colors = ButtonDefaults.buttonColors(
                containerColor = BrandGreen,
                contentColor = Color.White
            ),
            modifier = Modifier
                .fillMaxWidth()
                .height(52.dp)
        ) {
            Row(
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                Text(
                    text = if (isSubmitting) "Menyimpan..." else "Simpan Hewan",
                    style = MaterialTheme.typography.labelLarge,
                    fontWeight = FontWeight.Bold
                )
                VectorSymbol(UiSymbol.ArrowRight, Color.White, size = 14.dp)
            }
        }

        Spacer(Modifier.height(8.dp))
    }

    if (showDatePicker) {
        val datePickerState = rememberDatePickerState()
        DatePickerDialog(
            onDismissRequest = { showDatePicker = false },
            confirmButton = {
                TextButton(
                    onClick = {
                        datePickerState.selectedDateMillis?.let { millis ->
                            val fmt = SimpleDateFormat("yyyy-MM-dd", Locale.US).apply {
                                timeZone = TimeZone.getTimeZone("UTC")
                            }
                            birthDate = fmt.format(Date(millis))
                        }
                        showDatePicker = false
                    }
                ) { Text("Pilih") }
            },
            dismissButton = {
                TextButton(onClick = { showDatePicker = false }) { Text("Batal") }
            }
        ) {
            DatePicker(state = datePickerState)
        }
    }
}

// ─────────────────────────────────────────────────────────────────────────────
// Detail (Legacy pet/[id].tsx Bento Sheet + Digital Passport & Medical Log)
// ─────────────────────────────────────────────────────────────────────────────

@Composable
private fun PetDetailContent(
    pet: ManagedPetItem,
    medicalRecords: List<PetMedicalRecordItem> = emptyList(),
    onBack: () -> Unit,
    onToggleFavorite: () -> Unit,
    onToggleHealthStatus: () -> Unit,
    onOpenVetCare: () -> Unit
) {
    val scheme = MaterialTheme.colorScheme
    val extended = AnimaTheme.colors
    val context = LocalContext.current

    var showPassportDialog by rememberSaveable { mutableStateOf(false) }
    var showMedicalSheet by rememberSaveable { mutableStateOf(false) }

    val isMale = pet.gender.equals("Jantan", ignoreCase = true)
    val maleColor = InfoBlue
    val femaleColor = AccentPink

    val formattedSize = remember(pet.weight) {
        when (pet.weight.trim().uppercase()) {
            "S", "SMALL" -> "Small (S)"
            "M", "MEDIUM" -> "Medium (M)"
            "L", "LARGE" -> "Large (L)"
            "XL", "EXTRA_LARGE" -> "Extra Large"
            else -> pet.weight
        }
    }

    val formattedMicrochip = remember(pet.microchip, pet.id) {
        val raw = pet.microchip.removePrefix("ID ").trim()
        if (raw.isBlank() || raw == "-") {
            "#${pet.id.take(8).uppercase()}"
        } else if (raw.startsWith("#")) {
            raw
        } else {
            "#$raw"
        }
    }

    val galleryTones = remember(pet.accent) {
        listOf(pet.accent, AquaTop, AccentYellow)
    }
    val pagerState = rememberPagerState(pageCount = { galleryTones.size })

    val sharePassport = {
        val shareBody = buildString {
            appendLine("🛡️ Paspor Digital Resmi AnimaUnity")
            appendLine("Nama: ${pet.name}")
            appendLine("Spesies: ${pet.kind} (${pet.breed})")
            appendLine("Microchip: $formattedMicrochip")
            append("Verifikasi Identitas: animaunity://passport/${pet.id}")
        }
        val intent = Intent(Intent.ACTION_SEND).apply {
            type = "text/plain"
            putExtra(Intent.EXTRA_SUBJECT, "Paspor Digital AnimaUnity - ${pet.name}")
            putExtra(Intent.EXTRA_TEXT, shareBody)
        }
        runCatching {
            context.startActivity(Intent.createChooser(intent, "Bagikan Paspor Digital"))
        }
    }

    Box(
        modifier = Modifier
            .fillMaxSize()
            .background(scheme.background)
    ) {
        Column(
            modifier = Modifier
                .fillMaxSize()
                .verticalScroll(rememberScrollState())
                .padding(bottom = 104.dp)
        ) {
            // ── 1. Immersive Hero Carousel ──
            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .height(292.dp)
            ) {
                HorizontalPager(
                    state = pagerState,
                    modifier = Modifier.fillMaxSize()
                ) { page ->
                    CategoryPetPortrait(
                        category = pet.kind,
                        accent = galleryTones[page],
                        modifier = Modifier.fillMaxSize()
                    )
                }

                // Bottom scrim untuk kontras indikator galeri & transisi sheet
                Box(
                    modifier = Modifier
                        .align(Alignment.BottomCenter)
                        .fillMaxWidth()
                        .height(88.dp)
                        .background(
                            Brush.verticalGradient(
                                colors = listOf(Color.Transparent, Color.Black.copy(alpha = 0.34f))
                            )
                        )
                )

                // Hero Counter Pill & Animated Pill Dots
                Row(
                    modifier = Modifier
                        .align(Alignment.BottomCenter)
                        .fillMaxWidth()
                        .padding(start = 20.dp, end = 20.dp, bottom = 36.dp),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Row(
                        modifier = Modifier
                            .clip(RoundedCornerShape(8.dp))
                            .background(Color(0xFF0F172A).copy(alpha = 0.65f))
                            .padding(horizontal = 9.dp, vertical = 4.dp),
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.spacedBy(4.dp)
                    ) {
                        VectorSymbol(UiSymbol.Grid, Color.White, size = 11.dp)
                        Text(
                            text = "${pagerState.currentPage + 1}/${galleryTones.size}",
                            color = Color.White,
                            fontSize = 10.5.sp,
                            fontWeight = FontWeight.Bold
                        )
                    }

                    Row(
                        horizontalArrangement = Arrangement.spacedBy(5.dp),
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        repeat(galleryTones.size) { index ->
                            val selected = pagerState.currentPage == index
                            Box(
                                modifier = Modifier
                                    .height(5.dp)
                                    .width(if (selected) 22.dp else 6.dp)
                                    .clip(RoundedCornerShape(3.dp))
                                    .background(
                                        if (selected) Color.White else Color.White.copy(alpha = 0.45f)
                                    )
                            )
                        }
                    }
                }
            }

            // ── 2. Overlapping Modern Bento Sheet ──
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .offset(y = (-24).dp)
                    .clip(RoundedCornerShape(topStart = 30.dp, topEnd = 30.dp))
                    .background(scheme.background)
                    .padding(horizontal = 18.dp, vertical = 22.dp),
                verticalArrangement = Arrangement.spacedBy(16.dp)
            ) {
                // Top Identity Header
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.Top
                ) {
                    Column(
                        modifier = Modifier.weight(1f),
                        verticalArrangement = Arrangement.spacedBy(4.dp)
                    ) {
                        Row(
                            verticalAlignment = Alignment.CenterVertically,
                            horizontalArrangement = Arrangement.spacedBy(8.dp)
                        ) {
                            Text(
                                text = pet.name,
                                fontSize = 26.sp,
                                fontWeight = FontWeight.ExtraBold,
                                letterSpacing = (-0.5).sp,
                                color = scheme.onBackground,
                                maxLines = 1,
                                overflow = TextOverflow.Ellipsis,
                                modifier = Modifier.weight(1f, fill = false)
                            )

                            Row(
                                modifier = Modifier
                                    .clip(RoundedCornerShape(8.dp))
                                    .background(
                                        if (isMale) maleColor.copy(alpha = 0.12f)
                                        else femaleColor.copy(alpha = 0.12f)
                                    )
                                    .padding(horizontal = 8.dp, vertical = 3.dp),
                                verticalAlignment = Alignment.CenterVertically,
                                horizontalArrangement = Arrangement.spacedBy(3.dp)
                            ) {
                                Text(
                                    text = if (isMale) "♂" else "♀",
                                    fontSize = 11.sp,
                                    fontWeight = FontWeight.Bold,
                                    color = if (isMale) maleColor else femaleColor
                                )
                                Text(
                                    text = if (isMale) "Jantan" else "Betina",
                                    fontSize = 10.5.sp,
                                    fontWeight = FontWeight.Bold,
                                    color = if (isMale) maleColor else femaleColor
                                )
                            }
                        }

                        Text(
                            text = "${pet.breed} • ${pet.colorCoat}",
                            fontSize = 13.5.sp,
                            fontWeight = FontWeight.Medium,
                            color = scheme.onSurfaceVariant
                        )
                    }

                    Spacer(Modifier.width(8.dp))

                    // Status Badge dengan Pulse Dot
                    Row(
                        modifier = Modifier
                            .clip(CircleShape)
                            .background(
                                if (pet.isHealthy) extended.successContainer
                                else WarningAmber.copy(alpha = 0.18f)
                            )
                            .clickable(
                                onClickLabel = "Ubah status kesehatan",
                                role = Role.Button,
                                onClick = onToggleHealthStatus
                            )
                            .padding(horizontal = 10.dp, vertical = 5.dp),
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.spacedBy(5.dp)
                    ) {
                        Box(
                            modifier = Modifier
                                .size(6.dp)
                                .clip(CircleShape)
                                .background(if (pet.isHealthy) SuccessGreen else WarningAmber)
                        )
                        Text(
                            text = if (pet.isHealthy) "MILIK SAYA" else "PERAWATAN",
                            fontSize = 10.sp,
                            fontWeight = FontWeight.Bold,
                            letterSpacing = 0.4.sp,
                            color = if (pet.isHealthy) ForestGreen else AmberInk
                        )
                    }
                }

                // ── 3. Asymmetrical SaaS Bento Grid ──
                Column(verticalArrangement = Arrangement.spacedBy(10.dp)) {
                    // HERO E-PASSPORT TILE
                    AnimaCard(
                        modifier = Modifier.fillMaxWidth(),
                        variant = AnimaCardVariant.Elevated,
                        highlighted = true,
                        onClick = { showPassportDialog = true }
                    ) {
                        Box(modifier = Modifier.fillMaxWidth()) {
                            // Ambient emerald glow di pojok kanan atas
                            Box(
                                modifier = Modifier
                                    .align(Alignment.TopEnd)
                                    .offset(x = 24.dp, y = (-24).dp)
                                    .size(92.dp)
                                    .clip(CircleShape)
                                    .background(scheme.primary.copy(alpha = 0.08f))
                            )

                            Column(
                                modifier = Modifier
                                    .fillMaxWidth()
                                    .padding(16.dp),
                                verticalArrangement = Arrangement.spacedBy(12.dp)
                            ) {
                                Row(
                                    modifier = Modifier.fillMaxWidth(),
                                    horizontalArrangement = Arrangement.SpaceBetween,
                                    verticalAlignment = Alignment.CenterVertically
                                ) {
                                    Box(
                                        modifier = Modifier
                                            .size(36.dp)
                                            .clip(RoundedCornerShape(12.dp))
                                            .background(extended.successContainer),
                                        contentAlignment = Alignment.Center
                                    ) {
                                        AnimaIconGlyph(AnimaIcon.IdCard, SuccessGreen, iconSize = 18.dp)
                                    }

                                    Box(
                                        modifier = Modifier
                                            .clip(RoundedCornerShape(6.dp))
                                            .background(extended.successContainer)
                                            .padding(horizontal = 8.dp, vertical = 3.5.dp)
                                    ) {
                                        Text(
                                            text = "E-PASSPORT READY",
                                            fontSize = 9.5.sp,
                                            fontWeight = FontWeight.Bold,
                                            letterSpacing = 0.5.sp,
                                            color = ForestGreen
                                        )
                                    }
                                }

                                Row(
                                    modifier = Modifier.fillMaxWidth(),
                                    horizontalArrangement = Arrangement.SpaceBetween,
                                    verticalAlignment = Alignment.CenterVertically
                                ) {
                                    Column(modifier = Modifier.weight(1f)) {
                                        Text(
                                            text = "Paspor Digital Resmi",
                                            fontSize = 16.sp,
                                            fontWeight = FontWeight.Bold,
                                            letterSpacing = (-0.2).sp,
                                            color = scheme.onSurface
                                        )
                                        Text(
                                            text = "Ketuk untuk QR & sertifikat identitas",
                                            fontSize = 12.sp,
                                            color = scheme.onSurfaceVariant
                                        )
                                    }

                                    Box(
                                        modifier = Modifier
                                            .size(30.dp)
                                            .clip(CircleShape)
                                            .background(extended.accentSoft),
                                        contentAlignment = Alignment.Center
                                    ) {
                                        VectorSymbol(UiSymbol.ArrowRight, scheme.primary, size = 14.dp)
                                    }
                                }
                            }
                        }
                    }

                    // DUAL SPLIT ROW: Estimasi Umur + Ukuran Tubuh
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.spacedBy(10.dp)
                    ) {
                        AnimaCard(
                            modifier = Modifier.weight(1f),
                            variant = AnimaCardVariant.Elevated
                        ) {
                            Row(
                                modifier = Modifier.padding(12.dp),
                                verticalAlignment = Alignment.CenterVertically,
                                horizontalArrangement = Arrangement.spacedBy(10.dp)
                            ) {
                                Box(
                                    modifier = Modifier
                                        .size(36.dp)
                                        .clip(RoundedCornerShape(12.dp))
                                        .background(extended.accentSoft),
                                    contentAlignment = Alignment.Center
                                ) {
                                    VectorSymbol(UiSymbol.Calendar, scheme.primary, size = 16.dp)
                                }
                                Column(
                                    modifier = Modifier.weight(1f),
                                    verticalArrangement = Arrangement.spacedBy(1.dp)
                                ) {
                                    Text(
                                        text = "ESTIMASI UMUR",
                                        fontSize = 9.sp,
                                        fontWeight = FontWeight.Bold,
                                        letterSpacing = 0.5.sp,
                                        color = scheme.onSurfaceVariant
                                    )
                                    Text(
                                        text = pet.age,
                                        fontSize = 13.5.sp,
                                        fontWeight = FontWeight.Bold,
                                        color = scheme.onSurface,
                                        maxLines = 1,
                                        overflow = TextOverflow.Ellipsis
                                    )
                                }
                            }
                        }

                        AnimaCard(
                            modifier = Modifier.weight(1f),
                            variant = AnimaCardVariant.Elevated
                        ) {
                            Row(
                                modifier = Modifier.padding(12.dp),
                                verticalAlignment = Alignment.CenterVertically,
                                horizontalArrangement = Arrangement.spacedBy(10.dp)
                            ) {
                                Box(
                                    modifier = Modifier
                                        .size(36.dp)
                                        .clip(RoundedCornerShape(12.dp))
                                        .background(InfoBlue.copy(alpha = 0.12f)),
                                    contentAlignment = Alignment.Center
                                ) {
                                    AnimaIconGlyph(AnimaIcon.Pets, InfoBlue, iconSize = 16.dp)
                                }
                                Column(
                                    modifier = Modifier.weight(1f),
                                    verticalArrangement = Arrangement.spacedBy(1.dp)
                                ) {
                                    Text(
                                        text = "UKURAN TUBUH",
                                        fontSize = 9.sp,
                                        fontWeight = FontWeight.Bold,
                                        letterSpacing = 0.5.sp,
                                        color = scheme.onSurfaceVariant
                                    )
                                    Text(
                                        text = formattedSize,
                                        fontSize = 13.5.sp,
                                        fontWeight = FontWeight.Bold,
                                        color = scheme.onSurface,
                                        maxLines = 1,
                                        overflow = TextOverflow.Ellipsis
                                    )
                                }
                            }
                        }
                    }
                }

                // ── 4. Origin & NFC Microchip Card ──
                AnimaCard(
                    modifier = Modifier.fillMaxWidth(),
                    variant = AnimaCardVariant.Elevated
                ) {
                    Column(
                        modifier = Modifier.padding(16.dp),
                        verticalArrangement = Arrangement.spacedBy(12.dp)
                    ) {
                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            verticalAlignment = Alignment.CenterVertically,
                            horizontalArrangement = Arrangement.spacedBy(12.dp)
                        ) {
                            Box(
                                modifier = Modifier
                                    .size(36.dp)
                                    .clip(RoundedCornerShape(12.dp))
                                    .background(InfoBlue.copy(alpha = 0.12f)),
                                contentAlignment = Alignment.Center
                            ) {
                                AnimaIconGlyph(AnimaIcon.Home, InfoBlue, iconSize = 18.dp)
                            }
                            Column(
                                modifier = Modifier.weight(1f),
                                verticalArrangement = Arrangement.spacedBy(2.dp)
                            ) {
                                Text(
                                    text = "PENGASUH / SHELTER",
                                    fontSize = 9.sp,
                                    fontWeight = FontWeight.Bold,
                                    letterSpacing = 0.5.sp,
                                    color = scheme.onSurfaceVariant
                                )
                                Text(
                                    text = pet.shelterName ?: "Adopsi Mandiri (U2U)",
                                    fontSize = 13.5.sp,
                                    fontWeight = FontWeight.Bold,
                                    color = scheme.onSurface
                                )
                            }
                        }

                        HorizontalDivider(color = scheme.outline.copy(alpha = 0.45f))

                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            verticalAlignment = Alignment.CenterVertically,
                            horizontalArrangement = Arrangement.spacedBy(12.dp)
                        ) {
                            Box(
                                modifier = Modifier
                                    .size(36.dp)
                                    .clip(RoundedCornerShape(12.dp))
                                    .background(extended.accentSoft),
                                contentAlignment = Alignment.Center
                            ) {
                                AnimaIconGlyph(AnimaIcon.Qr, scheme.primary, iconSize = 18.dp)
                            }
                            Column(
                                modifier = Modifier.weight(1f),
                                verticalArrangement = Arrangement.spacedBy(2.dp)
                            ) {
                                Text(
                                    text = "MICROCHIP NFC ID",
                                    fontSize = 9.sp,
                                    fontWeight = FontWeight.Bold,
                                    letterSpacing = 0.5.sp,
                                    color = scheme.onSurfaceVariant
                                )
                                Row(
                                    modifier = Modifier.fillMaxWidth(),
                                    horizontalArrangement = Arrangement.SpaceBetween,
                                    verticalAlignment = Alignment.CenterVertically
                                ) {
                                    Text(
                                        text = formattedMicrochip,
                                        fontSize = 13.sp,
                                        fontWeight = FontWeight.Bold,
                                        fontFamily = FontFamily.Monospace,
                                        color = scheme.onSurface
                                    )
                                    Box(
                                        modifier = Modifier
                                            .clip(RoundedCornerShape(5.dp))
                                            .background(extended.successContainer)
                                            .padding(horizontal = 6.dp, vertical = 2.dp)
                                    ) {
                                        Text(
                                            text = "ACTIVE",
                                            fontSize = 8.5.sp,
                                            fontWeight = FontWeight.Bold,
                                            letterSpacing = 0.5.sp,
                                            color = ForestGreen
                                        )
                                    }
                                }
                            }
                        }
                    }
                }

                // ── 5. Medical Summary Section ──
                AnimaCard(
                    modifier = Modifier.fillMaxWidth(),
                    variant = AnimaCardVariant.Elevated
                ) {
                    Column(
                        modifier = Modifier.padding(16.dp),
                        verticalArrangement = Arrangement.spacedBy(10.dp)
                    ) {
                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.SpaceBetween,
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            Row(
                                verticalAlignment = Alignment.CenterVertically,
                                horizontalArrangement = Arrangement.spacedBy(8.dp)
                            ) {
                                Box(
                                    modifier = Modifier
                                        .size(32.dp)
                                        .clip(RoundedCornerShape(10.dp))
                                        .background(extended.accentSoft),
                                    contentAlignment = Alignment.Center
                                ) {
                                    VectorSymbol(UiSymbol.HeartFilled, scheme.primary, size = 15.dp)
                                }
                                Text(
                                    text = "Ringkasan Kesehatan & Vaksin",
                                    fontSize = 14.5.sp,
                                    fontWeight = FontWeight.Bold,
                                    color = scheme.onSurface
                                )
                            }

                            Text(
                                text = "${medicalRecords.size} Log",
                                fontSize = 11.5.sp,
                                fontWeight = FontWeight.SemiBold,
                                color = scheme.primary,
                                modifier = Modifier.clickable { showMedicalSheet = true }
                            )
                        }

                        if (medicalRecords.isEmpty()) {
                            Text(
                                text = "Belum ada catatan vaksin atau pemeriksaan publik yang tercatat.",
                                fontSize = 12.5.sp,
                                color = scheme.onSurfaceVariant
                            )
                        } else {
                            medicalRecords.take(3).forEachIndexed { idx, rec ->
                                if (idx > 0) {
                                    HorizontalDivider(color = scheme.outline.copy(alpha = 0.35f))
                                }
                                Row(
                                    modifier = Modifier.fillMaxWidth(),
                                    horizontalArrangement = Arrangement.SpaceBetween,
                                    verticalAlignment = Alignment.CenterVertically
                                ) {
                                    Column(modifier = Modifier.weight(1f)) {
                                        Text(
                                            text = rec.title,
                                            fontSize = 13.sp,
                                            fontWeight = FontWeight.SemiBold,
                                            color = scheme.onSurface,
                                            maxLines = 1,
                                            overflow = TextOverflow.Ellipsis
                                        )
                                        Text(
                                            text = rec.clinicName ?: rec.recordDate,
                                            fontSize = 11.5.sp,
                                            color = scheme.onSurfaceVariant
                                        )
                                    }
                                    Text(
                                        text = rec.recordDate,
                                        fontSize = 11.5.sp,
                                        fontWeight = FontWeight.SemiBold,
                                        color = scheme.primary
                                    )
                                }
                            }
                        }
                    }
                }

                // ── 6. Ciri Khusus & Karakteristik (jika tersedia) ──
                if (!pet.distinctiveFeatures.isNullOrBlank()) {
                    AnimaCard(
                        modifier = Modifier.fillMaxWidth(),
                        variant = AnimaCardVariant.Accent
                    ) {
                        Column(
                            modifier = Modifier.padding(16.dp),
                            verticalArrangement = Arrangement.spacedBy(8.dp)
                        ) {
                            Row(
                                verticalAlignment = Alignment.CenterVertically,
                                horizontalArrangement = Arrangement.spacedBy(8.dp)
                            ) {
                                Box(
                                    modifier = Modifier
                                        .size(22.dp)
                                        .clip(RoundedCornerShape(7.dp))
                                        .background(scheme.primary),
                                    contentAlignment = Alignment.Center
                                ) {
                                    VectorSymbol(UiSymbol.Pin, Color.White, size = 12.dp)
                                }
                                Text(
                                    text = "Ciri Khusus & Karakteristik",
                                    fontSize = 13.sp,
                                    fontWeight = FontWeight.Bold,
                                    color = scheme.primary
                                )
                            }
                            Text(
                                text = pet.distinctiveFeatures,
                                fontSize = 13.sp,
                                lineHeight = 20.sp,
                                color = scheme.onSurface
                            )
                        }
                    }
                }

                // ── 7. Deskripsi Profil ("Tentang {pet.name}") ──
                Column(verticalArrangement = Arrangement.spacedBy(6.dp)) {
                    Text(
                        text = "Tentang ${pet.name}",
                        fontSize = 16.5.sp,
                        fontWeight = FontWeight.Bold,
                        letterSpacing = (-0.3).sp,
                        color = scheme.onBackground
                    )
                    Text(
                        text = pet.about,
                        fontSize = 13.5.sp,
                        lineHeight = 21.sp,
                        color = scheme.onSurfaceVariant
                    )
                }
            }
        }

        // ── 8. Floating Glassmorphic Header ──
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .statusBarsPadding()
                .padding(horizontal = 16.dp, vertical = 10.dp),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            GlassCircleActionButton(
                onClick = onBack,
                contentDescription = "Kembali"
            ) {
                VectorSymbol(UiSymbol.ChevronLeft, Color.White, size = 19.dp)
            }

            Row(
                horizontalArrangement = Arrangement.spacedBy(10.dp),
                verticalAlignment = Alignment.CenterVertically
            ) {
                GlassCircleActionButton(
                    onClick = { showPassportDialog = true },
                    contentDescription = "Paspor Digital"
                ) {
                    AnimaIconGlyph(AnimaIcon.Qr, Color.White, iconSize = 18.dp)
                }

                GlassCircleActionButton(
                    onClick = onToggleFavorite,
                    contentDescription = "Favorit"
                ) {
                    VectorSymbol(
                        symbol = if (pet.isFavorite) UiSymbol.HeartFilled else UiSymbol.HeartOutline,
                        tint = if (pet.isFavorite) AccentPink else Color.White,
                        size = 18.dp
                    )
                }

                GlassCircleActionButton(
                    onClick = { sharePassport() },
                    contentDescription = "Bagikan"
                ) {
                    VectorSymbol(UiSymbol.Megaphone, Color.White, size = 18.dp)
                }
            }
        }

        // ── 9. Floating Island Dock (Bottom Action Capsule) ──
        Box(
            modifier = Modifier
                .align(Alignment.BottomCenter)
                .fillMaxWidth()
                .padding(horizontal = 20.dp, vertical = 14.dp)
        ) {
            Surface(
                shape = RoundedCornerShape(26.dp),
                color = extended.surfaceElevated,
                border = BorderStroke(1.2.dp, scheme.outline.copy(alpha = 0.75f)),
                shadowElevation = 8.dp,
                modifier = Modifier.fillMaxWidth()
            ) {
                Row(
                    modifier = Modifier.padding(8.dp),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(10.dp)
                ) {
                    // Squircle Edit / Toggle Status Button
                    Box(
                        modifier = Modifier
                            .size(48.dp)
                            .clip(RoundedCornerShape(18.dp))
                            .background(extended.accentSoft)
                            .border(1.dp, scheme.outline.copy(alpha = 0.6f), RoundedCornerShape(18.dp))
                            .clickable(
                                onClickLabel = "Ubah status kesehatan",
                                role = Role.Button,
                                onClick = onToggleHealthStatus
                            ),
                        contentAlignment = Alignment.Center
                    ) {
                        VectorSymbol(UiSymbol.Edit, scheme.onSurface, size = 19.dp)
                    }

                    // Primary Capsule Action Pill
                    Box(
                        modifier = Modifier
                            .weight(1f)
                            .height(48.dp)
                            .clip(RoundedCornerShape(20.dp))
                            .background(
                                Brush.horizontalGradient(
                                    listOf(extended.primaryGradientStart, extended.primaryGradientEnd)
                                )
                            )
                            .clickable(role = Role.Button) { showMedicalSheet = true },
                        contentAlignment = Alignment.Center
                    ) {
                        Row(
                            verticalAlignment = Alignment.CenterVertically,
                            horizontalArrangement = Arrangement.spacedBy(8.dp)
                        ) {
                            AnimaIconGlyph(AnimaIcon.Medical, Color.White, iconSize = 18.dp)
                            Text(
                                text = "Paspor & Log Medis",
                                color = Color.White,
                                fontSize = 14.sp,
                                fontWeight = FontWeight.Bold,
                                letterSpacing = 0.2.sp
                            )
                        }
                    }
                }
            }
        }
    }

    // ── Modal: Paspor Digital Resmi (porting passport.tsx) ──
    if (showPassportDialog) {
        DigitalPassportDialog(
            pet = pet,
            formattedMicrochip = formattedMicrochip,
            isMale = isMale,
            onShare = { sharePassport() },
            onDismiss = { showPassportDialog = false }
        )
    }

    // ── Modal: Rekam Medis & Vaksin (porting medical-log.tsx) ──
    if (showMedicalSheet) {
        MedicalLogDialog(
            pet = pet,
            formattedMicrochip = formattedMicrochip,
            medicalRecords = medicalRecords,
            onBookVet = {
                showMedicalSheet = false
                onOpenVetCare()
            },
            onDismiss = { showMedicalSheet = false }
        )
    }
}

@Composable
private fun GlassCircleActionButton(
    onClick: () -> Unit,
    contentDescription: String,
    content: @Composable () -> Unit
) {
    Box(
        modifier = Modifier
            .size(40.dp)
            .clip(RoundedCornerShape(14.dp))
            .background(Color(0xFF0F172A).copy(alpha = 0.65f))
            .border(1.dp, Color.White.copy(alpha = 0.22f), RoundedCornerShape(14.dp))
            .clickable(onClickLabel = contentDescription, role = Role.Button, onClick = onClick),
        contentAlignment = Alignment.Center
    ) {
        content()
    }
}

@Composable
private fun DigitalPassportDialog(
    pet: ManagedPetItem,
    formattedMicrochip: String,
    isMale: Boolean,
    onShare: () -> Unit,
    onDismiss: () -> Unit
) {
    val scheme = MaterialTheme.colorScheme
    val extended = AnimaTheme.colors

    val mrzName = pet.name.uppercase().replace(Regex("[^A-Z0-9]+"), "<")
    val mrzId = formattedMicrochip.replace(Regex("[^A-Za-z0-9]"), "").uppercase()
    val mrzLine1 = "P<ANIMA<<$mrzName".padEnd(34, '<').take(34)
    val mrzLine2 = "${mrzId}<${if (isMale) "M" else "F"}<UNITY".padEnd(34, '<').take(34)

    Dialog(onDismissRequest = onDismiss) {
        AnimaCard(
            modifier = Modifier.fillMaxWidth(),
            variant = AnimaCardVariant.Elevated,
            highlighted = true
        ) {
            Column {
                Column(
                    modifier = Modifier.padding(20.dp),
                    verticalArrangement = Arrangement.spacedBy(16.dp)
                ) {
                    // Brand Header
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Row(
                            verticalAlignment = Alignment.CenterVertically,
                            horizontalArrangement = Arrangement.spacedBy(8.dp)
                        ) {
                            Box(
                                modifier = Modifier
                                    .size(32.dp)
                                    .clip(RoundedCornerShape(9.dp))
                                    .background(extended.accentSoft),
                                contentAlignment = Alignment.Center
                            ) {
                                AnimaIconGlyph(AnimaIcon.Pets, scheme.primary, iconSize = 16.dp)
                            }
                            Column {
                                Text(
                                    text = "ANIMA UNITY",
                                    fontSize = 12.sp,
                                    fontWeight = FontWeight.Bold,
                                    letterSpacing = 0.6.sp,
                                    color = scheme.onSurface
                                )
                                Text(
                                    text = "OFFICIAL PASSPORT",
                                    fontSize = 8.5.sp,
                                    fontWeight = FontWeight.Bold,
                                    letterSpacing = 0.8.sp,
                                    color = scheme.onSurfaceVariant
                                )
                            }
                        }

                        Row(
                            modifier = Modifier
                                .clip(RoundedCornerShape(8.dp))
                                .background(extended.successContainer)
                                .padding(horizontal = 9.dp, vertical = 4.dp),
                            verticalAlignment = Alignment.CenterVertically,
                            horizontalArrangement = Arrangement.spacedBy(4.dp)
                        ) {
                            VectorSymbol(UiSymbol.Check, SuccessGreen, size = 12.dp)
                            Text(
                                text = "VERIFIED",
                                fontSize = 10.sp,
                                fontWeight = FontWeight.Bold,
                                letterSpacing = 0.5.sp,
                                color = ForestGreen
                            )
                        }
                    }

                    // Identity Row
                    Row(
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.spacedBy(14.dp)
                    ) {
                        CategoryPetPortrait(
                            category = pet.kind,
                            accent = pet.accent,
                            modifier = Modifier
                                .size(74.dp)
                                .clip(RoundedCornerShape(18.dp))
                                .border(2.dp, scheme.primary, RoundedCornerShape(18.dp))
                        )

                        Column(
                            modifier = Modifier.weight(1f),
                            verticalArrangement = Arrangement.spacedBy(3.dp)
                        ) {
                            Text(
                                text = "NAMA",
                                fontSize = 8.5.sp,
                                fontWeight = FontWeight.Bold,
                                letterSpacing = 1.sp,
                                color = scheme.onSurfaceVariant
                            )
                            Text(
                                text = pet.name,
                                fontSize = 20.sp,
                                fontWeight = FontWeight.Bold,
                                color = scheme.onSurface
                            )
                            Text(
                                text = "${pet.breed} · ${if (isMale) "Jantan ♂" else "Betina ♀"}",
                                fontSize = 12.5.sp,
                                fontWeight = FontWeight.Medium,
                                color = scheme.onSurfaceVariant
                            )
                            Row(
                                modifier = Modifier
                                    .padding(top = 2.dp)
                                    .clip(RoundedCornerShape(8.dp))
                                    .background(scheme.background)
                                    .border(1.dp, scheme.outline, RoundedCornerShape(8.dp))
                                    .padding(horizontal = 9.dp, vertical = 4.dp),
                                verticalAlignment = Alignment.CenterVertically,
                                horizontalArrangement = Arrangement.spacedBy(6.dp)
                            ) {
                                AnimaIconGlyph(AnimaIcon.Qr, scheme.primary, iconSize = 13.dp)
                                Text(
                                    text = formattedMicrochip,
                                    fontSize = 11.5.sp,
                                    fontWeight = FontWeight.Bold,
                                    fontFamily = FontFamily.Monospace,
                                    color = scheme.onSurface
                                )
                            }
                        }
                    }

                    // QR Verification Block
                    Row(
                        modifier = Modifier
                            .fillMaxWidth()
                            .clip(RoundedCornerShape(16.dp))
                            .background(scheme.background)
                            .border(1.dp, scheme.outline.copy(alpha = 0.65f), RoundedCornerShape(16.dp))
                            .padding(12.dp),
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.spacedBy(12.dp)
                    ) {
                        Box(
                            modifier = Modifier
                                .size(76.dp)
                                .clip(RoundedCornerShape(12.dp))
                                .background(Color.White)
                                .border(1.5.dp, scheme.primary, RoundedCornerShape(12.dp)),
                            contentAlignment = Alignment.Center
                        ) {
                            AnimaIconGlyph(AnimaIcon.Qr, Color(0xFF0F172A), iconSize = 48.dp)
                        }

                        Column(
                            modifier = Modifier.weight(1f),
                            verticalArrangement = Arrangement.spacedBy(4.dp)
                        ) {
                            Text(
                                text = "Pindai Paspor",
                                fontSize = 14.sp,
                                fontWeight = FontWeight.Bold,
                                color = scheme.onSurface
                            )
                            Text(
                                text = "Gunakan kode ini untuk verifikasi sertifikat vaksin & rekam medis darurat.",
                                fontSize = 11.5.sp,
                                lineHeight = 16.sp,
                                color = scheme.onSurfaceVariant
                            )
                        }
                    }

                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.spacedBy(10.dp)
                    ) {
                        AnimaSecondaryButton(
                            label = "Tutup",
                            onClick = onDismiss,
                            modifier = Modifier.weight(1f)
                        )
                        AnimaPrimaryButton(
                            label = "Bagikan",
                            showArrow = false,
                            onClick = onShare,
                            modifier = Modifier.weight(1f)
                        )
                    }
                }

                // MRZ Strip ala Paspor Resmi
                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .background(scheme.background)
                        .border(1.dp, scheme.outline.copy(alpha = 0.5f))
                        .padding(horizontal = 20.dp, vertical = 10.dp),
                    verticalArrangement = Arrangement.spacedBy(2.dp)
                ) {
                    Text(
                        text = mrzLine1,
                        fontFamily = FontFamily.Monospace,
                        fontSize = 10.sp,
                        letterSpacing = 1.sp,
                        color = scheme.onSurfaceVariant,
                        maxLines = 1
                    )
                    Text(
                        text = mrzLine2,
                        fontFamily = FontFamily.Monospace,
                        fontSize = 10.sp,
                        letterSpacing = 1.sp,
                        color = scheme.onSurfaceVariant,
                        maxLines = 1
                    )
                }
            }
        }
    }
}

@Composable
private fun MedicalLogDialog(
    pet: ManagedPetItem,
    formattedMicrochip: String,
    medicalRecords: List<PetMedicalRecordItem>,
    onBookVet: () -> Unit,
    onDismiss: () -> Unit
) {
    val scheme = MaterialTheme.colorScheme
    val extended = AnimaTheme.colors

    Dialog(onDismissRequest = onDismiss) {
        AnimaCard(
            modifier = Modifier.fillMaxWidth(),
            variant = AnimaCardVariant.Elevated
        ) {
            Column(
                modifier = Modifier.padding(20.dp),
                verticalArrangement = Arrangement.spacedBy(14.dp)
            ) {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Column {
                        Text(
                            text = "Rekam Medis & Vaksin",
                            fontSize = 16.sp,
                            fontWeight = FontWeight.Bold,
                            color = scheme.onSurface
                        )
                        Text(
                            text = "${pet.name} · $formattedMicrochip",
                            fontSize = 11.5.sp,
                            color = scheme.onSurfaceVariant
                        )
                    }

                    Box(
                        modifier = Modifier
                            .clip(CircleShape)
                            .background(extended.accentSoft)
                            .padding(horizontal = 10.dp, vertical = 4.dp)
                    ) {
                        Text(
                            text = "${medicalRecords.size} Catatan",
                            fontSize = 11.sp,
                            fontWeight = FontWeight.Bold,
                            color = scheme.primary
                        )
                    }
                }

                if (medicalRecords.isEmpty()) {
                    Column(
                        modifier = Modifier
                            .fillMaxWidth()
                            .clip(RoundedCornerShape(16.dp))
                            .background(scheme.background)
                            .padding(18.dp),
                        horizontalAlignment = Alignment.CenterHorizontally,
                        verticalArrangement = Arrangement.spacedBy(6.dp)
                    ) {
                        VectorSymbol(UiSymbol.HeartOutline, scheme.primary, size = 28.dp)
                        Text(
                            text = "Belum Ada Catatan Medis",
                            fontSize = 14.sp,
                            fontWeight = FontWeight.Bold,
                            color = scheme.onSurface
                        )
                        Text(
                            text = "Jadwalkan kunjungan dokter hewan untuk mulai mencatat vaksin dan pemeriksaan ${pet.name}.",
                            fontSize = 12.sp,
                            lineHeight = 17.sp,
                            textAlign = TextAlign.Center,
                            color = scheme.onSurfaceVariant
                        )
                    }
                } else {
                    Column(verticalArrangement = Arrangement.spacedBy(10.dp)) {
                        medicalRecords.forEach { rec ->
                            val clinicOrVet = listOfNotNull(rec.clinicName, rec.vetName)
                                .filter { it.isNotBlank() }
                                .joinToString(" · ")
                            Column(
                                modifier = Modifier
                                    .fillMaxWidth()
                                    .clip(RoundedCornerShape(14.dp))
                                    .background(scheme.background)
                                    .border(1.dp, scheme.outline.copy(alpha = 0.5f), RoundedCornerShape(14.dp))
                                    .padding(12.dp),
                                verticalArrangement = Arrangement.spacedBy(4.dp)
                            ) {
                                Row(
                                    modifier = Modifier.fillMaxWidth(),
                                    horizontalArrangement = Arrangement.SpaceBetween
                                ) {
                                    Text(
                                        text = rec.title,
                                        fontSize = 13.sp,
                                        fontWeight = FontWeight.Bold,
                                        color = scheme.onSurface,
                                        modifier = Modifier.weight(1f)
                                    )
                                    Text(
                                        text = rec.recordDate,
                                        fontSize = 11.sp,
                                        fontWeight = FontWeight.SemiBold,
                                        color = scheme.primary
                                    )
                                }
                                if (clinicOrVet.isNotBlank()) {
                                    Text(
                                        text = clinicOrVet,
                                        fontSize = 12.sp,
                                        color = scheme.onSurfaceVariant
                                    )
                                }
                            }
                        }
                    }
                }

                AnimaPrimaryButton(
                    label = "Jadwalkan Pemeriksaan Vet Care",
                    onClick = onBookVet
                )
                AnimaSecondaryButton(
                    label = "Tutup",
                    onClick = onDismiss
                )
            }
        }
    }
}
