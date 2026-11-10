package com.example.animaunity_android_rust.ui.screens.home

import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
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
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import com.example.animaunity_android_rust.ui.components.AnimaCard
import com.example.animaunity_android_rust.ui.components.AnimaIcon
import com.example.animaunity_android_rust.ui.components.AnimaIconGlyph
import com.example.animaunity_android_rust.ui.components.AnimaPrimaryButton
import com.example.animaunity_android_rust.ui.theme.AccentLavender
import com.example.animaunity_android_rust.ui.theme.AccentPink
import com.example.animaunity_android_rust.ui.theme.AccentYellow
import com.example.animaunity_android_rust.ui.theme.AquaBottom
import com.example.animaunity_android_rust.ui.theme.InkGreen

private data class QuickAction(val label: String, val icon: AnimaIcon, val color: Color)

private val QuickActions = listOf(
    QuickAction("Rekam Medis", AnimaIcon.Medical, AccentPink),
    QuickAction("Jadwal Vet", AnimaIcon.Calendar, AccentYellow),
    QuickAction("Pindai QR", AnimaIcon.Qr, AccentLavender),
    QuickAction("Kepemilikan", AnimaIcon.IdCard, AquaBottom)
)

@Composable
internal fun HomeTabScreen(
    firstName: String,
    pets: List<PetUi>,
    posts: List<PostUi>,
    onOpenPets: () -> Unit,
    onOpenCommunity: () -> Unit
) {
    val scheme = MaterialTheme.colorScheme

    Column(Modifier.fillMaxSize()) {
        TabHeader(
            title = "Halo, $firstName!",
            subtitle = "Bagaimana kabar hewan kesayanganmu hari ini?",
            style = HomeStyle
        )

        Column(
            modifier = Modifier
                .weight(1f)
                .fillMaxWidth()
                .verticalScroll(rememberScrollState())
                .padding(top = 20.dp, bottom = 24.dp),
            verticalArrangement = Arrangement.spacedBy(24.dp)
        ) {
            // Hewan saya
            Column(verticalArrangement = Arrangement.spacedBy(4.dp)) {
                SectionHeader(
                    title = "Hewan Saya",
                    modifier = Modifier.padding(horizontal = 24.dp),
                    actionLabel = if (pets.isNotEmpty()) "Lihat semua" else null,
                    onAction = onOpenPets
                )

                if (pets.isEmpty()) {
                    EmptyPetsCard(
                        onAddPet = onOpenPets,
                        modifier = Modifier.padding(horizontal = 24.dp)
                    )
                } else {
                    LazyRow(
                        contentPadding = PaddingValues(horizontal = 24.dp),
                        horizontalArrangement = Arrangement.spacedBy(12.dp)
                    ) {
                        items(pets, key = { it.id }) { pet ->
                            PetMiniCard(pet = pet, onClick = onOpenPets)
                        }
                    }
                }
            }

            // Aksi cepat
            Column(
                modifier = Modifier.padding(horizontal = 24.dp),
                verticalArrangement = Arrangement.spacedBy(12.dp)
            ) {
                SectionHeader(title = "Aksi Cepat")
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.spacedBy(12.dp)
                ) {
                    QuickActions.forEach { action ->
                        // TODO: arahkan ke fitur masing-masing.
                        QuickActionItem(action = action, onClick = {}, modifier = Modifier.weight(1f))
                    }
                }
            }

            // Pengingat (contoh, mengambil hewan pertama)
            pets.firstOrNull()?.let { pet ->
                Column(
                    modifier = Modifier.padding(horizontal = 24.dp),
                    verticalArrangement = Arrangement.spacedBy(12.dp)
                ) {
                    SectionHeader(title = "Pengingat")
                    AnimaCard(containerColor = scheme.primaryContainer) {
                        Row(
                            modifier = Modifier
                                .fillMaxWidth()
                                .padding(16.dp),
                            verticalAlignment = Alignment.CenterVertically,
                            horizontalArrangement = Arrangement.spacedBy(16.dp)
                        ) {
                            Box(
                                modifier = Modifier
                                    .size(48.dp)
                                    .clip(CircleShape)
                                    .background(AccentYellow),
                                contentAlignment = Alignment.Center
                            ) {
                                AnimaIconGlyph(AnimaIcon.Calendar, tint = InkGreen)
                            }
                            Column(Modifier.weight(1f)) {
                                // TODO: data pengingat dari Rust core.
                                Text(
                                    text = "Vaksin rabies · ${pet.name}",
                                    style = MaterialTheme.typography.titleSmall,
                                    color = scheme.onPrimaryContainer
                                )
                                Text(
                                    text = "Besok, 09.00 · Klinik Hewan Sehat",
                                    style = MaterialTheme.typography.bodySmall,
                                    color = scheme.onPrimaryContainer.copy(alpha = 0.8f)
                                )
                            }
                        }
                    }
                }
            }

            // Dari komunitas
            Column(
                modifier = Modifier.padding(horizontal = 24.dp),
                verticalArrangement = Arrangement.spacedBy(12.dp)
            ) {
                SectionHeader(
                    title = "Dari Komunitas",
                    actionLabel = "Lihat semua",
                    onAction = onOpenCommunity
                )
                posts.take(2).forEach { post -> PostCard(post = post) }
            }
        }
    }
}

