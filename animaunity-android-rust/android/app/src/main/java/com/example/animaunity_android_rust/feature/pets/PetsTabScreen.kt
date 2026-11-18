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
    val isDark = scheme.background.red < 0.25f
    val ink = if (isDark) scheme.onBackground else Color(0xFF2B231D)
    val cardBg = if (isDark) scheme.surface else Color(0xFFFFF7E8)
    val chipCream = if (isDark) scheme.surfaceVariant else Color(0xFFFFEBD0)
    val borderColor = if (isDark) scheme.outline.copy(alpha = 0.4f) else Color(0xFFE6D5BE)
    val orange = Color(0xFFE85D3F)
    val marigold = Color(0xFFF59E2D)

    var selectedFilter by rememberSaveable { mutableStateOf("Semua") }
    val filters = listOf("Semua", "Kucing", "Anjing", "Lainnya")

    val filteredPets = remember(pets, selectedFilter) {
        when (selectedFilter) {
            "Kucing" -> pets.filter { it.kind.contains("kucing", ignoreCase = true) }
            "Anjing" -> pets.filter { it.kind.contains("anjing", ignoreCase = true) }
            "Lainnya" -> pets.filter {
                !it.kind.contains("kucing", ignoreCase = true) &&
                    !it.kind.contains("anjing", ignoreCase = true)
            }
            else -> pets
        }
    }

    RetroGroovyCompactBackground(
        style = GroovyBackdropStyle.ContentSubtle,
        modifier = Modifier.fillMaxSize()
    ) {
        Column(
            modifier = Modifier
                .fillMaxSize()
                .statusBarsPadding()
                .verticalScroll(rememberScrollState())
                .padding(bottom = 28.dp),
            verticalArrangement = Arrangement.spacedBy(14.dp)
        ) {
            // 1. GlobalHeader Resmi (AnimaBrandMark + Notifikasi standar)
            GlobalHeader(
                userName = userName,
                userAvatarUrl = userAvatarUrl,
                onNotifications = onOpenSettings,
                showNotificationDot = true,
                modifier = Modifier.padding(horizontal = 16.dp, vertical = 8.dp)
            )

            // 2. Hero Title "My Pets" + Sinar Matahari Retro
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(horizontal = 16.dp),
                horizontalAlignment = Alignment.CenterHorizontally
            ) {
                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    Canvas(modifier = Modifier.size(24.dp)) {
                        val w = size.width
                        val h = size.height
                        drawLine(marigold, Offset(w * 0.85f, h * 0.25f), Offset(w * 0.15f, h * 0.15f), 2.5.dp.toPx(), StrokeCap.Round)
                        drawLine(marigold, Offset(w * 0.85f, h * 0.50f), Offset(w * 0.12f, h * 0.50f), 2.5.dp.toPx(), StrokeCap.Round)
                        drawLine(marigold, Offset(w * 0.85f, h * 0.75f), Offset(w * 0.15f, h * 0.85f), 2.5.dp.toPx(), StrokeCap.Round)
                    }
                    Text(
                        text = "My Pets",
                        fontSize = 31.sp,
                        fontWeight = FontWeight.Black,
                        color = ink,
                        letterSpacing = (-0.5).sp
                    )
                    Canvas(modifier = Modifier.size(24.dp)) {
                        val w = size.width
                        val h = size.height
                        drawLine(marigold, Offset(w * 0.15f, h * 0.25f), Offset(w * 0.85f, h * 0.15f), 2.5.dp.toPx(), StrokeCap.Round)
                        drawLine(marigold, Offset(w * 0.15f, h * 0.50f), Offset(w * 0.88f, h * 0.50f), 2.5.dp.toPx(), StrokeCap.Round)
                        drawLine(marigold, Offset(w * 0.15f, h * 0.75f), Offset(w * 0.85f, h * 0.85f), 2.5.dp.toPx(), StrokeCap.Round)
                    }
                }

                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(5.dp),
                    modifier = Modifier.padding(top = 2.dp)
                ) {
                    Text(
                        text = "Rawat dengan cinta, selamanya",
                        fontSize = 13.5.sp,
                        fontWeight = FontWeight.Bold,
                        color = ink.copy(alpha = 0.85f)
                    )
                    Canvas(modifier = Modifier.size(14.dp)) {
                        drawIntroHeart(size.width * 0.5f, size.height * 0.5f, 12.dp.toPx(), orange)
                    }
                }
            }

            // 3. Filter Pills: Semua | Kucing | Anjing | Lainnya
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(horizontal = 16.dp),
                horizontalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                filters.forEach { category ->
                    val isSelected = selectedFilter == category
                    Surface(
                        onClick = { selectedFilter = category },
                        shape = CircleShape,
                        color = if (isSelected) orange else cardBg,
                        border = BorderStroke(1.2.dp, if (isSelected) Color(0xFF2B231D) else borderColor),
                        modifier = Modifier.weight(1f)
                    ) {
                        Row(
                            modifier = Modifier
                                .fillMaxWidth()
                                .padding(horizontal = 6.dp, vertical = 9.dp),
                            horizontalArrangement = Arrangement.Center,
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            when (category) {
                                "Semua" -> AnimaIconGlyph(
                                    icon = AnimaIcon.Pets,
                                    tint = if (isSelected) Color.White else ink,
                                    filled = isSelected,
                                    iconSize = 14.dp
                                )
                                "Kucing" -> Canvas(modifier = Modifier.size(14.dp)) {
                                    drawIntroPaw(size.width * 0.5f, size.height * 0.5f, 12.dp.toPx(), if (isSelected) Color.White else marigold)
                                }
                                "Anjing" -> Canvas(modifier = Modifier.size(14.dp)) {
                                    drawIntroHeart(size.width * 0.5f, size.height * 0.5f, 12.dp.toPx(), if (isSelected) Color.White else orange)
                                }
                                else -> Canvas(modifier = Modifier.size(14.dp)) {
                                    drawIntroSparkle(size.width * 0.5f, size.height * 0.5f, 12.dp.toPx(), if (isSelected) Color.White else marigold)
                                }
                            }
                            Spacer(Modifier.width(4.dp))
                            Text(
                                text = category,
                                fontSize = 11.5.sp,
                                fontWeight = FontWeight.ExtraBold,
                                color = if (isSelected) Color.White else ink,
                                maxLines = 1,
                                overflow = TextOverflow.Ellipsis
                            )
                        }
                    }
                }
            }

            // 4. Baris Tambah Hewan (Dashed Retro Card + Stiker Kucing Tidur)
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(horizontal = 16.dp),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(10.dp)
            ) {
                Box(
                    modifier = Modifier
                        .weight(1f)
                        .clip(RoundedCornerShape(18.dp))
                        .background(cardBg)
                        .drawBehind {
                            drawRoundRect(
                                color = Color(0xFF8D7761),
                                style = Stroke(
                                    width = 1.4.dp.toPx(),
                                    pathEffect = PathEffect.dashPathEffect(floatArrayOf(12f, 8f), 0f)
                                ),
                                cornerRadius = CornerRadius(18.dp.toPx())
                            )
                        }
                        .clickable(role = Role.Button, onClick = onStartAddPet)
                        .padding(horizontal = 12.dp, vertical = 12.dp)
                ) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.spacedBy(10.dp)
                    ) {
                        Box(
                            modifier = Modifier
                                .size(38.dp)
                                .clip(CircleShape)
                                .background(chipCream)
                                .border(1.2.dp, borderColor, CircleShape),
                            contentAlignment = Alignment.Center
                        ) {
                            Box(
                                modifier = Modifier
                                    .size(24.dp)
                                    .clip(CircleShape)
                                    .background(orange),
                                contentAlignment = Alignment.Center
                            ) {
                                VectorSymbol(
                                    symbol = UiSymbol.Plus,
                                    tint = Color.White,
                                    size = 14.dp
                                )
                            }
                        }

                        Column(modifier = Modifier.weight(1f)) {
                            Text(
                                text = "Tambah Hewan",
                                fontSize = 14.sp,
                                fontWeight = FontWeight.ExtraBold,
                                color = ink
                            )
                            Text(
                                text = "Mulai perjalanan merawat bersama Anima",
                                fontSize = 11.sp,
                                lineHeight = 14.sp,
                                color = ink.copy(alpha = 0.72f),
                                maxLines = 2
                            )
                        }

                        AnimaIconGlyph(
                            icon = AnimaIcon.Chevron,
                            tint = ink.copy(alpha = 0.65f),
                            iconSize = 16.dp
                        )
                    }
                }

                // Stiker kucing oranye tidur di sebelah kanan kartu Tambah Hewan
                Box(
                    modifier = Modifier
                        .size(width = 86.dp, height = 72.dp)
                        .clip(RoundedCornerShape(18.dp))
                        .background(chipCream)
                        .border(1.2.dp, borderColor, RoundedCornerShape(18.dp)),
                    contentAlignment = Alignment.Center
                ) {
                    CutePetPortrait(
                        kind = "Kucing",
                        accent = marigold,
                        modifier = Modifier.fillMaxSize()
                    )
                }
            }

            // 5. Grid 2 Kolom: Kartu Hewan Terdaftar (status di tiap hewan) + Kartu Promo "Adopsi, Jangan Beli!"
            val gridEntries: List<ManagedPetItem?> = filteredPets + listOf<ManagedPetItem?>(null)
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(horizontal = 16.dp),
                verticalArrangement = Arrangement.spacedBy(12.dp)
            ) {
                gridEntries.chunked(2).forEach { rowItems ->
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.spacedBy(12.dp)
                    ) {
                        rowItems.forEach { petItem ->
                            if (petItem != null) {
                                RetroPetGridCard(
                                    pet = petItem,
                                    ink = ink,
                                    cardBg = cardBg,
                                    chipCream = chipCream,
                                    borderColor = borderColor,
                                    onSelect = { onSelectPet(petItem) },
                                    onToggleFavorite = { onToggleFavorite(petItem.id) },
                                    modifier = Modifier.weight(1f)
                                )
                            } else {
                                RetroAdoptPromoGridCard(
                                    ink = ink,
                                    borderColor = borderColor,
                                    onClick = onOpenVetCare,
                                    modifier = Modifier.weight(1f)
                                )
                            }
                        }
                        if (rowItems.size == 1) {
                            Spacer(Modifier.weight(1f))
                        }
                    }
                }
            }
        }
    }
}

