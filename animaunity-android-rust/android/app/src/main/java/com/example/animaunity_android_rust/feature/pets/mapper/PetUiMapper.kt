package com.example.animaunity_android_rust.feature.pets.mapper

import androidx.compose.ui.graphics.Color
import com.example.animaunity_android_rust.PetItem
import com.example.animaunity_android_rust.core.designsystem.theme.AccentLavender
import com.example.animaunity_android_rust.core.designsystem.theme.AccentPink
import com.example.animaunity_android_rust.core.designsystem.theme.AccentYellow
import com.example.animaunity_android_rust.core.designsystem.theme.BrandGreen
import com.example.animaunity_android_rust.core.model.PetUi

fun PetItem.toLocalizedSpecies(): String = when (species?.trim()?.lowercase()) {
    "cat", "kucing" -> "Kucing"
    "dog", "anjing" -> "Anjing"
    "rabbit", "kelinci" -> "Kelinci"
    "bird", "burung" -> "Burung"
    null, "" -> "Hewan"
    else -> species.orEmpty()
}

fun PetItem.toFormattedAge(): String {
    val months = ageMonths
    return when {
        months == null -> "Baru"
        months < 1 -> "< 1 bln"
        months < 12 -> "$months bln"
        months % 12 == 0 -> "${months / 12} thn"
        else -> "${months / 12} thn ${months % 12} bln"
    }
}

fun PetItem.toAccentColor(): Color = when (species?.trim()?.lowercase()) {
    "dog", "anjing" -> BrandGreen
    "rabbit", "kelinci" -> AccentLavender
    "bird", "burung" -> AccentYellow
    else -> AccentPink
}

fun PetItem.toPetUi(): PetUi = PetUi(
    id = id,
    name = name,
    kind = toLocalizedSpecies(),
    breed = breed?.takeIf { it.isNotBlank() } ?: "Campuran",
    age = toFormattedAge(),
    accent = toAccentColor()
)
