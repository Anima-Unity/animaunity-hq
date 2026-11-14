package com.example.animaunity_android_rust.ui.screens.home

import com.example.animaunity_android_rust.app.model.*
import com.example.animaunity_android_rust.core.designsystem.illustrations.*

import com.example.animaunity_android_rust.core.designsystem.components.*

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.FilterChip
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import com.example.animaunity_android_rust.core.designsystem.components.AnimaCard
import com.example.animaunity_android_rust.core.designsystem.components.AnimaIcon
import com.example.animaunity_android_rust.core.designsystem.components.AnimaIconGlyph
import com.example.animaunity_android_rust.core.designsystem.theme.AccentLavender
import com.example.animaunity_android_rust.core.designsystem.theme.AccentPink
import com.example.animaunity_android_rust.core.designsystem.theme.AccentYellow
import com.example.animaunity_android_rust.core.designsystem.theme.BrandGreen
import com.example.animaunity_android_rust.core.designsystem.theme.ForestGreen
import com.example.animaunity_android_rust.core.designsystem.theme.InkGreen
import com.example.animaunity_android_rust.core.designsystem.theme.Mint
import com.example.animaunity_android_rust.core.designsystem.theme.SuccessGreen

private data class VetServiceItem(
    val title: String,
    val subtitle: String,
    val icon: AnimaIcon,
    val accent: Color
)

private data class VetClinicItem(
    val id: String,
    val name: String,
    val doctor: String,
    val distance: String,
    val hours: String,
    val openNow: Boolean
)

private val VetServices = listOf(
    VetServiceItem("Konsultasi", "Pemeriksaan umum", AnimaIcon.Medical, AccentPink),
    VetServiceItem("Vaksinasi", "Jadwal imunisasi", AnimaIcon.Calendar, AccentYellow),
    VetServiceItem("Rekam Medis", "Riwayat klinis", AnimaIcon.IdCard, AccentLavender)
)

private val PartnerClinics = listOf(
    VetClinicItem(
        id = "vet-1",
        name = "Anima Vet Care",
        doctor = "drh. Nadya Kusuma",
        distance = "2,4 km",
        hours = "08.00 – 21.00",
        openNow = true
    ),
    VetClinicItem(
        id = "vet-2",
        name = "Anima Care Veterinary Center",
        doctor = "drh. Bima Pratama",
        distance = "3,1 km",
        hours = "24 Jam (UGD Hewan)",
        openNow = true
    )
)

