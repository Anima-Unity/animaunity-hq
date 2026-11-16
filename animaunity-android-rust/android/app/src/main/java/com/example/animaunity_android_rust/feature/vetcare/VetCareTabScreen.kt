package com.example.animaunity_android_rust.feature.vetcare

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.animaunity_android_rust.VetAppointmentItem
import com.example.animaunity_android_rust.VetClinicItem
import com.example.animaunity_android_rust.core.designsystem.components.AnimaCard
import com.example.animaunity_android_rust.core.designsystem.components.UiSymbol
import com.example.animaunity_android_rust.core.designsystem.components.VectorSymbol
import com.example.animaunity_android_rust.core.designsystem.theme.BrandGreen
import com.example.animaunity_android_rust.core.designsystem.theme.InkGreen
import com.example.animaunity_android_rust.core.designsystem.theme.Mint
import com.example.animaunity_android_rust.core.model.PetUi
import com.example.animaunity_android_rust.feature.vetcare.components.VetCareHero
import com.example.animaunity_android_rust.feature.vetcare.components.VetClinicCard
import com.example.animaunity_android_rust.feature.vetcare.components.VetPatientsCard
import com.example.animaunity_android_rust.feature.vetcare.components.VetServicesSection
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale

private val FallbackClinics = listOf(
    VetClinicItem(
        id = "vet-1",
        name = "Anima Vet Care",
        tagline = "Klinik Hewan Terpadu",
        address = "Jl. Ahmad Yani No. 12",
        city = "Bekasi",
        phone = "021-8899001",
        whatsapp = null,
        doctorInCharge = "drh. Nadya Kusuma",
        doctorTitle = "M.Vet",
        leadDoctorId = null,
        rating = 4.9,
        totalReviews = 48,
        isOpen = true,
        isEmergency24h = false,
        isVerified = true,
        facilities = listOf("Konsultasi", "Vaksinasi"),
        imageUrl = null,
        bannerUrl = null,
        consultationFee = "Rp 150.000",
        operatingHours = "08.00 – 21.00",
        distanceStr = "2,4 km",
        etaStr = "8 mnt"
    ),
    VetClinicItem(
        id = "vet-2",
        name = "Anima Care Veterinary Center",
        tagline = "Layanan UGD & Rawat Inap",
        address = "Jl. Boulevard Raya No. 88",
        city = "Bekasi",
        phone = "021-8899002",
        whatsapp = null,
        doctorInCharge = "drh. Bima Pratama",
        doctorTitle = "Sp.Vet",
        leadDoctorId = null,
        rating = 4.8,
        totalReviews = 36,
        isOpen = true,
        isEmergency24h = true,
        isVerified = true,
        facilities = listOf("UGD 24 Jam", "USG", "Bedah"),
        imageUrl = null,
        bannerUrl = null,
        consultationFee = "Rp 200.000",
        operatingHours = "24 Jam (UGD Hewan)",
        distanceStr = "3,1 km",
        etaStr = "11 mnt"
    )
)