@Composable
private fun RetroPetGridCard(
    pet: ManagedPetItem,
    ink: Color,
    cardBg: Color,
    chipCream: Color,
    borderColor: Color,
    onSelect: () -> Unit,
    onToggleFavorite: () -> Unit,
    modifier: Modifier = Modifier
) {
    Surface(
        onClick = onSelect,
        shape = RoundedCornerShape(20.dp),
        color = cardBg,
        border = BorderStroke(1.2.dp, borderColor),
        shadowElevation = 2.dp,
        modifier = modifier
    ) {
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .padding(10.dp),
            verticalArrangement = Arrangement.spacedBy(8.dp)
        ) {
            // Foto / Potret Hewan + Tombol Hati Favorit Bulat Putih
            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .height(118.dp)
                    .clip(RoundedCornerShape(14.dp))
                    .border(1.dp, borderColor, RoundedCornerShape(14.dp))
            ) {
                CutePetPortrait(
                    kind = pet.kind,
                    accent = pet.accent,
                    modifier = Modifier.fillMaxSize()
                )

                Surface(
                    onClick = onToggleFavorite,
                    shape = CircleShape,
                    color = Color.White,
                    border = BorderStroke(1.dp, Color(0xFF2B231D).copy(alpha = 0.25f)),
                    shadowElevation = 2.dp,
                    modifier = Modifier
                        .align(Alignment.TopEnd)
                        .padding(6.dp)
                        .size(28.dp)
                ) {
                    Box(contentAlignment = Alignment.Center) {
                        VectorSymbol(
                            symbol = if (pet.isFavorite) UiSymbol.HeartFilled else UiSymbol.HeartOutline,
                            tint = if (pet.isFavorite) Color(0xFFE85D3F) else Color(0xFF2B231D),
                            size = 14.dp
                        )
                    }
                }
            }

            // Nama Hewan + Chip Status di dalam masing-masing kartu hewan terdaftar
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Text(
                    text = pet.name,
                    fontSize = 15.5.sp,
                    fontWeight = FontWeight.ExtraBold,
                    color = ink,
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis,
                    modifier = Modifier.weight(1f)
                )
                Spacer(Modifier.width(4.dp))
                PetsStatusChip(isHealthy = pet.isHealthy)
            }

            // Usia • Jenis
            Row(
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(5.dp)
            ) {
                AnimaIconGlyph(
                    icon = AnimaIcon.Pets,
                    tint = ink.copy(alpha = 0.72f),
                    iconSize = 13.dp
                )
                Text(
                    text = "${pet.age} • ${pet.kind}",
                    fontSize = 11.5.sp,
                    color = ink.copy(alpha = 0.75f),
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis
                )
            }

            // Tombol Pill "Lihat Detail →"
            Surface(
                onClick = onSelect,
                shape = CircleShape,
                color = chipCream,
                border = BorderStroke(1.dp, borderColor),
                modifier = Modifier.fillMaxWidth()
            ) {
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(vertical = 8.dp),
                    horizontalArrangement = Arrangement.Center,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Text(
                        text = "Lihat Detail",
                        fontSize = 12.sp,
                        fontWeight = FontWeight.ExtraBold,
                        color = ink
                    )
                    Spacer(Modifier.width(4.dp))
                    VectorSymbol(
                        symbol = UiSymbol.ArrowRight,
                        tint = ink,
                        size = 12.dp
                    )
                }
            }
        }
    }
}