@Composable
internal fun VetCareTabScreen(
    pets: List<PetUi>,
    onOpenPets: () -> Unit
) {
    val scheme = MaterialTheme.colorScheme
    var selectedPetId by rememberSaveable { mutableStateOf(pets.firstOrNull()?.id.orEmpty()) }
    var bookingClinic by rememberSaveable { mutableStateOf<String?>(null) }
    var bookedNotice by rememberSaveable { mutableStateOf<String?>(null) }

    val activePet = pets.firstOrNull { it.id == selectedPetId } ?: pets.firstOrNull()

    Column(Modifier.fillMaxSize()) {
        TabHeader(
            title = "Vet Care",
            subtitle = "Jadwal dokter hewan, vaksinasi, dan layanan klinik terdekat.",
            style = VetCareStyle
        )

        Column(
            modifier = Modifier
                .weight(1f)
                .fillMaxWidth()
                .verticalScroll(rememberScrollState())
                .padding(top = 16.dp, bottom = 24.dp),
            verticalArrangement = Arrangement.spacedBy(16.dp)
        ) {
            if (bookedNotice != null) {
                Surface(
                    shape = RoundedCornerShape(16.dp),
                    color = Mint,
                    border = BorderStroke(1.dp, BrandGreen.copy(alpha = 0.4f)),
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(horizontal = 20.dp)
                ) {
                    Text(
                        text = bookedNotice!!,
                        style = MaterialTheme.typography.bodyMedium,
                        fontWeight = FontWeight.SemiBold,
                        color = InkGreen,
                        modifier = Modifier.padding(horizontal = 16.dp, vertical = 12.dp)
                    )
                }
            }

            if (pets.isNotEmpty()) {
                Column(verticalArrangement = Arrangement.spacedBy(6.dp)) {
                    SectionHeader(
                        title = "Pasien Hewan",
                        modifier = Modifier.padding(horizontal = 20.dp),
                        actionLabel = "Kelola",
                        onAction = onOpenPets
                    )

                    LazyRow(
                        contentPadding = PaddingValues(horizontal = 20.dp),
                        horizontalArrangement = Arrangement.spacedBy(8.dp)
                    ) {
                        items(pets, key = { it.id }) { pet ->
                            FilterChip(
                                selected = pet.id == activePet?.id,
                                onClick = { selectedPetId = pet.id },
                                label = { Text("${pet.name} (${pet.kind})") }
                            )
                        }
                    }
                }
            }

            Column(
                modifier = Modifier.padding(horizontal = 20.dp),
                verticalArrangement = Arrangement.spacedBy(10.dp)
            ) {
                SectionHeader(title = "Layanan Vet Care")
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.spacedBy(10.dp)
                ) {
                    VetServices.forEach { service ->
                        AnimaCard(
                            modifier = Modifier.weight(1f),
                            onClick = { bookingClinic = PartnerClinics.first().name }
                        ) {
                            Column(
                                modifier = Modifier
                                    .fillMaxWidth()
                                    .padding(horizontal = 8.dp, vertical = 12.dp),
                                horizontalAlignment = Alignment.CenterHorizontally,
                                verticalArrangement = Arrangement.spacedBy(6.dp)
                            ) {
                                Box(
                                    modifier = Modifier
                                        .size(42.dp)
                                        .clip(RoundedCornerShape(12.dp))
                                        .background(service.accent.copy(alpha = 0.65f)),
                                    contentAlignment = Alignment.Center
                                ) {
                                    AnimaIconGlyph(
                                        icon = service.icon,
                                        tint = InkGreen,
                                        iconSize = 20.dp
                                    )
                                }
                                Text(
                                    text = service.title,
                                    style = MaterialTheme.typography.labelMedium,
                                    fontWeight = FontWeight.Bold,
                                    color = scheme.onSurface,
                                    textAlign = TextAlign.Center,
                                    maxLines = 1,
                                    overflow = TextOverflow.Ellipsis
                                )
                                Text(
                                    text = service.subtitle,
                                    style = MaterialTheme.typography.bodySmall,
                                    color = scheme.onSurfaceVariant,
                                    textAlign = TextAlign.Center,
                                    maxLines = 1,
                                    overflow = TextOverflow.Ellipsis
                                )
                            }
                        }
                    }
                }
            }

            Column(
                modifier = Modifier.padding(horizontal = 20.dp),
                verticalArrangement = Arrangement.spacedBy(10.dp)
            ) {
                SectionHeader(title = "Klinik Mitra Terdekat")
                PartnerClinics.forEach { clinic ->
                    AnimaCard(modifier = Modifier.fillMaxWidth()) {
                        Column(
                            modifier = Modifier
                                .fillMaxWidth()
                                .padding(14.dp),
                            verticalArrangement = Arrangement.spacedBy(8.dp)
                        ) {
                            Row(
                                modifier = Modifier.fillMaxWidth(),
                                verticalAlignment = Alignment.CenterVertically,
                                horizontalArrangement = Arrangement.spacedBy(10.dp)
                            ) {
                                Box(
                                    modifier = Modifier
                                        .size(42.dp)
                                        .clip(RoundedCornerShape(12.dp))
                                        .background(Mint),
                                    contentAlignment = Alignment.Center
                                ) {
                                    AnimaIconGlyph(
                                        icon = AnimaIcon.Medical,
                                        tint = ForestGreen,
                                        iconSize = 22.dp
                                    )
                                }

                                Column(modifier = Modifier.weight(1f)) {
                                    Text(
                                        text = clinic.name,
                                        style = MaterialTheme.typography.titleSmall,
                                        fontWeight = FontWeight.Bold,
                                        color = scheme.onSurface
                                    )
                                    Text(
                                        text = "${clinic.doctor} • ${clinic.distance}",
                                        style = MaterialTheme.typography.bodySmall,
                                        color = scheme.onSurfaceVariant
                                    )
                                }

                                Box(
                                    modifier = Modifier
                                        .clip(CircleShape)
                                        .background(
                                            if (clinic.openNow) SuccessGreen else scheme.surfaceVariant
                                        )
                                        .padding(horizontal = 10.dp, vertical = 3.dp)
                                ) {
                                    Text(
                                        text = if (clinic.openNow) "Buka" else "Tutup",
                                        style = MaterialTheme.typography.labelSmall,
                                        fontWeight = FontWeight.SemiBold,
                                        color = if (clinic.openNow) Color.White else scheme.onSurfaceVariant
                                    )
                                }
                            }

                            Row(
                                modifier = Modifier.fillMaxWidth(),
                                horizontalArrangement = Arrangement.SpaceBetween,
                                verticalAlignment = Alignment.CenterVertically
                            ) {
                                Text(
                                    text = "Jam: ${clinic.hours}",
                                    style = MaterialTheme.typography.bodySmall,
                                    color = scheme.onSurfaceVariant
                                )

                                Button(
                                    onClick = { bookingClinic = clinic.name },
                                    shape = CircleShape,
                                    colors = ButtonDefaults.buttonColors(
                                        containerColor = ForestGreen,
                                        contentColor = Color.White
                                    ),
                                    contentPadding = PaddingValues(horizontal = 14.dp, vertical = 0.dp),
                                    modifier = Modifier.height(32.dp)
                                ) {
                                    Text(
                                        text = "Buat Janji",
                                        style = MaterialTheme.typography.labelSmall
                                    )
                                }
                            }
                        }
                    }
                }
            }
        }
    }

    if (bookingClinic != null) {
        val petLabel = activePet?.name ?: "hewan kesayangan"
        AlertDialog(
            onDismissRequest = { bookingClinic = null },
            title = { Text("Konfirmasi Janji Vet Care") },
            text = { Text("Jadwalkan pemeriksaan untuk $petLabel di ${bookingClinic!!}?") },
            confirmButton = {
                TextButton(
                    onClick = {
                        bookedNotice = "Permintaan janji untuk $petLabel di ${bookingClinic!!} dicatat."
                        bookingClinic = null
                    }
                ) { Text("Konfirmasi") }
            },
            dismissButton = {
                TextButton(onClick = { bookingClinic = null }) { Text("Batal") }
            }
        )
    }
}