@Composable
fun VetCareTabScreen(
    pets: List<PetUi>,
    onOpenPets: () -> Unit,
    backendClinics: List<VetClinicItem> = emptyList(),
    useBackendClinics: Boolean = false,
    appointments: List<VetAppointmentItem> = emptyList(),
    isSubmitting: Boolean = false,
    infoMessage: String? = null,
    errorMessage: String? = null,
    onBookAppointment: ((
        clinic: VetClinicItem,
        petId: String,
        petName: String,
        date: String,
        startTime: String,
        endTime: String,
        notes: String?,
        onDone: () -> Unit
    ) -> Unit)? = null,
    onCancelAppointment: (String) -> Unit = {},
    onOpenSettings: () -> Unit = {},
    userName: String = "Sahabat",
    userAvatarUrl: String? = null
) {
    val scheme = MaterialTheme.colorScheme
    var selectedPetId by rememberSaveable { mutableStateOf(pets.firstOrNull()?.id.orEmpty()) }
    var bookingClinicId by rememberSaveable { mutableStateOf<String?>(null) }
    var localBookedNotice by rememberSaveable { mutableStateOf<String?>(null) }

    val clinics = remember(backendClinics, useBackendClinics) {
        if (useBackendClinics) backendClinics else FallbackClinics
    }

    val activePet = pets.firstOrNull { it.id == selectedPetId } ?: pets.firstOrNull()
    val bannerMessage = infoMessage ?: localBookedNotice

    Column(
        modifier = Modifier
            .fillMaxSize()
            .background(scheme.background)
            .verticalScroll(rememberScrollState())
            .padding(bottom = 24.dp),
        verticalArrangement = Arrangement.spacedBy(14.dp)
    ) {
        Box(modifier = Modifier.fillMaxWidth()) {
            VetCareHero(
                userName = userName,
                userAvatarUrl = userAvatarUrl,
                onNotifications = { bookingClinicId = clinics.firstOrNull()?.id },
                onSettings = onOpenSettings
            )

            if (pets.isNotEmpty()) {
                VetPatientsCard(
                    pets = pets,
                    activePetId = activePet?.id,
                    onSelectPet = { selectedPetId = it },
                    onOpenPets = onOpenPets,
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(horizontal = 16.dp)
                        .padding(top = 204.dp)
                )
            }
        }

        if (!bannerMessage.isNullOrBlank()) {
            Surface(
                shape = RoundedCornerShape(16.dp),
                color = Mint,
                border = BorderStroke(1.dp, BrandGreen.copy(alpha = 0.4f)),
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(horizontal = 16.dp)
            ) {
                Text(
                    text = bannerMessage,
                    style = MaterialTheme.typography.bodyMedium,
                    fontWeight = FontWeight.SemiBold,
                    color = InkGreen,
                    modifier = Modifier.padding(horizontal = 14.dp, vertical = 10.dp)
                )
            }
        }

        VetServicesSection(
            onServiceClick = { bookingClinicId = clinics.firstOrNull()?.id },
            modifier = Modifier.padding(horizontal = 16.dp)
        )

        if (appointments.isNotEmpty()) {
            Column(
                modifier = Modifier.padding(horizontal = 16.dp),
                verticalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                Text(
                    text = "Janji Temu Saya",
                    fontSize = 15.sp,
                    fontWeight = FontWeight.Bold,
                    color = InkGreen
                )
                appointments.take(3).forEach { appt ->
                    AnimaCard(modifier = Modifier.fillMaxWidth()) {
                        Row(
                            modifier = Modifier
                                .fillMaxWidth()
                                .padding(12.dp),
                            verticalAlignment = Alignment.CenterVertically,
                            horizontalArrangement = Arrangement.SpaceBetween
                        ) {
                            Column(modifier = Modifier.weight(1f)) {
                                Text(
                                    text = "${appt.petName} · ${appt.doctorName}",
                                    style = MaterialTheme.typography.titleSmall,
                                    fontWeight = FontWeight.Bold,
                                    color = scheme.onSurface
                                )
                                Text(
                                    text = "${appt.appointmentDate} (${appt.startTime}–${appt.endTime}) · ${appt.status}",
                                    style = MaterialTheme.typography.bodySmall,
                                    color = scheme.onSurfaceVariant
                                )
                            }
                            if (appt.status.equals("PENDING", ignoreCase = true) ||
                                appt.status.equals("CONFIRMED", ignoreCase = true)
                            ) {
                                TextButton(onClick = { onCancelAppointment(appt.id) }) {
                                    Text("Batal", color = scheme.error)
                                }
                            }
                        }
                    }
                }
            }
        }

        Column(
            modifier = Modifier.padding(horizontal = 16.dp),
            verticalArrangement = Arrangement.spacedBy(10.dp)
        ) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(6.dp)
                ) {
                    VectorSymbol(
                        symbol = UiSymbol.Pin,
                        tint = InkGreen,
                        size = 18.dp
                    )
                    Text(
                        text = "Klinik Mitra Terdekat",
                        fontSize = 15.sp,
                        fontWeight = FontWeight.Bold,
                        color = InkGreen
                    )
                }

                Row(
                    modifier = Modifier
                        .clip(CircleShape)
                        .clickable(
                            role = Role.Button,
                            onClick = { bookingClinicId = clinics.firstOrNull()?.id }
                        )
                        .padding(horizontal = 6.dp, vertical = 2.dp),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(3.dp)
                ) {
                    Text(
                        text = "Lihat Semua",
                        fontSize = 11.5.sp,
                        fontWeight = FontWeight.SemiBold,
                        color = InkGreen.copy(alpha = 0.85f)
                    )
                    VectorSymbol(
                        symbol = UiSymbol.ChevronRight,
                        tint = InkGreen.copy(alpha = 0.85f),
                        size = 13.dp
                    )
                }
            }

            if (clinics.isEmpty()) {
                Text(
                    text = "Belum ada klinik hewan terdaftar di area ini.",
                    style = MaterialTheme.typography.bodyMedium,
                    color = scheme.onSurfaceVariant
                )
            } else {
                clinics.forEachIndexed { idx, clinic ->
                    VetClinicCard(
                        clinic = clinic,
                        variantIndex = idx,
                        onBookClick = { bookingClinicId = clinic.id }
                    )
                }
            }
        }
    }

    val targetClinic = clinics.firstOrNull { it.id == bookingClinicId }
    if (targetClinic != null) {
        val petLabel = activePet?.name ?: "hewan kesayangan"
        val defaultDate = remember {
            SimpleDateFormat("yyyy-MM-dd", Locale.US).format(Date(System.currentTimeMillis() + 86_400_000L))
        }
        var dateInput by rememberSaveable(targetClinic.id) { mutableStateOf(defaultDate) }
        var startTimeInput by rememberSaveable(targetClinic.id) { mutableStateOf("10:00") }
        var notesInput by rememberSaveable(targetClinic.id) { mutableStateOf("") }

        AlertDialog(
            onDismissRequest = { if (!isSubmitting) bookingClinicId = null },
            title = { Text("Konfirmasi Janji Vet Care") },
            text = {
                Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                    Text("Jadwalkan pemeriksaan untuk $petLabel di ${targetClinic.name}:")
                    if (useBackendClinics && onBookAppointment != null) {
                        OutlinedTextField(
                            value = dateInput,
                            onValueChange = { dateInput = it },
                            label = { Text("Tanggal (YYYY-MM-DD)") },
                            singleLine = true,
                            modifier = Modifier.fillMaxWidth()
                        )
                        OutlinedTextField(
                            value = startTimeInput,
                            onValueChange = { startTimeInput = it },
                            label = { Text("Jam Mulai (HH:mm)") },
                            singleLine = true,
                            modifier = Modifier.fillMaxWidth()
                        )
                        OutlinedTextField(
                            value = notesInput,
                            onValueChange = { notesInput = it },
                            label = { Text("Keluhan / Catatan (Opsional)") },
                            singleLine = true,
                            modifier = Modifier.fillMaxWidth()
                        )
                        if (!errorMessage.isNullOrBlank()) {
                            Text(
                                text = errorMessage,
                                style = MaterialTheme.typography.bodySmall,
                                color = scheme.error
                            )
                        }
                    }
                }
            },
            confirmButton = {
                TextButton(
                    enabled = !isSubmitting,
                    onClick = {
                        if (useBackendClinics && onBookAppointment != null && activePet != null) {
                            val endHour = startTimeInput.substringBefore(':').toIntOrNull()?.let { (it + 1).coerceAtMost(23) } ?: 11
                            val endMinute = startTimeInput.substringAfter(':', "00")
                            val endTime = String.format(Locale.US, "%02d:%s", endHour, endMinute)
                            onBookAppointment(
                                targetClinic,
                                activePet.id,
                                activePet.name,
                                dateInput.trim(),
                                startTimeInput.trim(),
                                endTime,
                                notesInput.trim().ifBlank { null }
                            ) {
                                bookingClinicId = null
                            }
                        } else {
                            localBookedNotice = "Permintaan janji untuk $petLabel di ${targetClinic.name} dicatat."
                            bookingClinicId = null
                        }
                    }
                ) { Text(if (isSubmitting) "Memproses..." else "Konfirmasi") }
            },
            dismissButton = {
                TextButton(
                    enabled = !isSubmitting,
                    onClick = { bookingClinicId = null }
                ) { Text("Batal") }
            }
        )
    }
}