@Composable
private fun PetMiniCard(pet: PetUi, onClick: () -> Unit) {
    AnimaCard(modifier = Modifier.width(116.dp), onClick = onClick) {
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .padding(horizontal = 12.dp, vertical = 16.dp),
            horizontalAlignment = Alignment.CenterHorizontally,
            verticalArrangement = Arrangement.spacedBy(4.dp)
        ) {
            PetAvatar(accent = pet.accent, diameter = 56.dp)
            Spacer(Modifier.height(4.dp))
            Text(
                text = pet.name,
                style = MaterialTheme.typography.titleSmall,
                color = MaterialTheme.colorScheme.onSurface,
                maxLines = 1,
                overflow = TextOverflow.Ellipsis
            )
            Text(
                text = pet.kind,
                style = MaterialTheme.typography.bodySmall,
                color = MaterialTheme.colorScheme.onSurfaceVariant
            )
        }
    }
}

@Composable
private fun QuickActionItem(action: QuickAction, onClick: () -> Unit, modifier: Modifier = Modifier) {
    Column(
        modifier = modifier
            .clip(MaterialTheme.shapes.medium)
            .clickable(role = Role.Button, onClick = onClick),
        horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.spacedBy(8.dp)
    ) {
        Box(
            modifier = Modifier
                .size(56.dp)
                .clip(MaterialTheme.shapes.large)
                .background(action.color),
            contentAlignment = Alignment.Center
        ) {
            AnimaIconGlyph(action.icon, tint = InkGreen, iconSize = 26.dp)
        }
        Text(
            text = action.label,
            style = MaterialTheme.typography.labelMedium,
            color = MaterialTheme.colorScheme.onSurface,
            textAlign = TextAlign.Center,
            minLines = 2,
            maxLines = 2
        )
    }
}

@Composable
private fun EmptyPetsCard(onAddPet: () -> Unit, modifier: Modifier = Modifier) {
    AnimaCard(modifier = modifier.fillMaxWidth()) {
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .padding(20.dp),
            verticalArrangement = Arrangement.spacedBy(8.dp)
        ) {
            Text(
                text = "Belum ada hewan",
                style = MaterialTheme.typography.titleMedium,
                color = MaterialTheme.colorScheme.onSurface
            )
            Text(
                text = "Daftarkan hewan pertamamu untuk membuat identitas dan rekam medisnya.",
                style = MaterialTheme.typography.bodyMedium,
                color = MaterialTheme.colorScheme.onSurfaceVariant
            )
            Spacer(Modifier.height(8.dp))
            AnimaPrimaryButton(label = "Tambah Hewan", onClick = onAddPet, showArrow = false)
        }
    }
}
