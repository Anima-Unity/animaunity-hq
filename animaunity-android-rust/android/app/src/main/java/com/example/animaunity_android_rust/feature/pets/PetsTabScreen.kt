package com.example.animaunity_android_rust.feature.pets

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

private data class ManagedPetItem(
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
                onOpenVetCare = onOpenVetCare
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
private fun PetsStatusChip(isHealthy: Boolean, modifier: Modifier = Modifier) {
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

/** Top bar sub-layar: tombol kembali bulat, judul di tengah, slot kanan opsional. */
@Composable
private fun PetsTopBar(
    title: String,
    onBack: () -> Unit,
    trailing: @Composable () -> Unit = { Spacer(Modifier.size(40.dp)) }
) {
    val scheme = MaterialTheme.colorScheme
    Row(
        modifier = Modifier.fillMaxWidth(),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.SpaceBetween
    ) {
        Box(
            modifier = Modifier
                .size(40.dp)
                .clip(CircleShape)
                .background(scheme.surface)
                .border(1.dp, scheme.outline, CircleShape)
                .clickable(onClickLabel = "Kembali", role = Role.Button, onClick = onBack),
            contentAlignment = Alignment.Center
        ) {
            VectorSymbol(UiSymbol.ChevronLeft, scheme.onBackground, size = 18.dp)
        }
        Text(
            text = title,
            style = MaterialTheme.typography.titleMedium,
            fontWeight = FontWeight.Bold,
            color = scheme.onBackground
        )
        Box(modifier = Modifier.size(40.dp), contentAlignment = Alignment.Center) {
            trailing()
        }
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
    onOpenVetCare: () -> Unit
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
        PetsListHero(
            userName = userName,
            userAvatarUrl = userAvatarUrl,
            onNotifications = onOpenVetCare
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
                PetsSearchPill(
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
                    PetsFilterChip(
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
                PetsEmptyStateCard(
                    onAddPet = onStartAddPet,
                    modifier = Modifier.padding(vertical = 4.dp)
                )
            } else {
                Column(verticalArrangement = Arrangement.spacedBy(10.dp)) {
                    displayedPets.forEachIndexed { index, pet ->
                        PetsListCard(
                            pet = pet,
                            highlighted = index == 0,
                            onClick = { onSelectPet(pet) },
                            onToggleFavorite = { onToggleFavorite(pet.id) }
                        )
                    }
                }
            }

            PetsConsultBanner(onClick = onOpenVetCare)
        }
    }
}

@Composable
private fun PetsListHero(
    userName: String,
    userAvatarUrl: String?,
    onNotifications: () -> Unit
) {
    Column(
        modifier = Modifier
            .fillMaxWidth()
            // Di atas sheet supaya kaki maskot "bertumpu" di tepi sheet seperti referensi.
            .zIndex(1f)
            .statusBarsPadding()
            .padding(start = 16.dp, end = 16.dp, top = 4.dp)
    ) {
        GlobalHeader(
            userName = userName,
            userAvatarUrl = userAvatarUrl,
            onNotifications = onNotifications
        )

        Row(
            modifier = Modifier
                .fillMaxWidth()
                .height(104.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            Column(
                modifier = Modifier
                    .weight(0.54f)
                    .padding(bottom = 14.dp),
                verticalArrangement = Arrangement.spacedBy(4.dp)
            ) {
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Text(
                        text = "Pets",
                        fontFamily = CaveatFont,
                        fontWeight = FontWeight.Bold,
                        fontSize = 36.sp,
                        lineHeight = 38.sp,
                        color = InkGreen
                    )
                    Spacer(Modifier.width(6.dp))
                    Canvas(modifier = Modifier.size(20.dp)) {
                        drawIntroHeart(size.width / 2f, size.height / 2f, size.minDimension, AccentPink)
                    }
                }

                Row(verticalAlignment = Alignment.CenterVertically) {
                    Text(
                        text = "Kelola hewan kesayanganmu\ndengan penuh cinta",
                        fontSize = 11.5.sp,
                        lineHeight = 15.sp,
                        color = InkGreen.copy(alpha = 0.85f)
                    )
                    Spacer(Modifier.width(4.dp))
                    Canvas(
                        modifier = Modifier
                            .align(Alignment.Bottom)
                            .size(13.dp)
                    ) {
                        drawIntroPaw(size.width / 2f, size.height / 2f, size.minDimension, BrandGreen)
                    }
                }
            }

            PeekingPetsMascot(
                modifier = Modifier
                    .weight(0.46f)
                    .fillMaxHeight()
                    .offset(y = 8.dp)
            )
        }
    }
}

@Composable
private fun PetsFilterChip(
    label: String,
    selected: Boolean,
    onClick: () -> Unit,
    modifier: Modifier = Modifier
) {
    val scheme = MaterialTheme.colorScheme
    Row(
        modifier = modifier
            .height(38.dp)
            .clip(CircleShape)
            .background(if (selected) BrandGreen else scheme.surface)
            .border(
                width = 1.dp,
                color = if (selected) BrandGreen else scheme.outline.copy(alpha = 0.7f),
                shape = CircleShape
            )
            .clickable(role = Role.Tab, onClick = onClick)
            .padding(horizontal = 6.dp),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.Center
    ) {
        PetsFilterGlyph(label = label, selected = selected)
        Spacer(Modifier.width(5.dp))
        Text(
            text = label,
            fontSize = 11.5.sp,
            fontWeight = if (selected) FontWeight.Bold else FontWeight.Medium,
            color = if (selected) Color.White else scheme.onSurface,
            maxLines = 1,
            overflow = TextOverflow.Ellipsis
        )
    }
}

@Composable
private fun PetsFilterGlyph(label: String, selected: Boolean) {
    val tint = if (selected) Color.White else ForestGreen
    when (label) {
        "Semua" -> Canvas(modifier = Modifier.size(14.dp)) {
            drawIntroPaw(size.width / 2f, size.height / 2f, size.minDimension, tint)
        }

        "Kucing" -> CategoryPetPortrait(
            category = "Kucing",
            accent = AccentPink,
            modifier = Modifier
                .size(18.dp)
                .clip(CircleShape)
        )

        "Anjing" -> CategoryPetPortrait(
            category = "Anjing",
            accent = BrandGreen,
            modifier = Modifier
                .size(18.dp)
                .clip(CircleShape)
        )

        else -> Row(horizontalArrangement = Arrangement.spacedBy(2.dp)) {
            repeat(3) {
                Box(
                    modifier = Modifier
                        .size(3.dp)
                        .clip(CircleShape)
                        .background(tint)
                )
            }
        }
    }
}

@Composable
private fun PetsListCard(
    pet: ManagedPetItem,
    highlighted: Boolean,
    onClick: () -> Unit,
    onToggleFavorite: () -> Unit
) {
    val scheme = MaterialTheme.colorScheme
    val isMale = pet.gender.equals("Jantan", ignoreCase = true)

    Surface(
        onClick = onClick,
        shape = RoundedCornerShape(20.dp),
        color = scheme.surface,
        border = BorderStroke(1.dp, scheme.outline.copy(alpha = 0.55f)),
        shadowElevation = 2.dp,
        modifier = Modifier.fillMaxWidth()
    ) {
        Box(
            modifier = Modifier.drawBehind {
                // Watermark paw di sisi kanan kartu
                drawIntroPaw(size.width * 0.78f, size.height * 0.60f, 46.dp.toPx(), Mint.copy(alpha = 0.55f))
            }
        ) {
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(10.dp),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(12.dp)
            ) {
                Box(modifier = Modifier.size(68.dp)) {
                    CategoryPetPortrait(
                        category = pet.kind,
                        accent = pet.accent,
                        modifier = Modifier
                            .fillMaxSize()
                            .clip(RoundedCornerShape(16.dp))
                    )
                    if (highlighted) {
                        Box(
                            modifier = Modifier
                                .align(Alignment.BottomEnd)
                                .offset(x = 4.dp, y = 4.dp)
                                .size(22.dp)
                                .clip(CircleShape)
                                .background(Color.White)
                                .padding(2.dp)
                                .clip(CircleShape)
                                .background(SuccessGreen),
                            contentAlignment = Alignment.Center
                        ) {
                            VectorSymbol(UiSymbol.Check, Color.White, size = 11.dp)
                        }
                    }
                }

                Column(
                    modifier = Modifier.weight(1f),
                    verticalArrangement = Arrangement.spacedBy(3.dp)
                ) {
                    Row(
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.spacedBy(4.dp)
                    ) {
                        Text(
                            text = pet.name,
                            fontSize = 15.sp,
                            fontWeight = FontWeight.Bold,
                            color = scheme.onSurface,
                            maxLines = 1,
                            overflow = TextOverflow.Ellipsis,
                            modifier = Modifier.weight(1f, fill = false)
                        )
                        Text(
                            text = if (isMale) "♂" else "♀",
                            fontSize = 13.sp,
                            fontWeight = FontWeight.Bold,
                            color = if (isMale) InfoBlue else AccentPink
                        )
                    }

                    Text(
                        text = "${pet.kind} • ${pet.age}",
                        fontSize = 12.sp,
                        color = scheme.onSurfaceVariant,
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis
                    )

                    PetsStatusChip(isHealthy = pet.isHealthy)
                }

                // Favorit di atas, chevron di bawah (sesuai referensi)
                Column(
                    modifier = Modifier.height(68.dp),
                    horizontalAlignment = Alignment.End,
                    verticalArrangement = Arrangement.SpaceBetween
                ) {
                    Box(
                        modifier = Modifier
                            .size(32.dp)
                            .clip(CircleShape)
                            .clickable(
                                onClickLabel = "Ubah favorit",
                                role = Role.Button,
                                onClick = onToggleFavorite
                            ),
                        contentAlignment = Alignment.Center
                    ) {
                        VectorSymbol(
                            symbol = if (pet.isFavorite) UiSymbol.HeartFilled else UiSymbol.HeartOutline,
                            tint = if (pet.isFavorite) SuccessGreen else scheme.onSurfaceVariant,
                            size = 16.dp
                        )
                    }

                    Box(
                        modifier = Modifier
                            .size(30.dp)
                            .clip(CircleShape)
                            .background(Mint),
                        contentAlignment = Alignment.Center
                    ) {
                        VectorSymbol(UiSymbol.ChevronRight, ForestGreen, size = 14.dp)
                    }
                }
            }
        }
    }
}

@Composable
private fun PetsConsultBanner(onClick: () -> Unit) {
    Box(
        modifier = Modifier
            .fillMaxWidth()
            .height(68.dp)
            .clip(RoundedCornerShape(20.dp))
            .background(
                Brush.horizontalGradient(
                    colors = listOf(Mint, AquaTop.copy(alpha = 0.40f))
                )
            )
            .border(1.dp, BrandGreen.copy(alpha = 0.25f), RoundedCornerShape(20.dp))
            .clickable(role = Role.Button, onClick = onClick)
    ) {
        Row(
            modifier = Modifier
                .fillMaxSize()
                .padding(start = 12.dp, end = 10.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(10.dp)
        ) {
            Box(
                modifier = Modifier
                    .size(40.dp)
                    .clip(CircleShape)
                    .background(BrandGreen),
                contentAlignment = Alignment.Center
            ) {
                Canvas(modifier = Modifier.size(20.dp)) {
                    drawIntroPaw(size.width / 2f, size.height / 2f, size.minDimension, Color.White)
                }
            }

            Text(
                text = "Jadwalkan Konsultasi\ndengan Dokter Hewan",
                fontSize = 13.sp,
                lineHeight = 17.sp,
                fontWeight = FontWeight.Bold,
                color = InkGreen,
                modifier = Modifier.weight(1f)
            )

            MiniVetDoctorIllustration(
                modifier = Modifier
                    .align(Alignment.Bottom)
                    .size(width = 64.dp, height = 58.dp)
            )

            Box(
                modifier = Modifier
                    .size(34.dp)
                    .clip(CircleShape)
                    .background(Color.White.copy(alpha = 0.92f)),
                contentAlignment = Alignment.Center
            ) {
                VectorSymbol(UiSymbol.ArrowRight, InkGreen, size = 14.dp)
            }
        }
    }
}

@Composable
private fun PetsEmptyStateCard(
    onAddPet: () -> Unit,
    modifier: Modifier = Modifier
) {
    val scheme = MaterialTheme.colorScheme
    Column(
        modifier = modifier
            .fillMaxWidth()
            .padding(vertical = 8.dp),
        horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.spacedBy(8.dp)
    ) {
        SleepingEmptyPetsIllustration(modifier = Modifier.size(width = 200.dp, height = 140.dp))

        Text(
            text = "Belum ada hewan peliharaan",
            style = MaterialTheme.typography.titleMedium,
            fontWeight = FontWeight.Bold,
            color = scheme.onBackground,
            textAlign = TextAlign.Center
        )

        Text(
            text = "Yuk, tambahkan hewan peliharaan\npertama kamu di sini!",
            style = MaterialTheme.typography.bodySmall,
            color = scheme.onSurfaceVariant,
            textAlign = TextAlign.Center
        )

        Button(
            onClick = onAddPet,
            shape = CircleShape,
            colors = ButtonDefaults.buttonColors(
                containerColor = BrandGreen,
                contentColor = Color.White
            ),
            contentPadding = PaddingValues(horizontal = 24.dp, vertical = 10.dp),
            modifier = Modifier.height(46.dp)
        ) {
            Row(
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(6.dp)
            ) {
                VectorSymbol(UiSymbol.Plus, Color.White, size = 12.dp)
                Text(
                    text = "Tambah Hewan",
                    style = MaterialTheme.typography.labelLarge,
                    fontWeight = FontWeight.Bold
                )
            }
        }
    }
}

@Composable
private fun PetsSearchPill(
    query: String,
    onQueryChange: (String) -> Unit,
    modifier: Modifier = Modifier
) {
    val scheme = MaterialTheme.colorScheme
    var focused by remember { mutableStateOf(false) }
    val clearTint = scheme.onSurfaceVariant

    Surface(
        shape = CircleShape,
        color = scheme.surface,
        border = BorderStroke(
            width = if (focused) 1.5.dp else 1.dp,
            color = if (focused) BrandGreen else scheme.outline
        ),
        shadowElevation = 1.dp,
        modifier = modifier.height(44.dp)
    ) {
        Row(
            modifier = Modifier
                .fillMaxSize()
                .padding(horizontal = 14.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(10.dp)
        ) {
            VectorSymbol(UiSymbol.Search, scheme.onSurfaceVariant, size = 16.dp)

            Box(modifier = Modifier.weight(1f), contentAlignment = Alignment.CenterStart) {
                if (query.isEmpty()) {
                    Text(
                        text = "Cari hewan peliharaan...",
                        fontSize = 13.sp,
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
                        fontSize = 13.sp,
                        color = scheme.onSurface
                    ),
                    cursorBrush = SolidColor(BrandGreen),
                    modifier = Modifier
                        .fillMaxWidth()
                        .onFocusChanged { focused = it.isFocused }
                )
            }

            if (query.isNotEmpty()) {
                Box(
                    modifier = Modifier
                        .size(22.dp)
                        .clip(CircleShape)
                        .background(scheme.outline.copy(alpha = 0.45f))
                        .clickable(onClickLabel = "Hapus pencarian", role = Role.Button) {
                            onQueryChange("")
                        },
                    contentAlignment = Alignment.Center
                ) {
                    Canvas(modifier = Modifier.size(8.dp)) {
                        val w = 1.6.dp.toPx()
                        drawLine(clearTint, Offset(0f, 0f), Offset(size.width, size.height), strokeWidth = w, cap = StrokeCap.Round)
                        drawLine(clearTint, Offset(size.width, 0f), Offset(0f, size.height), strokeWidth = w, cap = StrokeCap.Round)
                    }
                }
            }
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
        PetsTopBar(title = "Pilih Kategori", onBack = onBack)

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
        PetsTopBar(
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
        InlineFormField(
            label = "Nama Hewan",
            icon = AnimaIcon.Pets,
            value = name,
            onValueChange = { name = it },
            placeholder = "Contoh: Milo"
        )

        // 2. Jenis Hewan (dropdown)
        Box {
            PetsPickerField(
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
        InlineFormField(
            label = "Ras",
            icon = AnimaIcon.IdCard,
            value = breed,
            onValueChange = { breed = it },
            placeholder = "Contoh: Persia"
        )

        // 4. Tanggal Lahir (DatePickerDialog)
        PetsPickerField(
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
            PetsFieldLabel("Jenis Kelamin")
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

@Composable
private fun PetsFieldLabel(text: String) {
    Text(
        text = text,
        fontSize = 12.sp,
        fontWeight = FontWeight.SemiBold,
        color = MaterialTheme.colorScheme.onBackground
    )
}

/** Field berbentuk pill yang bisa diketuk (dropdown / date picker). */
@Composable
private fun PetsPickerField(
    label: String,
    icon: AnimaIcon,
    text: String,
    isPlaceholder: Boolean,
    onClick: () -> Unit,
    trailing: @Composable () -> Unit
) {
    val scheme = MaterialTheme.colorScheme
    Column(verticalArrangement = Arrangement.spacedBy(6.dp)) {
        PetsFieldLabel(label)
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .height(48.dp)
                .clip(CircleShape)
                .background(scheme.surface)
                .border(1.dp, scheme.outline, CircleShape)
                .clickable(role = Role.Button, onClick = onClick)
                .padding(horizontal = 16.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(10.dp)
        ) {
            AnimaIconGlyph(icon = icon, tint = ForestGreen, iconSize = 18.dp)
            Text(
                text = text,
                fontSize = 13.sp,
                fontWeight = if (isPlaceholder) FontWeight.Normal else FontWeight.Medium,
                color = if (isPlaceholder) scheme.onSurfaceVariant.copy(alpha = 0.7f) else scheme.onSurface,
                modifier = Modifier.weight(1f)
            )
            trailing()
        }
    }
}

@Composable
private fun InlineFormField(
    label: String,
    icon: AnimaIcon,
    value: String,
    onValueChange: (String) -> Unit,
    placeholder: String
) {
    val scheme = MaterialTheme.colorScheme
    var focused by remember { mutableStateOf(false) }
    Column(verticalArrangement = Arrangement.spacedBy(6.dp)) {
        PetsFieldLabel(label)
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .height(48.dp)
                .clip(CircleShape)
                .background(scheme.surface)
                .border(
                    width = if (focused) 1.5.dp else 1.dp,
                    color = if (focused) BrandGreen else scheme.outline,
                    shape = CircleShape
                )
                .padding(horizontal = 16.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(10.dp)
        ) {
            AnimaIconGlyph(icon = icon, tint = ForestGreen, iconSize = 18.dp)
            Box(modifier = Modifier.weight(1f), contentAlignment = Alignment.CenterStart) {
                if (value.isEmpty()) {
                    Text(
                        text = placeholder,
                        fontSize = 13.sp,
                        color = scheme.onSurfaceVariant.copy(alpha = 0.7f)
                    )
                }
                BasicTextField(
                    value = value,
                    onValueChange = onValueChange,
                    singleLine = true,
                    textStyle = MaterialTheme.typography.bodySmall.copy(
                        fontSize = 13.sp,
                        color = scheme.onSurface
                    ),
                    cursorBrush = SolidColor(BrandGreen),
                    modifier = Modifier
                        .fillMaxWidth()
                        .onFocusChanged { focused = it.isFocused }
                )
            }
        }
    }
}

// ─────────────────────────────────────────────────────────────────────────────
// Detail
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
    var activeSubTab by rememberSaveable { mutableStateOf(PetDetailSubTab.Profil) }
    val isMale = pet.gender.equals("Jantan", ignoreCase = true)

    Column(
        modifier = Modifier
            .fillMaxSize()
            .petsScreenBackground()
            .verticalScroll(rememberScrollState())
            .padding(bottom = 20.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        // 1. Hero potret dengan sudut bawah membulat + scrim atas untuk kontras
        Box(
            modifier = Modifier
                .fillMaxWidth()
                .height(208.dp)
                .clip(RoundedCornerShape(bottomStart = 28.dp, bottomEnd = 28.dp))
        ) {
            CategoryPetPortrait(
                category = pet.kind,
                accent = pet.accent,
                modifier = Modifier.fillMaxSize()
            )

            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .height(84.dp)
                    .background(
                        Brush.verticalGradient(
                            colors = listOf(Color.Black.copy(alpha = 0.42f), Color.Transparent)
                        )
                    )
            )

            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .statusBarsPadding()
                    .padding(horizontal = 16.dp, vertical = 6.dp),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Box(
                    modifier = Modifier
                        .size(40.dp)
                        .clip(CircleShape)
                        .background(Color.Black.copy(alpha = 0.32f))
                        .clickable(onClickLabel = "Kembali", role = Role.Button, onClick = onBack),
                    contentAlignment = Alignment.Center
                ) {
                    VectorSymbol(UiSymbol.ChevronLeft, Color.White, size = 18.dp)
                }

                Text(
                    text = "Profil Hewan",
                    style = MaterialTheme.typography.titleMedium,
                    fontWeight = FontWeight.Bold,
                    color = Color.White
                )

                Box(
                    modifier = Modifier
                        .size(40.dp)
                        .clip(CircleShape)
                        .background(BrandGreen)
                        .clickable(
                            onClickLabel = "Ubah status kesehatan",
                            role = Role.Button,
                            onClick = onToggleHealthStatus
                        ),
                    contentAlignment = Alignment.Center
                ) {
                    VectorSymbol(UiSymbol.Edit, Color.White, size = 16.dp)
                }
            }

            Box(
                modifier = Modifier
                    .align(Alignment.BottomEnd)
                    .padding(14.dp)
                    .size(38.dp)
                    .clip(CircleShape)
                    .background(Color.White.copy(alpha = 0.94f))
                    .clickable(onClickLabel = "Ubah favorit", role = Role.Button, onClick = onToggleFavorite),
                contentAlignment = Alignment.Center
            ) {
                VectorSymbol(
                    symbol = if (pet.isFavorite) UiSymbol.HeartFilled else UiSymbol.HeartOutline,
                    tint = if (pet.isFavorite) AccentPink else InkGreen,
                    size = 16.dp
                )
            }
        }

        // 2. Identitas ringkas + chip status
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .padding(horizontal = 16.dp),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Column(
                modifier = Modifier.weight(1f),
                verticalArrangement = Arrangement.spacedBy(2.dp)
            ) {
                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(6.dp)
                ) {
                    Text(
                        text = pet.name,
                        style = MaterialTheme.typography.headlineSmall,
                        fontSize = 22.sp,
                        fontWeight = FontWeight.Bold,
                        color = scheme.onBackground,
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis,
                        modifier = Modifier.weight(1f, fill = false)
                    )
                    Text(
                        text = if (isMale) "♂" else "♀",
                        fontSize = 18.sp,
                        fontWeight = FontWeight.Bold,
                        color = if (isMale) InfoBlue else AccentPink
                    )
                }
                Text(
                    text = "${pet.kind} • ${pet.age} • ${pet.weight}",
                    fontSize = 12.sp,
                    color = scheme.onSurfaceVariant
                )
            }

            Spacer(Modifier.width(8.dp))

            PetsStatusChip(
                isHealthy = pet.isHealthy,
                modifier = Modifier
                    .clip(CircleShape)
                    .clickable(
                        onClickLabel = "Ubah status kesehatan",
                        role = Role.Button,
                        onClick = onToggleHealthStatus
                    )
            )
        }

        // 3. Sub-tab
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .padding(horizontal = 16.dp),
            horizontalArrangement = Arrangement.spacedBy(6.dp)
        ) {
            PetDetailSubTab.entries.forEach { tab ->
                val selected = tab == activeSubTab
                Box(
                    modifier = Modifier
                        .weight(1f)
                        .height(36.dp)
                        .clip(CircleShape)
                        .background(if (selected) BrandGreen else scheme.surface)
                        .border(
                            1.dp,
                            if (selected) BrandGreen else scheme.outline,
                            CircleShape
                        )
                        .clickable(role = Role.Tab) { activeSubTab = tab },
                    contentAlignment = Alignment.Center
                ) {
                    Text(
                        text = tab.label,
                        fontSize = 12.sp,
                        fontWeight = if (selected) FontWeight.Bold else FontWeight.Medium,
                        color = if (selected) Color.White else scheme.onSurface
                    )
                }
            }
        }

        // 4. Konten sub-tab aktif
        when (activeSubTab) {
            PetDetailSubTab.Profil -> {
                Surface(
                    shape = RoundedCornerShape(20.dp),
                    color = Mint.copy(alpha = 0.55f),
                    border = BorderStroke(1.dp, BrandGreen.copy(alpha = 0.22f)),
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(horizontal = 16.dp)
                ) {
                    Column(
                        modifier = Modifier.padding(16.dp),
                        verticalArrangement = Arrangement.spacedBy(10.dp)
                    ) {
                        PetKeyValueLine("Ras", pet.breed)
                        HorizontalDivider(color = BrandGreen.copy(alpha = 0.14f))
                        PetKeyValueLine("Warna", pet.colorCoat)
                        HorizontalDivider(color = BrandGreen.copy(alpha = 0.14f))
                        PetKeyValueLine("Tanggal Lahir", pet.birthDate)
                        HorizontalDivider(color = BrandGreen.copy(alpha = 0.14f))
                        PetKeyValueLine("Jenis Kelamin", pet.gender)
                        HorizontalDivider(color = BrandGreen.copy(alpha = 0.14f))
                        PetKeyValueLine("Microchip", pet.microchip)
                    }
                }

                Surface(
                    shape = RoundedCornerShape(20.dp),
                    color = scheme.surface,
                    border = BorderStroke(1.dp, scheme.outline.copy(alpha = 0.55f)),
                    shadowElevation = 1.dp,
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(horizontal = 16.dp)
                ) {
                    Column(
                        modifier = Modifier.padding(16.dp),
                        verticalArrangement = Arrangement.spacedBy(6.dp)
                    ) {
                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.SpaceBetween,
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            Text(
                                text = "Tentang ${pet.name}",
                                fontSize = 14.sp,
                                fontWeight = FontWeight.Bold,
                                color = scheme.onSurface
                            )
                            VectorSymbol(UiSymbol.HeartOutline, AccentPink, size = 14.dp)
                        }
                        Text(
                            text = pet.about,
                            fontSize = 12.sp,
                            lineHeight = 18.sp,
                            color = scheme.onSurfaceVariant
                        )
                    }
                }
            }

            PetDetailSubTab.Kesehatan -> {
                Surface(
                    shape = RoundedCornerShape(20.dp),
                    color = scheme.surface,
                    border = BorderStroke(1.dp, scheme.outline.copy(alpha = 0.55f)),
                    shadowElevation = 1.dp,
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(horizontal = 16.dp)
                ) {
                    Column(
                        modifier = Modifier.padding(16.dp),
                        verticalArrangement = Arrangement.spacedBy(10.dp)
                    ) {
                        PetKeyValueLine("Vaksin Rabies", "Aktif s/d Nov 2027")
                        PetKeyValueLine("Obat Cacing", "Selesai • 10 Okt 2026")
                        PetKeyValueLine("Berat Terakhir", pet.weight)
                        Button(
                            onClick = onOpenVetCare,
                            shape = CircleShape,
                            colors = ButtonDefaults.buttonColors(
                                containerColor = BrandGreen,
                                contentColor = Color.White
                            ),
                            modifier = Modifier
                                .fillMaxWidth()
                                .height(46.dp)
                        ) {
                            Row(
                                verticalAlignment = Alignment.CenterVertically,
                                horizontalArrangement = Arrangement.spacedBy(6.dp)
                            ) {
                                Text(
                                    text = "Jadwalkan Pemeriksaan Vet Care",
                                    fontSize = 12.5.sp,
                                    fontWeight = FontWeight.Bold
                                )
                                VectorSymbol(UiSymbol.ArrowRight, Color.White, size = 13.dp)
                            }
                        }
                    }
                }
            }

            PetDetailSubTab.Riwayat -> {
                Surface(
                    shape = RoundedCornerShape(20.dp),
                    color = scheme.surface,
                    border = BorderStroke(1.dp, scheme.outline.copy(alpha = 0.55f)),
                    shadowElevation = 1.dp,
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(horizontal = 16.dp)
                ) {
                    Column(
                        modifier = Modifier.padding(16.dp),
                        verticalArrangement = Arrangement.spacedBy(10.dp)
                    ) {
                        if (medicalRecords.isEmpty()) {
                            PetKeyValueLine("Belum ada", "Belum ada riwayat pemeriksaan medis", maxLines = 2)
                        } else {
                            medicalRecords.forEachIndexed { idx, rec ->
                                if (idx > 0) {
                                    HorizontalDivider(color = scheme.outline.copy(alpha = 0.5f))
                                }
                                val clinicOrVet = listOfNotNull(rec.clinicName, rec.vetName)
                                    .filter { it.isNotBlank() }
                                    .joinToString(" · ")
                                val summary = if (clinicOrVet.isNotBlank()) {
                                    "${rec.title} · $clinicOrVet"
                                } else {
                                    rec.title
                                }
                                PetKeyValueLine(rec.recordDate, summary, maxLines = 3)
                            }
                        }
                    }
                }
            }

            PetDetailSubTab.Foto -> {
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(horizontal = 16.dp),
                    horizontalArrangement = Arrangement.spacedBy(10.dp)
                ) {
                    listOf(pet.accent, AccentYellow, AquaTop).forEach { tone ->
                        CategoryPetPortrait(
                            category = pet.kind,
                            accent = tone,
                            modifier = Modifier
                                .weight(1f)
                                .height(104.dp)
                                .clip(RoundedCornerShape(16.dp))
                        )
                    }
                }
            }
        }
    }
}

@Composable
private fun PetKeyValueLine(label: String, value: String, maxLines: Int = 1) {
    val scheme = MaterialTheme.colorScheme
    Row(
        modifier = Modifier.fillMaxWidth(),
        verticalAlignment = Alignment.Top
    ) {
        Text(
            text = label,
            fontSize = 12.sp,
            color = scheme.onSurfaceVariant,
            modifier = Modifier.width(104.dp)
        )
        Text(
            text = ":  $value",
            fontSize = 12.sp,
            fontWeight = FontWeight.SemiBold,
            color = scheme.onSurface,
            maxLines = maxLines,
            overflow = TextOverflow.Ellipsis,
            modifier = Modifier.weight(1f)
        )
    }
}
