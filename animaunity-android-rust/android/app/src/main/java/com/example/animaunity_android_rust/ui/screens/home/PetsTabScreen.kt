package com.example.animaunity_android_rust.ui.screens.home

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import com.example.animaunity_android_rust.ui.components.AnimaCard
import com.example.animaunity_android_rust.ui.components.AnimaIcon
import com.example.animaunity_android_rust.ui.components.AnimaIconGlyph
import com.example.animaunity_android_rust.ui.components.AnimaPrimaryButton
import com.example.animaunity_android_rust.ui.theme.AccentYellow

@Composable
internal fun PetsTabScreen(
    pets: List<PetUi>,
    onAddPet: () -> Unit,
    onOpenPet: (PetUi) -> Unit = {}
) {
    Column(Modifier.fillMaxSize()) {
        TabHeader(
            title = "Hewan Saya",
            subtitle = if (pets.isEmpty()) "Belum ada hewan terdaftar" else "${pets.size} hewan terdaftar",
            style = PetsStyle,
            trailing = if (pets.isNotEmpty()) {
                { HeaderPill(label = "+ Tambah", onClick = onAddPet) }
            } else null
        )

        if (pets.isEmpty()) {
            Box(Modifier.weight(1f).fillMaxWidth()) {
                EmptyPets(onAddPet = onAddPet)
            }
        } else {
            LazyColumn(
                modifier = Modifier.weight(1f),
                contentPadding = PaddingValues(start = 24.dp, end = 24.dp, top = 20.dp, bottom = 24.dp),
                verticalArrangement = Arrangement.spacedBy(12.dp)
            ) {
                items(pets, key = { it.id }) { pet ->
                    PetCard(pet = pet, onClick = { onOpenPet(pet) })
                }
            }
        }
    }
}

@Composable
private fun PetCard(pet: PetUi, onClick: () -> Unit) {
    val scheme = MaterialTheme.colorScheme

    AnimaCard(onClick = onClick) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .padding(16.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(16.dp)
        ) {
            PetAvatar(accent = pet.accent, diameter = 56.dp)

            Column(
                modifier = Modifier.weight(1f),
                verticalArrangement = Arrangement.spacedBy(2.dp)
            ) {
                Text(
                    text = pet.name,
                    style = MaterialTheme.typography.titleMedium,
                    color = scheme.onSurface
                )
                Text(
                    text = "${pet.kind} · ${pet.breed}",
                    style = MaterialTheme.typography.bodyMedium,
                    color = scheme.onSurfaceVariant
                )
                Spacer(Modifier.height(6.dp))
                Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    InfoTag("ID ${pet.id}")
                    InfoTag(pet.age)
                }
            }

            AnimaIconGlyph(AnimaIcon.Chevron, tint = scheme.onSurfaceVariant, iconSize = 18.dp)
        }
    }
}

@Composable
private fun InfoTag(text: String) {
    Text(
        text = text,
        style = MaterialTheme.typography.labelSmall,
        color = MaterialTheme.colorScheme.onSurfaceVariant,
        modifier = Modifier
            .clip(CircleShape)
            .background(MaterialTheme.colorScheme.surfaceVariant)
            .padding(horizontal = 10.dp, vertical = 4.dp)
    )
}

@Composable
private fun EmptyPets(onAddPet: () -> Unit) {
    Column(
        modifier = Modifier
            .fillMaxSize()
            .padding(32.dp),
        horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.Center
    ) {
        PetAvatar(accent = AccentYellow, diameter = 96.dp)
        Spacer(Modifier.height(20.dp))
        Text(
            text = "Belum ada hewan",
            style = MaterialTheme.typography.titleLarge,
            color = MaterialTheme.colorScheme.onBackground
        )
        Spacer(Modifier.height(8.dp))
        Text(
            text = "Daftarkan hewan kesayanganmu untuk membuat identitas dan rekam medisnya.",
            style = MaterialTheme.typography.bodyMedium,
            color = MaterialTheme.colorScheme.onSurfaceVariant,
            textAlign = TextAlign.Center
        )
        Spacer(Modifier.height(24.dp))
        AnimaPrimaryButton(label = "Tambah Hewan", onClick = onAddPet, showArrow = false)
    }
}