@Composable
private fun RetroAdoptPromoGridCard(
    ink: Color,
    borderColor: Color,
    onClick: () -> Unit,
    modifier: Modifier = Modifier
) {
    Surface(
        onClick = onClick,
        shape = RoundedCornerShape(20.dp),
        color = Color(0xFFE7DFEC),
        border = BorderStroke(1.2.dp, borderColor),
        shadowElevation = 2.dp,
        modifier = modifier
    ) {
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .padding(12.dp),
            horizontalAlignment = Alignment.CenterHorizontally,
            verticalArrangement = Arrangement.spacedBy(6.dp)
        ) {
            Box(
                modifier = Modifier
                    .size(34.dp)
                    .clip(CircleShape)
                    .background(Color(0xFFFFF7E8))
                    .border(1.2.dp, Color(0xFF2B231D), CircleShape),
                contentAlignment = Alignment.Center
            ) {
                Canvas(modifier = Modifier.size(18.dp)) {
                    drawIntroHeart(size.width * 0.5f, size.height * 0.5f, 16.dp.toPx(), Color(0xFFE85D3F))
                }
            }

            Text(
                text = "Adopsi, Jangan Beli!",
                fontSize = 14.sp,
                fontWeight = FontWeight.Black,
                color = ink,
                textAlign = TextAlign.Center
            )

            Text(
                text = "Berikan rumah untuk hewan yang membutuhkan.",
                fontSize = 11.sp,
                lineHeight = 14.sp,
                color = ink.copy(alpha = 0.78f),
                textAlign = TextAlign.Center
            )

            Spacer(Modifier.height(2.dp))

            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(6.dp)
            ) {
                Box(
                    modifier = Modifier
                        .weight(1f)
                        .height(74.dp)
                        .clip(RoundedCornerShape(14.dp))
                        .border(1.dp, borderColor, RoundedCornerShape(14.dp))
                ) {
                    CutePetPortrait(
                        kind = "Anjing",
                        accent = Color(0xFFF59E2D),
                        modifier = Modifier.fillMaxSize()
                    )
                }
                Box(
                    modifier = Modifier
                        .weight(1f)
                        .height(74.dp)
                        .clip(RoundedCornerShape(14.dp))
                        .border(1.dp, borderColor, RoundedCornerShape(14.dp))
                ) {
                    CutePetPortrait(
                        kind = "Kucing",
                        accent = Color(0xFF7FB8B0),
                        modifier = Modifier.fillMaxSize()
                    )
                }
            }
        }
    }
}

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
    medicalRecords: List<PetMedicalRecordItem>,
    onBack: () -> Unit,
    onToggleFavorite: () -> Unit,
    onToggleHealthStatus: () -> Unit,
    onOpenVetCare: () -> Unit
) {
    val context = LocalContext.current
    val scheme = MaterialTheme.colorScheme
    val isDark = scheme.background.red < 0.25f
    val ink = if (isDark) scheme.onBackground else Color(0xFF2B231D)
    val cardBg = if (isDark) scheme.surface else Color(0xFFFFF7E8)
    val chipCream = if (isDark) scheme.surfaceVariant else Color(0xFFFFEBD0)
    val borderColor = if (isDark) scheme.outline.copy(alpha = 0.4f) else Color(0xFFE6D5BE)
    val orange = Color(0xFFE85D3F)
    val marigold = Color(0xFFF59E2D)

    var showPassportDialog by rememberSaveable(pet.id) { mutableStateOf(false) }
    var showMedicalDialog by rememberSaveable(pet.id) { mutableStateOf(false) }

    RetroGroovyCompactBackground(
        style = GroovyBackdropStyle.ContentSubtle,
        modifier = Modifier.fillMaxSize()
    ) {
        Column(
            modifier = Modifier
                .fillMaxSize()
                .statusBarsPadding()
        ) {
            // Top Bar Detail Hewan
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(horizontal = 16.dp, vertical = 10.dp),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Surface(
                    onClick = onBack,
                    shape = CircleShape,
                    color = cardBg,
                    border = BorderStroke(1.2.dp, borderColor),
                    modifier = Modifier.size(38.dp)
                ) {
                    Box(contentAlignment = Alignment.Center) {
                        VectorSymbol(
                            symbol = UiSymbol.ChevronLeft,
                            tint = ink,
                            size = 18.dp
                        )
                    }
                }

                Text(
                    text = "Detail Hewan",
                    fontSize = 19.sp,
                    fontWeight = FontWeight.ExtraBold,
                    color = ink
                )

                Surface(
                    onClick = {
                        val sendIntent = Intent(Intent.ACTION_SEND).apply {
                            type = "text/plain"
                            putExtra(
                                Intent.EXTRA_TEXT,
                                "${pet.name} (${pet.kind} • ${pet.age}) — ${pet.about}"
                            )
                        }
                        context.startActivity(Intent.createChooser(sendIntent, "Bagikan Profil ${pet.name}"))
                    },
                    shape = CircleShape,
                    color = cardBg,
                    border = BorderStroke(1.2.dp, borderColor),
                    modifier = Modifier.size(38.dp)
                ) {
                    Box(contentAlignment = Alignment.Center) {
                        VectorSymbol(
                            symbol = UiSymbol.ArrowRight,
                            tint = ink,
                            size = 18.dp
                        )
                    }
                }
            }

            Column(
                modifier = Modifier
                    .weight(1f)
                    .fillMaxWidth()
                    .verticalScroll(rememberScrollState())
                    .padding(bottom = 28.dp),
                verticalArrangement = Arrangement.spacedBy(14.dp)
            ) {
                // Hero Foto Hewan + Kartu Profil Mengambang
                Box(
                    modifier = Modifier
                        .fillMaxWidth()
                        .height(340.dp)
                ) {
                    Box(
                        modifier = Modifier
                            .fillMaxWidth()
                            .height(225.dp)
                    ) {
                        CutePetPortrait(
                            kind = pet.kind,
                            accent = pet.accent,
                            modifier = Modifier.fillMaxSize()
                        )

                        // Sinar retro kuning di kiri atas foto
                        Canvas(
                            modifier = Modifier
                                .align(Alignment.TopStart)
                                .padding(16.dp)
                                .size(34.dp)
                        ) {
                            val w = size.width
                            val h = size.height
                            drawLine(marigold, Offset(w * 0.8f, h * 0.25f), Offset(w * 0.15f, h * 0.15f), 3.dp.toPx(), StrokeCap.Round)
                            drawLine(marigold, Offset(w * 0.75f, h * 0.55f), Offset(w * 0.10f, h * 0.65f), 3.dp.toPx(), StrokeCap.Round)
                            drawLine(marigold, Offset(w * 0.85f, h * 0.85f), Offset(w * 0.30f, h * 0.98f), 3.dp.toPx(), StrokeCap.Round)
                        }

                        // Badge Slide "1 / 4"
                        Surface(
                            shape = CircleShape,
                            color = Color(0xFF2B231D).copy(alpha = 0.65f),
                            modifier = Modifier
                                .align(Alignment.TopEnd)
                                .padding(14.dp)
                        ) {
                            Text(
                                text = "1 / 4",
                                fontSize = 11.sp,
                                fontWeight = FontWeight.Bold,
                                color = Color.White,
                                modifier = Modifier.padding(horizontal = 10.dp, vertical = 4.dp)
                            )
                        }
                    }

                    // Kartu Info Utama Hewan (Nama + Status + Deskripsi)
                    Surface(
                        shape = RoundedCornerShape(24.dp),
                        color = cardBg,
                        border = BorderStroke(1.2.dp, borderColor),
                        shadowElevation = 3.dp,
                        modifier = Modifier
                            .fillMaxWidth()
                            .align(Alignment.BottomCenter)
                            .padding(horizontal = 16.dp)
                    ) {
                        Column(
                            modifier = Modifier
                                .fillMaxWidth()
                                .padding(16.dp),
                            verticalArrangement = Arrangement.spacedBy(10.dp)
                        ) {
                            Row(
                                verticalAlignment = Alignment.CenterVertically,
                                horizontalArrangement = Arrangement.spacedBy(12.dp)
                            ) {
                                Box(
                                    modifier = Modifier
                                        .size(64.dp)
                                        .clip(CircleShape)
                                        .border(1.5.dp, Color(0xFF2B231D), CircleShape)
                                ) {
                                    CutePetPortrait(
                                        kind = pet.kind,
                                        accent = pet.accent,
                                        modifier = Modifier.fillMaxSize()
                                    )
                                }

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
                                            fontSize = 24.sp,
                                            fontWeight = FontWeight.Black,
                                            color = ink
                                        )
                                        Box(modifier = Modifier.clickable(onClick = onToggleHealthStatus)) {
                                            PetsStatusChip(isHealthy = pet.isHealthy)
                                        }
                                    }

                                    Text(
                                        text = "${pet.kind} • ${pet.age}",
                                        fontSize = 13.5.sp,
                                        fontWeight = FontWeight.SemiBold,
                                        color = ink.copy(alpha = 0.74f)
                                    )
                                }
                            }

                            Text(
                                text = pet.about,
                                fontSize = 13.5.sp,
                                lineHeight = 19.sp,
                                color = ink.copy(alpha = 0.85f)
                            )
                        }
                    }

                    // Tombol Hati Favorit Bulat Putih di Kanan Atas Kartu
                    Surface(
                        onClick = onToggleFavorite,
                        shape = CircleShape,
                        color = Color.White,
                        border = BorderStroke(1.2.dp, Color(0xFF2B231D).copy(alpha = 0.25f)),
                        shadowElevation = 3.dp,
                        modifier = Modifier
                            .align(Alignment.CenterEnd)
                            .padding(end = 26.dp)
                            .size(46.dp)
                    ) {
                        Box(contentAlignment = Alignment.Center) {
                            VectorSymbol(
                                symbol = if (pet.isFavorite) UiSymbol.HeartFilled else UiSymbol.HeartOutline,
                                tint = if (pet.isFavorite) orange else Color(0xFF2B231D),
                                size = 21.dp
                            )
                        }
                    }
                }

                // 4 Kartu Status / Info Retro: Vaksin Lengkap | Sehat | Paspor/Siap | Lokasi
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(horizontal = 16.dp),
                    horizontalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    PetStatRetroBox(
                        label = "Vaksin\nLengkap",
                        chipCream = chipCream,
                        borderColor = borderColor,
                        ink = ink,
                        onClick = { showMedicalDialog = true },
                        modifier = Modifier.weight(1f)
                    ) {
                        AnimaIconGlyph(icon = AnimaIcon.Pets, tint = ink, filled = true, iconSize = 22.dp)
                    }
                    PetStatRetroBox(
                        label = if (pet.isHealthy) "Sehat" else "Perawatan",
                        chipCream = chipCream,
                        borderColor = borderColor,
                        ink = ink,
                        onClick = onToggleHealthStatus,
                        modifier = Modifier.weight(1f)
                    ) {
                        AnimaIconGlyph(icon = AnimaIcon.Medical, tint = orange, filled = true, iconSize = 22.dp)
                    }
                    PetStatRetroBox(
                        label = "Paspor\nDigital",
                        chipCream = chipCream,
                        borderColor = borderColor,
                        ink = ink,
                        onClick = { showPassportDialog = true },
                        modifier = Modifier.weight(1f)
                    ) {
                        AnimaIconGlyph(icon = AnimaIcon.IdCard, tint = Color(0xFF3E7B67), filled = false, iconSize = 22.dp)
                    }
                    PetStatRetroBox(
                        label = pet.shelterName ?: "Jakarta",
                        chipCream = chipCream,
                        borderColor = borderColor,
                        ink = ink,
                        onClick = onOpenVetCare,
                        modifier = Modifier.weight(1f)
                    ) {
                        VectorSymbol(symbol = UiSymbol.Pin, tint = orange, size = 22.dp)
                    }
                }

                // Tentang [Nama] + Stiker Bintang Kuning
                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(horizontal = 16.dp),
                    verticalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    Row(
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.spacedBy(6.dp)
                    ) {
                        Canvas(modifier = Modifier.size(18.dp)) {
                            drawIntroSparkle(size.width * 0.5f, size.height * 0.5f, 16.dp.toPx(), marigold)
                        }
                        Text(
                            text = "Tentang ${pet.name}",
                            fontSize = 18.sp,
                            fontWeight = FontWeight.ExtraBold,
                            color = ink
                        )
                    }

                    Text(
                        text = "${pet.name} (${pet.breed}, ${pet.gender}, berat ${pet.weight}) terdaftar aktif di AnimaUnity dengan kode ${pet.microchip}. Klik kartu di atas untuk melihat rekam medis (${medicalRecords.size} catatan) atau paspor digital.",
                        fontSize = 13.5.sp,
                        lineHeight = 20.sp,
                        color = ink.copy(alpha = 0.82f)
                    )
                }

                // Tombol Aksi Utama (Burnt Orange) & Sekunder (Bagikan)
                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(horizontal = 16.dp),
                    verticalArrangement = Arrangement.spacedBy(10.dp)
                ) {
                    Surface(
                        onClick = onOpenVetCare,
                        shape = CircleShape,
                        color = orange,
                        border = BorderStroke(1.2.dp, Color(0xFF2B231D)),
                        shadowElevation = 2.dp,
                        modifier = Modifier.fillMaxWidth()
                    ) {
                        Row(
                            modifier = Modifier
                                .fillMaxWidth()
                                .padding(vertical = 15.dp),
                            horizontalArrangement = Arrangement.Center,
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            VectorSymbol(
                                symbol = UiSymbol.HeartFilled,
                                tint = Color.White,
                                size = 18.dp
                            )
                            Spacer(Modifier.width(8.dp))
                            Text(
                                text = "Periksa & Konsultasi Vet",
                                fontSize = 15.sp,
                                fontWeight = FontWeight.ExtraBold,
                                color = Color.White
                            )
                        }
                    }

                    Surface(
                        onClick = {
                            val sendIntent = Intent(Intent.ACTION_SEND).apply {
                                type = "text/plain"
                                putExtra(
                                    Intent.EXTRA_TEXT,
                                    "${pet.name} (${pet.kind} • ${pet.age}) — ${pet.about}"
                                )
                            }
                            context.startActivity(Intent.createChooser(sendIntent, "Bagikan ${pet.name}"))
                        },
                        shape = CircleShape,
                        color = cardBg,
                        border = BorderStroke(1.3.dp, Color(0xFF2B231D)),
                        modifier = Modifier.fillMaxWidth()
                    ) {
                        Row(
                            modifier = Modifier
                                .fillMaxWidth()
                                .padding(vertical = 14.dp),
                            horizontalArrangement = Arrangement.Center,
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            VectorSymbol(
                                symbol = UiSymbol.ArrowRight,
                                tint = ink,
                                size = 16.dp
                            )
                            Spacer(Modifier.width(8.dp))
                            Text(
                                text = "Bagikan",
                                fontSize = 15.sp,
                                fontWeight = FontWeight.ExtraBold,
                                color = ink
                            )
                        }
                    }
                }
            }
        }
    }

    if (showPassportDialog) {
        DigitalPassportDialog(
            pet = pet,
            formattedMicrochip = pet.microchip,
            isMale = !pet.gender.equals("Betina", ignoreCase = true),
            onShare = {
                val sendIntent = Intent(Intent.ACTION_SEND).apply {
                    type = "text/plain"
                    putExtra(Intent.EXTRA_TEXT, "Paspor Digital ${pet.name} (${pet.microchip})")
                }
                context.startActivity(Intent.createChooser(sendIntent, "Bagikan Paspor ${pet.name}"))
            },
            onDismiss = { showPassportDialog = false }
        )
    }

    if (showMedicalDialog) {
        MedicalLogDialog(
            pet = pet,
            formattedMicrochip = pet.microchip,
            medicalRecords = medicalRecords,
            onBookVet = {
                showMedicalDialog = false
                onOpenVetCare()
            },
            onDismiss = { showMedicalDialog = false }
        )
    }
}

@Composable
private fun PetStatRetroBox(
    label: String,
    chipCream: Color,
    borderColor: Color,
    ink: Color,
    onClick: () -> Unit,
    modifier: Modifier = Modifier,
    icon: @Composable () -> Unit
) {
    Surface(
        onClick = onClick,
        shape = RoundedCornerShape(16.dp),
        color = chipCream,
        border = BorderStroke(1.2.dp, borderColor),
        modifier = modifier
    ) {
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .padding(horizontal = 4.dp, vertical = 12.dp),
            horizontalAlignment = Alignment.CenterHorizontally,
            verticalArrangement = Arrangement.spacedBy(6.dp)
        ) {
            icon()
            Text(
                text = label,
                fontSize = 11.sp,
                lineHeight = 13.5.sp,
                fontWeight = FontWeight.Bold,
                color = ink,
                textAlign = TextAlign.Center,
                maxLines = 2
            )
        }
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
