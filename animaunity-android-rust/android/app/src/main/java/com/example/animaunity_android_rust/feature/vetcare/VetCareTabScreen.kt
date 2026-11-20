package com.example.animaunity_android_rust.feature.vetcare

import android.content.Intent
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
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.StrokeJoin
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import coil.compose.SubcomposeAsyncImage
import com.example.animaunity_android_rust.VetAppointmentItem
import com.example.animaunity_android_rust.VetDoctorItem
import com.example.animaunity_android_rust.VetClinicItem
import com.example.animaunity_android_rust.app.shell.components.GlobalHeader
import com.example.animaunity_android_rust.core.designsystem.components.AnimaIcon
import com.example.animaunity_android_rust.core.designsystem.components.AnimaIconGlyph
import com.example.animaunity_android_rust.core.designsystem.components.UiSymbol
import com.example.animaunity_android_rust.core.designsystem.components.VectorSymbol
import com.example.animaunity_android_rust.core.designsystem.illustrations.GroovyBackdropStyle
import com.example.animaunity_android_rust.core.designsystem.illustrations.RetroGroovyCompactBackground
import com.example.animaunity_android_rust.core.designsystem.illustrations.drawIntroHeart
import com.example.animaunity_android_rust.core.designsystem.illustrations.drawIntroPaw
import com.example.animaunity_android_rust.core.designsystem.illustrations.drawIntroSparkle
import com.example.animaunity_android_rust.core.model.PetUi
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale

// Token warna 70s Retro Groovy selaras dengan ProfileTabScreen & BrandPrimitives
private val GroovyInk = Color(0xFF2B231D)
private val GroovyOrange = Color(0xFFE85D3F)
private val GroovyButter = Color(0xFFFBE88E)
private val GroovyMarigold = Color(0xFFF59E2D)
private val GroovySage = Color(0xFF7FB8B0)
private val GroovyCardCream = Color(0xFFFFF7E8)
private val GroovyPeach = Color(0xFFFFEBD0)
private val GroovyBorder = Color(0xFFE6D5BE)
private val GroovyMintBanner = Color(0xFFD5EAD8)
private val GroovyOpenBg = Color(0xFFD5EEDB)
private val GroovyOpenText = Color(0xFF1F6E3D)

private const val VET_HERO_MASCOT_URL =
    "https://i.supaimg.com/bffacf42-0e07-4b00-af45-123648e402b8/3f585d18-0cd6-43ee-a0ab-e0c9ed5d6f68.png"
private const val VET_GUIDE_CAT_URL =
    "https://i.supaimg.com/bffacf42-0e07-4b00-af45-123648e402b8/ef45b4af-0828-4d8d-a29e-016ab372405b.png"

private val FallbackClinics = listOf(
    VetClinicItem(
        id = "vet-1",
        name = "Anima Pet Care Clinic",
        tagline = "Klinik Hewan Terpadu & Ramah Sahabat",
        address = "Jl. Melati No.12, Jakarta Selatan",
        city = "Jakarta Selatan",
        phone = "021-8899001",
        whatsapp = null,
        doctorInCharge = "drh. Nadya Kusuma",
        doctorTitle = "M.Vet",
        leadDoctorId = null,
        rating = 4.8,
        totalReviews = 2500,
        isOpen = true,
        isEmergency24h = false,
        isVerified = true,
        facilities = listOf("Vaksinasi", "Pemeriksaan", "Perawatan Gigi", "Rawat Inap"),
        imageUrl = null,
        bannerUrl = null,
        consultationFee = "Rp 150.000",
        operatingHours = "08.00 – 20.00",
        distanceStr = "1.2 km",
        etaStr = "6 mnt"
    ),
    VetClinicItem(
        id = "vet-2",
        name = "Anima Care Veterinary Center",
        tagline = "Layanan UGD & Rawat Inap 24 Jam",
        address = "Jl. Boulevard Raya No. 88",
        city = "Bekasi",
        phone = "021-8899002",
        whatsapp = null,
        doctorInCharge = "drh. Bima Pratama",
        doctorTitle = "Sp.Vet",
        leadDoctorId = null,
        rating = 4.9,
        totalReviews = 840,
        isOpen = true,
        isEmergency24h = true,
        isVerified = true,
        facilities = listOf("UGD 24 Jam", "Pemeriksaan", "Vaksinasi", "Rawat Inap"),
        imageUrl = null,
        bannerUrl = null,
        consultationFee = "Rp 200.000",
        operatingHours = "24 Jam (UGD Hewan)",
        distanceStr = "3.1 km",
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
    userAvatarUrl: String? = null,
    doctorsByClinicId: Map<String, List<VetDoctorItem>> = emptyMap(),
    doctorsLoadingByClinicId: Map<String, Boolean> = emptyMap(),
    doctorsErrorByClinicId: Map<String, String> = emptyMap(),
    onLoadClinicDoctors: (String) -> Unit = {}
) {
    val scheme = MaterialTheme.colorScheme
    val isDark = scheme.background.red < 0.25f
    val ink = if (isDark) scheme.onBackground else GroovyInk
    val cardBg = if (isDark) scheme.surface else GroovyCardCream
    val borderColor = if (isDark) scheme.outline.copy(alpha = 0.4f) else GroovyBorder

    var selectedPetId by rememberSaveable { mutableStateOf(pets.firstOrNull()?.id.orEmpty()) }
    var detailClinicId by rememberSaveable { mutableStateOf<String?>(null) }
    var bookingClinicId by rememberSaveable { mutableStateOf<String?>(null) }
    var localBookedNotice by rememberSaveable { mutableStateOf<String?>(null) }
    var showGuideDialog by rememberSaveable { mutableStateOf(false) }

    val clinics = remember(backendClinics, useBackendClinics) {
        if (useBackendClinics && backendClinics.isNotEmpty()) backendClinics else FallbackClinics
    }

    val activePet = pets.firstOrNull { it.id == selectedPetId } ?: pets.firstOrNull()
    val bannerMessage = infoMessage ?: localBookedNotice
    val inspectedClinic = clinics.firstOrNull { it.id == detailClinicId }

    LaunchedEffect(inspectedClinic?.id, useBackendClinics) {
        val clinic = inspectedClinic
        if (clinic != null && useBackendClinics && backendClinics.any { it.id == clinic.id }) {
            onLoadClinicDoctors(clinic.id)
        }
    }

    BackHandler(enabled = inspectedClinic != null) {
        detailClinicId = null
    }

    if (inspectedClinic != null) {
        VetClinicDetailView(
            clinic = inspectedClinic,
            ink = ink,
            cardBg = cardBg,
            borderColor = borderColor,
            doctors = doctorsByClinicId[inspectedClinic.id].orEmpty(),
            isDoctorsLoading = doctorsLoadingByClinicId[inspectedClinic.id] == true,
            doctorsError = doctorsErrorByClinicId[inspectedClinic.id],
            onRetryDoctors = { onLoadClinicDoctors(inspectedClinic.id) },
            onBack = { detailClinicId = null },
            onBookClick = { bookingClinicId = inspectedClinic.id }
        )
    } else {
        RetroGroovyCompactBackground(
            style = GroovyBackdropStyle.ContentSubtle,
            modifier = Modifier.fillMaxSize()
        ) {
            LazyColumn(
                modifier = Modifier
                    .fillMaxSize()
                    .statusBarsPadding(),
                contentPadding = PaddingValues(bottom = 28.dp),
                verticalArrangement = Arrangement.spacedBy(14.dp)
            ) {
                // 1. GlobalHeader Resmi (AnimaBrandMark + Notifikasi standar design system)
                item {
                    GlobalHeader(
                        userName = userName,
                        userAvatarUrl = userAvatarUrl,
                        onNotifications = onOpenSettings,
                        showNotificationDot = appointments.any {
                            it.status.equals("PENDING", ignoreCase = true) ||
                                it.status.equals("CONFIRMED", ignoreCase = true)
                        },
                        modifier = Modifier.padding(horizontal = 16.dp, vertical = 8.dp)
                    )
                }

                // 2. Hero VetCare Title + Ilustrasi Maskot Dokter Hewan
                item {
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
                            RetroSunburstRays(flip = false)
                            Text(
                                text = "VetCare",
                                fontSize = 30.sp,
                                fontWeight = FontWeight.Black,
                                color = ink,
                                letterSpacing = (-0.5).sp
                            )
                            RetroSunburstRays(flip = true)
                        }

                        Row(
                            verticalAlignment = Alignment.CenterVertically,
                            horizontalArrangement = Arrangement.spacedBy(5.dp),
                            modifier = Modifier.padding(top = 2.dp)
                        ) {
                            Text(
                                text = "Healthy Pets, Happy Lives",
                                fontSize = 13.5.sp,
                                fontWeight = FontWeight.Bold,
                                color = ink.copy(alpha = 0.85f)
                            )
                            Canvas(modifier = Modifier.size(14.dp)) {
                                drawIntroHeart(size.width * 0.5f, size.height * 0.5f, 12.dp.toPx(), GroovyOrange)
                            }
                        }

                        Spacer(Modifier.height(10.dp))

                        Box(
                            modifier = Modifier
                                .fillMaxWidth()
                                .height(168.dp),
                            contentAlignment = Alignment.BottomCenter
                        ) {
                            RetroRainbowArcCanvas(
                                modifier = Modifier
                                    .fillMaxSize()
                                    .padding(horizontal = 12.dp)
                            )

                            SubcomposeAsyncImage(
                                model = VET_HERO_MASCOT_URL,
                                contentDescription = "Maskot Dokter Hewan AnimaUnity",
                                contentScale = ContentScale.Fit,
                                alignment = Alignment.BottomCenter,
                                modifier = Modifier
                                    .fillMaxWidth(0.75f)
                                    .height(162.dp)
                                    .align(Alignment.BottomStart)
                                    .padding(start = 8.dp)
                            )

                            Surface(
                                shape = CircleShape,
                                color = GroovyCardCream,
                                border = BorderStroke(1.3.dp, GroovyInk),
                                shadowElevation = 2.dp,
                                modifier = Modifier
                                    .align(Alignment.BottomEnd)
                                    .padding(end = 6.dp, bottom = 10.dp)
                                    .size(92.dp)
                            ) {
                                Box(
                                    contentAlignment = Alignment.Center,
                                    modifier = Modifier.padding(8.dp)
                                ) {
                                    Text(
                                        text = "Care\nToday,\nHappier\nTomorrow",
                                        fontSize = 10.5.sp,
                                        lineHeight = 12.sp,
                                        fontWeight = FontWeight.ExtraBold,
                                        color = GroovyInk,
                                        textAlign = TextAlign.Center
                                    )
                                }
                            }
                        }
                    }
                }

                // 3. Retro Menu Grid 4 Aksi Cepat (Style seragam dengan RetroMenuGrid Profile)
                item {
                    Row(
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(horizontal = 16.dp),
                        horizontalArrangement = Arrangement.spacedBy(10.dp)
                    ) {
                        VetRetroMenuTile(
                            label = "Book\nAppointment",
                            ink = ink,
                            cardBg = cardBg,
                            borderColor = borderColor,
                            modifier = Modifier.weight(1f),
                            onClick = { bookingClinicId = clinics.firstOrNull()?.id },
                            icon = { GroovyCalendarSticker() }
                        )
                        VetRetroMenuTile(
                            label = "Find\nVeterinarian",
                            ink = ink,
                            cardBg = cardBg,
                            borderColor = borderColor,
                            modifier = Modifier.weight(1f),
                            onClick = { detailClinicId = clinics.firstOrNull()?.id },
                            icon = { GroovyMedicalCrossSticker() }
                        )
                        VetRetroMenuTile(
                            label = "Nearby\nClinic",
                            ink = ink,
                            cardBg = cardBg,
                            borderColor = borderColor,
                            modifier = Modifier.weight(1f),
                            onClick = { detailClinicId = clinics.firstOrNull()?.id },
                            icon = { GroovyClinicHouseSticker() }
                        )
                        VetRetroMenuTile(
                            label = "Health\nTips",
                            ink = ink,
                            cardBg = cardBg,
                            borderColor = borderColor,
                            modifier = Modifier.weight(1f),
                            onClick = { showGuideDialog = true },
                            icon = { GroovyHealthPawSticker() }
                        )
                    }
                }

                // Banner Info / Hasil Pemesanan Rust Backend
                if (!bannerMessage.isNullOrBlank()) {
                    item {
                        Surface(
                            shape = RoundedCornerShape(16.dp),
                            color = GroovySage.copy(alpha = 0.25f),
                            border = BorderStroke(1.2.dp, GroovySage),
                            modifier = Modifier
                                .fillMaxWidth()
                                .padding(horizontal = 16.dp)
                        ) {
                            Text(
                                text = bannerMessage,
                                fontSize = 13.sp,
                                fontWeight = FontWeight.SemiBold,
                                color = ink,
                                modifier = Modifier.padding(horizontal = 14.dp, vertical = 10.dp)
                            )
                        }
                    }
                }

                // Pemilih Hewan Peliharaan jika user punya > 1 pet
                if (pets.size > 1) {
                    item {
                        Row(
                            modifier = Modifier
                                .fillMaxWidth()
                                .padding(horizontal = 16.dp),
                            horizontalArrangement = Arrangement.spacedBy(8.dp),
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            Text(
                                text = "Pasien:",
                                fontSize = 12.5.sp,
                                fontWeight = FontWeight.Bold,
                                color = ink.copy(alpha = 0.75f)
                            )
                            pets.take(4).forEach { pet ->
                                val selected = pet.id == activePet?.id
                                Surface(
                                    onClick = { selectedPetId = pet.id },
                                    shape = CircleShape,
                                    color = if (selected) GroovyOrange else GroovyPeach,
                                    border = BorderStroke(1.2.dp, GroovyInk)
                                ) {
                                    Text(
                                        text = pet.name,
                                        fontSize = 12.sp,
                                        fontWeight = FontWeight.Bold,
                                        color = if (selected) Color.White else GroovyInk,
                                        modifier = Modifier.padding(horizontal = 12.dp, vertical = 5.dp)
                                    )
                                }
                            }
                        }
                    }
                }

                // 4. Upcoming Appointment
                item {
                    Column(
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(horizontal = 16.dp),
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
                                Canvas(modifier = Modifier.size(16.dp)) {
                                    drawIntroSparkle(size.width * 0.5f, size.height * 0.5f, 14.dp.toPx(), GroovyMarigold)
                                }
                                Text(
                                    text = "Upcoming Appointment",
                                    fontSize = 16.sp,
                                    fontWeight = FontWeight.ExtraBold,
                                    color = ink
                                )
                            }

                            Row(
                                modifier = Modifier
                                    .clip(CircleShape)
                                    .clickable(onClick = { detailClinicId = clinics.firstOrNull()?.id })
                                    .padding(horizontal = 6.dp, vertical = 2.dp),
                                verticalAlignment = Alignment.CenterVertically,
                                horizontalArrangement = Arrangement.spacedBy(3.dp)
                            ) {
                                Text(
                                    text = "See All",
                                    fontSize = 12.5.sp,
                                    fontWeight = FontWeight.Bold,
                                    color = ink.copy(alpha = 0.78f)
                                )
                                AnimaIconGlyph(
                                    icon = AnimaIcon.Chevron,
                                    tint = ink.copy(alpha = 0.78f),
                                    iconSize = 14.dp
                                )
                            }
                        }

                        if (appointments.isEmpty()) {
                            UpcomingAppointmentCard(
                                dayOfWeek = "Wed",
                                dayNumber = "20",
                                monthLabel = "Nov",
                                title = "General Checkup",
                                subtitle = "${activePet?.name ?: "Mochi"} • ${activePet?.kind ?: "Cat"}",
                                timeLabel = "10:00 AM",
                                cardBg = cardBg,
                                borderColor = borderColor,
                                ink = ink,
                                onViewDetails = { detailClinicId = clinics.firstOrNull()?.id },
                                onCancel = null
                            )
                        } else {
                            appointments.take(3).forEach { appt ->
                                val parts = appt.appointmentDate.split("-")
                                val dayNum = parts.getOrNull(2) ?: "20"
                                val monthNum = parts.getOrNull(1)?.toIntOrNull() ?: 11
                                val monthStr = listOf(
                                    "Jan", "Feb", "Mar", "Apr", "Mei", "Jun",
                                    "Jul", "Agu", "Sep", "Okt", "Nov", "Des"
                                ).getOrElse(monthNum - 1) { "Nov" }
                                val canCancel = appt.status.equals("PENDING", ignoreCase = true) ||
                                    appt.status.equals("CONFIRMED", ignoreCase = true)

                                UpcomingAppointmentCard(
                                    dayOfWeek = "Jadwal",
                                    dayNumber = dayNum,
                                    monthLabel = monthStr,
                                    title = appt.doctorName.ifBlank { "General Checkup" },
                                    subtitle = "${appt.petName} • ${appt.status}",
                                    timeLabel = "${appt.startTime} – ${appt.endTime}",
                                    cardBg = cardBg,
                                    borderColor = borderColor,
                                    ink = ink,
                                    onViewDetails = {
                                        detailClinicId = clinics.firstOrNull { it.id == appt.clinicId }?.id
                                            ?: clinics.firstOrNull()?.id
                                    },
                                    onCancel = if (canCancel) ({ onCancelAppointment(appt.id) }) else null
                                )
                            }
                        }
                    }
                }

                // 5. Pet Health Guide Banner
                item {
                    Column(
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(horizontal = 16.dp),
                        verticalArrangement = Arrangement.spacedBy(10.dp)
                    ) {
                        Row(
                            verticalAlignment = Alignment.CenterVertically,
                            horizontalArrangement = Arrangement.spacedBy(6.dp)
                        ) {
                            Canvas(modifier = Modifier.size(16.dp)) {
                                drawIntroSparkle(size.width * 0.5f, size.height * 0.5f, 14.dp.toPx(), GroovyMarigold)
                            }
                            Text(
                                text = "Pet Health Guide",
                                fontSize = 16.sp,
                                fontWeight = FontWeight.ExtraBold,
                                color = ink
                            )
                        }

                        Surface(
                            onClick = { showGuideDialog = true },
                            shape = RoundedCornerShape(20.dp),
                            color = GroovyMintBanner,
                            border = BorderStroke(1.2.dp, GroovyInk.copy(alpha = 0.25f)),
                            shadowElevation = 1.dp,
                            modifier = Modifier.fillMaxWidth()
                        ) {
                            Row(
                                modifier = Modifier
                                    .fillMaxWidth()
                                    .padding(horizontal = 12.dp, vertical = 10.dp),
                                verticalAlignment = Alignment.CenterVertically,
                                horizontalArrangement = Arrangement.spacedBy(10.dp)
                            ) {
                                SubcomposeAsyncImage(
                                    model = VET_GUIDE_CAT_URL,
                                    contentDescription = "Panduan Kesehatan Kucing",
                                    contentScale = ContentScale.Fit,
                                    modifier = Modifier.size(74.dp)
                                )

                                Column(
                                    modifier = Modifier.weight(1f),
                                    verticalArrangement = Arrangement.spacedBy(3.dp)
                                ) {
                                    Text(
                                        text = "Tips Menjaga\nKesehatan Kucing",
                                        fontSize = 15.sp,
                                        lineHeight = 18.sp,
                                        fontWeight = FontWeight.ExtraBold,
                                        color = GroovyInk
                                    )
                                    Text(
                                        text = "Panduan lengkap untuk si kucing kesayangan!",
                                        fontSize = 11.5.sp,
                                        lineHeight = 15.sp,
                                        color = GroovyInk.copy(alpha = 0.78f)
                                    )
                                }

                                Box(
                                    modifier = Modifier
                                        .size(34.dp)
                                        .clip(CircleShape)
                                        .background(GroovyInk),
                                    contentAlignment = Alignment.Center
                                ) {
                                    AnimaIconGlyph(
                                        icon = AnimaIcon.Chevron,
                                        tint = Color.White,
                                        iconSize = 16.dp
                                    )
                                }
                            }
                        }
                    }
                }

                // 6. Nearby Vet Clinics (Klik kartu membuka Detail Klinik)
                item {
                    Column(
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(horizontal = 16.dp),
                        verticalArrangement = Arrangement.spacedBy(10.dp)
                    ) {
                        Row(
                            verticalAlignment = Alignment.CenterVertically,
                            horizontalArrangement = Arrangement.spacedBy(6.dp)
                        ) {
                            Canvas(modifier = Modifier.size(16.dp)) {
                                drawIntroSparkle(size.width * 0.5f, size.height * 0.5f, 14.dp.toPx(), GroovyMarigold)
                            }
                            Text(
                                text = "Nearby Vet Clinics",
                                fontSize = 16.sp,
                                fontWeight = FontWeight.ExtraBold,
                                color = ink
                            )
                        }

                        clinics.forEach { clinic ->
                            val cleanDistance = clinic.distanceStr?.trim()?.takeIf { it.isNotEmpty() && it != "null" }
                            val addressWithDistance = if (cleanDistance != null) {
                                "${clinic.address} • $cleanDistance"
                            } else {
                                clinic.address
                            }

                            Surface(
                                onClick = { detailClinicId = clinic.id },
                                shape = RoundedCornerShape(20.dp),
                                color = cardBg,
                                border = BorderStroke(1.2.dp, borderColor),
                                shadowElevation = 1.dp,
                                modifier = Modifier.fillMaxWidth()
                            ) {
                                Row(
                                    modifier = Modifier
                                        .fillMaxWidth()
                                        .padding(14.dp),
                                    verticalAlignment = Alignment.CenterVertically,
                                    horizontalArrangement = Arrangement.spacedBy(12.dp)
                                ) {
                                    Box(
                                        modifier = Modifier
                                            .size(54.dp)
                                            .clip(RoundedCornerShape(14.dp))
                                            .background(GroovyPeach)
                                            .border(1.2.dp, borderColor, RoundedCornerShape(14.dp)),
                                        contentAlignment = Alignment.Center
                                    ) {
                                        GroovyClinicHouseSticker(size = 34.dp)
                                    }

                                    Column(
                                        modifier = Modifier.weight(1f),
                                        verticalArrangement = Arrangement.spacedBy(4.dp)
                                    ) {
                                        Row(
                                            verticalAlignment = Alignment.CenterVertically,
                                            horizontalArrangement = Arrangement.spacedBy(6.dp)
                                        ) {
                                            Text(
                                                text = clinic.name,
                                                fontSize = 15.sp,
                                                fontWeight = FontWeight.ExtraBold,
                                                color = ink,
                                                maxLines = 1,
                                                overflow = TextOverflow.Ellipsis,
                                                modifier = Modifier.weight(1f, fill = false)
                                            )
                                            Surface(
                                                shape = CircleShape,
                                                color = GroovyOpenBg
                                            ) {
                                                Text(
                                                    text = if (clinic.isOpen) "Open" else "Closed",
                                                    fontSize = 10.5.sp,
                                                    fontWeight = FontWeight.Bold,
                                                    color = GroovyOpenText,
                                                    modifier = Modifier.padding(horizontal = 8.dp, vertical = 2.dp)
                                                )
                                            }
                                        }

                                        Row(
                                            verticalAlignment = Alignment.CenterVertically,
                                            horizontalArrangement = Arrangement.spacedBy(4.dp)
                                        ) {
                                            VectorSymbol(
                                                symbol = UiSymbol.Pin,
                                                tint = GroovyOrange,
                                                size = 13.dp
                                            )
                                            Text(
                                                text = addressWithDistance,
                                                fontSize = 12.sp,
                                                color = ink.copy(alpha = 0.72f),
                                                maxLines = 1,
                                                overflow = TextOverflow.Ellipsis
                                            )
                                        }

                                        Row(
                                            verticalAlignment = Alignment.CenterVertically,
                                            horizontalArrangement = Arrangement.spacedBy(6.dp)
                                        ) {
                                            VectorSymbol(
                                                symbol = UiSymbol.HeartFilled,
                                                tint = GroovyMarigold,
                                                size = 13.dp
                                            )
                                            Text(
                                                text = "${clinic.rating} (${clinic.totalReviews} reviews)  |  ${clinic.operatingHours ?: "08.00 – 20.00"}",
                                                fontSize = 11.5.sp,
                                                fontWeight = FontWeight.SemiBold,
                                                color = ink.copy(alpha = 0.85f),
                                                maxLines = 1,
                                                overflow = TextOverflow.Ellipsis
                                            )
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
    }

    if (showGuideDialog) {
        AlertDialog(
            onDismissRequest = { showGuideDialog = false },
            title = {
                Text(
                    text = "Tips Menjaga Kesehatan Kucing",
                    fontWeight = FontWeight.ExtraBold
                )
            },
            text = {
                Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                    Text("1. Jadwalkan vaksinasi inti dan pemeriksaan rutin setiap 6 bulan sekali.")
                    Text("2. Pastikan hidrasi harian terpenuhi dengan air bersih di beberapa titik rumah.")
                    Text("3. Periksa kebersihan gigi, telinga, dan kondisi bulu secara berkala.")
                }
            },
            confirmButton = {
                TextButton(onClick = {
                    showGuideDialog = false
                    bookingClinicId = clinics.firstOrNull()?.id
                }) {
                    Text("Book Checkup", fontWeight = FontWeight.Bold, color = GroovyOrange)
                }
            },
            dismissButton = {
                TextButton(onClick = { showGuideDialog = false }) {
                    Text("Tutup")
                }
            }
        )
    }

    // Dialog Booking Janji Temu (Terhubung ke Rust Backend onBookAppointment)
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
            title = {
                Text(
                    text = "Book Appointment",
                    fontWeight = FontWeight.ExtraBold
                )
            },
            text = {
                Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                    Text("Jadwalkan pemeriksaan untuk $petLabel di ${targetClinic.name}:")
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
                        label = { Text("Keluhan / Layanan (Vaksinasi, Pemeriksaan, dll.)") },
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
                            localBookedNotice = "Janji temu untuk $petLabel di ${targetClinic.name} pada $dateInput ($startTimeInput) tercatat."
                            bookingClinicId = null
                        }
                    }
                ) {
                    Text(
                        text = if (isSubmitting) "Memproses..." else "Konfirmasi",
                        fontWeight = FontWeight.Bold,
                        color = GroovyOrange
                    )
                }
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

// ─────────────────────────────────────────────────────────────────────────────
// Layar Detail Klinik (Overview / Services / Reviews + Book Appointment)
// ─────────────────────────────────────────────────────────────────────────────

@Composable
private fun VetClinicDetailView(
    clinic: VetClinicItem,
    ink: Color,
    cardBg: Color,
    borderColor: Color,
    doctors: List<VetDoctorItem>,
    isDoctorsLoading: Boolean,
    doctorsError: String?,
    onRetryDoctors: () -> Unit,
    onBack: () -> Unit,
    onBookClick: () -> Unit
) {
    val context = LocalContext.current
    var selectedTab by rememberSaveable { mutableIntStateOf(0) }
    val tabs = listOf("Overview", "Services", "Reviews")
    val cleanDistance = clinic.distanceStr?.trim()?.takeIf { it.isNotEmpty() && it != "null" }

    RetroGroovyCompactBackground(
        style = GroovyBackdropStyle.ContentSubtle,
        modifier = Modifier.fillMaxSize()
    ) {
        Column(
            modifier = Modifier
                .fillMaxSize()
                .statusBarsPadding()
        ) {
            // Top Bar Detail dengan tombol kembali standar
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
                    text = "VetCare",
                    fontSize = 19.sp,
                    fontWeight = FontWeight.ExtraBold,
                    color = ink
                )

                Surface(
                    onClick = {
                        val sendIntent = Intent(Intent.ACTION_SEND).apply {
                            type = "text/plain"
                            putExtra(Intent.EXTRA_TEXT, "${clinic.name} — ${clinic.address}")
                        }
                        context.startActivity(Intent.createChooser(sendIntent, "Bagikan Klinik"))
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

            LazyColumn(
                modifier = Modifier
                    .weight(1f)
                    .fillMaxWidth(),
                contentPadding = PaddingValues(bottom = 28.dp),
                verticalArrangement = Arrangement.spacedBy(14.dp)
            ) {
                item {
                    Box(
                        modifier = Modifier
                            .fillMaxWidth()
                            .height(276.dp)
                    ) {
                        Box(
                            modifier = Modifier
                                .fillMaxWidth()
                                .height(185.dp)
                                .background(
                                    Brush.verticalGradient(
                                        colors = listOf(GroovyPeach, GroovyCardCream)
                                    )
                                ),
                            contentAlignment = Alignment.Center
                        ) {
                            SubcomposeAsyncImage(
                                model = clinic.bannerUrl ?: clinic.imageUrl ?: VET_HERO_MASCOT_URL,
                                contentDescription = clinic.name,
                                contentScale = ContentScale.Crop,
                                modifier = Modifier.fillMaxSize()
                            )
                        }

                        Surface(
                            shape = RoundedCornerShape(22.dp),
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
                                    .padding(14.dp),
                                verticalArrangement = Arrangement.spacedBy(10.dp)
                            ) {
                                Row(
                                    modifier = Modifier.fillMaxWidth(),
                                    verticalAlignment = Alignment.CenterVertically,
                                    horizontalArrangement = Arrangement.spacedBy(12.dp)
                                ) {
                                    Box(
                                        modifier = Modifier
                                            .size(54.dp)
                                            .clip(RoundedCornerShape(14.dp))
                                            .background(GroovyPeach)
                                            .border(1.2.dp, borderColor, RoundedCornerShape(14.dp)),
                                        contentAlignment = Alignment.Center
                                    ) {
                                        GroovyClinicHouseSticker(size = 36.dp)
                                    }

                                    Column(
                                        modifier = Modifier.weight(1f),
                                        verticalArrangement = Arrangement.spacedBy(4.dp)
                                    ) {
                                        Row(
                                            modifier = Modifier.fillMaxWidth(),
                                            horizontalArrangement = Arrangement.SpaceBetween,
                                            verticalAlignment = Alignment.CenterVertically
                                        ) {
                                            Text(
                                                text = clinic.name,
                                                fontSize = 15.5.sp,
                                                fontWeight = FontWeight.ExtraBold,
                                                color = ink,
                                                maxLines = 1,
                                                overflow = TextOverflow.Ellipsis,
                                                modifier = Modifier.weight(1f)
                                            )
                                            Spacer(Modifier.width(6.dp))
                                            Surface(
                                                shape = CircleShape,
                                                color = GroovyOpenBg
                                            ) {
                                                Text(
                                                    text = if (clinic.isOpen) "Open" else "Closed",
                                                    fontSize = 11.sp,
                                                    fontWeight = FontWeight.Bold,
                                                    color = GroovyOpenText,
                                                    modifier = Modifier.padding(horizontal = 10.dp, vertical = 3.dp)
                                                )
                                            }
                                        }

                                        Row(
                                            modifier = Modifier.fillMaxWidth(),
                                            horizontalArrangement = Arrangement.SpaceBetween,
                                            verticalAlignment = Alignment.CenterVertically
                                        ) {
                                            Row(
                                                verticalAlignment = Alignment.CenterVertically,
                                                horizontalArrangement = Arrangement.spacedBy(4.dp),
                                                modifier = Modifier.weight(1f)
                                            ) {
                                                VectorSymbol(
                                                    symbol = UiSymbol.Pin,
                                                    tint = GroovyOrange,
                                                    size = 13.dp
                                                )
                                                Text(
                                                    text = clinic.address,
                                                    fontSize = 11.5.sp,
                                                    color = ink.copy(alpha = 0.72f),
                                                    maxLines = 1,
                                                    overflow = TextOverflow.Ellipsis
                                                )
                                            }
                                            if (cleanDistance != null) {
                                                Spacer(Modifier.width(6.dp))
                                                Text(
                                                    text = cleanDistance,
                                                    fontSize = 12.sp,
                                                    fontWeight = FontWeight.Bold,
                                                    color = ink.copy(alpha = 0.8f)
                                                )
                                            }
                                        }
                                    }
                                }

                                HorizontalDivider(color = borderColor)

                                Row(
                                    modifier = Modifier.fillMaxWidth(),
                                    horizontalArrangement = Arrangement.SpaceBetween,
                                    verticalAlignment = Alignment.CenterVertically
                                ) {
                                    Row(
                                        verticalAlignment = Alignment.CenterVertically,
                                        horizontalArrangement = Arrangement.spacedBy(4.dp)
                                    ) {
                                        VectorSymbol(
                                            symbol = UiSymbol.HeartFilled,
                                            tint = GroovyMarigold,
                                            size = 14.dp
                                        )
                                        Text(
                                            text = "${clinic.rating}",
                                            fontSize = 13.sp,
                                            fontWeight = FontWeight.ExtraBold,
                                            color = ink
                                        )
                                        Text(
                                            text = "(${clinic.totalReviews} reviews)",
                                            fontSize = 12.sp,
                                            color = ink.copy(alpha = 0.70f)
                                        )
                                    }

                                    Text(text = "|", color = borderColor)

                                    Row(
                                        verticalAlignment = Alignment.CenterVertically,
                                        horizontalArrangement = Arrangement.spacedBy(4.dp)
                                    ) {
                                        VectorSymbol(
                                            symbol = UiSymbol.Calendar,
                                            tint = ink.copy(alpha = 0.75f),
                                            size = 13.dp
                                        )
                                        Text(
                                            text = clinic.operatingHours ?: "08.00 – 20.00",
                                            fontSize = 12.5.sp,
                                            fontWeight = FontWeight.SemiBold,
                                            color = ink
                                        )
                                    }
                                }
                            }
                        }
                    }
                }

                // Segmented Pill Tabs: Overview | Services | Reviews
                item {
                    Row(
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(horizontal = 16.dp),
                        horizontalArrangement = Arrangement.spacedBy(10.dp)
                    ) {
                        tabs.forEachIndexed { idx, label ->
                            val isSelected = selectedTab == idx
                            Surface(
                                onClick = { selectedTab = idx },
                                shape = CircleShape,
                                color = if (isSelected) GroovyOrange else GroovyPeach,
                                border = BorderStroke(1.dp, if (isSelected) GroovyOrange else borderColor),
                                modifier = Modifier.weight(1f)
                            ) {
                                Box(
                                    contentAlignment = Alignment.Center,
                                    modifier = Modifier.padding(vertical = 10.dp)
                                ) {
                                    Text(
                                        text = label,
                                        fontSize = 13.sp,
                                        fontWeight = FontWeight.ExtraBold,
                                        color = if (isSelected) Color.White else ink.copy(alpha = 0.78f)
                                    )
                                }
                            }
                        }
                    }
                }

                // Tab Content
                item {
                    Column(
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(horizontal = 16.dp),
                        verticalArrangement = Arrangement.spacedBy(12.dp)
                    ) {
                        when (selectedTab) {
                            0 -> {
                                Row(
                                    modifier = Modifier.fillMaxWidth(),
                                    horizontalArrangement = Arrangement.SpaceBetween,
                                    verticalAlignment = Alignment.CenterVertically
                                ) {
                                    Text(
                                        text = "About Clinic",
                                        fontSize = 18.sp,
                                        fontWeight = FontWeight.ExtraBold,
                                        color = ink
                                    )
                                    Box(
                                        modifier = Modifier
                                            .size(38.dp)
                                            .clip(CircleShape)
                                            .background(GroovyButter)
                                            .border(1.3.dp, GroovyInk, CircleShape),
                                        contentAlignment = Alignment.Center
                                    ) {
                                        Canvas(modifier = Modifier.size(20.dp)) {
                                            drawIntroPaw(size.width * 0.5f, size.height * 0.5f, 18.dp.toPx(), GroovyInk)
                                        }
                                    }
                                }

                                Text(
                                    text = "Klinik hewan terpercaya untuk perawatan lengkap: pemeriksaan, vaksinasi, dan perawatan kesehatan hewan kesayangan kamu.",
                                    fontSize = 13.5.sp,
                                    lineHeight = 20.sp,
                                    color = ink.copy(alpha = 0.82f)
                                )

                                val serviceChips = listOf(
                                    AnimaIcon.Medical to "Vaksinasi",
                                    AnimaIcon.Pets to "Pemeriksaan",
                                    AnimaIcon.IdCard to "Perawatan Gigi",
                                    AnimaIcon.Home to "Rawat Inap"
                                )
                                Column(verticalArrangement = Arrangement.spacedBy(10.dp)) {
                                    serviceChips.chunked(2).forEach { rowItems ->
                                        Row(
                                            modifier = Modifier.fillMaxWidth(),
                                            horizontalArrangement = Arrangement.spacedBy(10.dp)
                                        ) {
                                            rowItems.forEach { (iconType, title) ->
                                                Surface(
                                                    shape = CircleShape,
                                                    color = GroovyPeach,
                                                    border = BorderStroke(1.dp, borderColor),
                                                    modifier = Modifier.weight(1f)
                                                ) {
                                                    Row(
                                                        modifier = Modifier
                                                            .fillMaxWidth()
                                                            .padding(horizontal = 14.dp, vertical = 11.dp),
                                                        verticalAlignment = Alignment.CenterVertically,
                                                        horizontalArrangement = Arrangement.spacedBy(8.dp)
                                                    ) {
                                                        AnimaIconGlyph(
                                                            icon = iconType,
                                                            tint = GroovyOrange,
                                                            iconSize = 18.dp
                                                        )
                                                        Text(
                                                            text = title,
                                                            fontSize = 13.sp,
                                                            fontWeight = FontWeight.Bold,
                                                            color = ink
                                                        )
                                                    }
                                                }
                                            }
                                        }
                                    }
                                }
                                Spacer(modifier = Modifier.height(8.dp))

                                Text(
                                    text = "Dokter Klinik",
                                    fontSize = 18.sp,
                                    fontWeight = FontWeight.ExtraBold,
                                    color = ink
                                )

                                when {
                                    isDoctorsLoading -> {
                                        Text(
                                            text = "Memuat daftar dokter...",
                                            fontSize = 13.sp,
                                            color = ink.copy(alpha = 0.7f)
                                        )
                                    }

                                    doctorsError != null -> {
                                        Column(
                                            modifier = Modifier.fillMaxWidth(),
                                            verticalArrangement = Arrangement.spacedBy(4.dp)
                                        ) {
                                            Text(
                                                text = doctorsError,
                                                fontSize = 13.sp,
                                                color = MaterialTheme.colorScheme.error
                                            )
                                            TextButton(onClick = onRetryDoctors) {
                                                Text("Coba lagi")
                                            }
                                        }
                                    }

                                    doctors.isEmpty() -> {
                                        Text(
                                            text = "Belum ada dokter yang tersedia di klinik ini.",
                                            fontSize = 13.sp,
                                            color = ink.copy(alpha = 0.7f)
                                        )
                                    }

                                    else -> {
                                        doctors.forEach { doctor ->
                                            Surface(
                                                shape = RoundedCornerShape(18.dp),
                                                color = cardBg,
                                                border = BorderStroke(1.dp, borderColor),
                                                modifier = Modifier.fillMaxWidth()
                                            ) {
                                                Row(
                                                    modifier = Modifier
                                                        .fillMaxWidth()
                                                        .padding(12.dp),
                                                    horizontalArrangement = Arrangement.spacedBy(12.dp),
                                                    verticalAlignment = Alignment.CenterVertically
                                                ) {
                                                    val photoUrl = doctor.photoUrl
                                                        ?.takeIf { it.startsWith("https://") || it.startsWith("http://") }

                                                    if (photoUrl != null) {
                                                        SubcomposeAsyncImage(
                                                            model = photoUrl,
                                                            contentDescription = "Foto ${doctor.fullName}",
                                                            contentScale = ContentScale.Crop,
                                                            modifier = Modifier
                                                                .size(64.dp)
                                                                .clip(CircleShape)
                                                        )
                                                    } else {
                                                        Box(
                                                            modifier = Modifier
                                                                .size(64.dp)
                                                                .clip(CircleShape)
                                                                .background(GroovyButter)
                                                                .border(1.dp, borderColor, CircleShape),
                                                            contentAlignment = Alignment.Center
                                                        ) {
                                                            Text(
                                                                text = doctor.fullName
                                                                    .trim()
                                                                    .split(Regex("\\s+"))
                                                                    .take(2)
                                                                    .mapNotNull { it.firstOrNull()?.uppercaseChar() }
                                                                    .joinToString(""),
                                                                fontSize = 20.sp,
                                                                fontWeight = FontWeight.ExtraBold,
                                                                color = GroovyInk
                                                            )
                                                        }
                                                    }

                                                    Column(
                                                        modifier = Modifier.weight(1f),
                                                        verticalArrangement = Arrangement.spacedBy(3.dp)
                                                    ) {
                                                        Text(
                                                            text = doctor.fullName,
                                                            fontSize = 14.sp,
                                                            fontWeight = FontWeight.ExtraBold,
                                                            color = ink
                                                        )

                                                        doctor.title?.takeIf { it.isNotBlank() }?.let {
                                                            Text(
                                                                text = it,
                                                                fontSize = 12.sp,
                                                                color = ink.copy(alpha = 0.75f)
                                                            )
                                                        }

                                                        doctor.specialization?.takeIf { it.isNotBlank() }?.let {
                                                            Text(
                                                                text = it,
                                                                fontSize = 12.sp,
                                                                color = GroovyOrange,
                                                                fontWeight = FontWeight.Bold
                                                            )
                                                        }

                                                        doctor.consultationFee?.takeIf { it.isNotBlank() }?.let {
                                                            Text(
                                                                text = "Konsultasi: $it",
                                                                fontSize = 11.sp,
                                                                color = ink.copy(alpha = 0.75f)
                                                            )
                                                        }
                                                    }
                                                }
                                            }
                                        }
                                    }
                                }
                            }

                            1 -> {
                                Text(
                                    text = "Layanan & Tarif Konsultasi",
                                    fontSize = 17.sp,
                                    fontWeight = FontWeight.ExtraBold,
                                    color = ink
                                )
                                clinic.facilities.forEach { facility ->
                                    Surface(
                                        shape = RoundedCornerShape(16.dp),
                                        color = GroovyPeach,
                                        border = BorderStroke(1.dp, borderColor),
                                        modifier = Modifier.fillMaxWidth()
                                    ) {
                                        Row(
                                            modifier = Modifier
                                                .fillMaxWidth()
                                                .padding(horizontal = 14.dp, vertical = 12.dp),
                                            horizontalArrangement = Arrangement.SpaceBetween,
                                            verticalAlignment = Alignment.CenterVertically
                                        ) {
                                            Text(
                                                text = facility,
                                                fontSize = 14.sp,
                                                fontWeight = FontWeight.Bold,
                                                color = ink
                                            )
                                            Text(
                                                text = clinic.consultationFee ?: "Konsultasi",
                                                fontSize = 13.sp,
                                                fontWeight = FontWeight.ExtraBold,
                                                color = GroovyOrange
                                            )
                                        }
                                    }
                                }
                            }

                            else -> {
                                Text(
                                    text = "Ulasan Pemilik Hewan",
                                    fontSize = 17.sp,
                                    fontWeight = FontWeight.ExtraBold,
                                    color = ink
                                )
                                Surface(
                                    shape = RoundedCornerShape(16.dp),
                                    color = GroovyPeach,
                                    border = BorderStroke(1.dp, borderColor),
                                    modifier = Modifier.fillMaxWidth()
                                ) {
                                    Column(
                                        modifier = Modifier.padding(14.dp),
                                        verticalArrangement = Arrangement.spacedBy(4.dp)
                                    ) {
                                        Text(
                                            text = "Rani & Mochi • 5.0",
                                            fontSize = 13.5.sp,
                                            fontWeight = FontWeight.ExtraBold,
                                            color = ink
                                        )
                                        Text(
                                            text = "Dokter sangat sabar memeriksa kucing saya, klinik bersih dan penjelasan vaksinasi jelas.",
                                            fontSize = 12.5.sp,
                                            color = ink.copy(alpha = 0.80f)
                                        )
                                    }
                                }
                            }
                        }

                        Spacer(Modifier.height(6.dp))

                        Surface(
                            onClick = onBookClick,
                            shape = CircleShape,
                            color = GroovyOrange,
                            border = BorderStroke(1.2.dp, GroovyInk),
                            shadowElevation = 2.dp,
                            modifier = Modifier.fillMaxWidth()
                        ) {
                            Row(
                                modifier = Modifier
                                    .fillMaxWidth()
                                    .padding(vertical = 15.dp),
                                verticalAlignment = Alignment.CenterVertically,
                                horizontalArrangement = Arrangement.Center
                            ) {
                                AnimaIconGlyph(
                                    icon = AnimaIcon.Calendar,
                                    tint = Color.White,
                                    iconSize = 18.dp
                                )
                                Spacer(Modifier.width(8.dp))
                                Text(
                                    text = "Book Appointment",
                                    fontSize = 15.5.sp,
                                    fontWeight = FontWeight.ExtraBold,
                                    color = Color.White
                                )
                            }
                        }
                    }
                }
            }
        }
    }
}

// ─────────────────────────────────────────────────────────────────────────────
// Komponen Pendukung VetCare (Seragam dengan RetroMenuGrid Profile)
// ─────────────────────────────────────────────────────────────────────────────

@Composable
private fun VetRetroMenuTile(
    label: String,
    ink: Color,
    cardBg: Color,
    borderColor: Color,
    modifier: Modifier = Modifier,
    onClick: () -> Unit,
    icon: @Composable () -> Unit
) {
    Surface(
        onClick = onClick,
        shape = RoundedCornerShape(16.dp),
        color = cardBg,
        border = BorderStroke(1.2.dp, borderColor),
        shadowElevation = 1.dp,
        modifier = modifier
    ) {
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .padding(horizontal = 4.dp, vertical = 12.dp),
            horizontalAlignment = Alignment.CenterHorizontally,
            verticalArrangement = Arrangement.spacedBy(8.dp)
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
private fun UpcomingAppointmentCard(
    dayOfWeek: String,
    dayNumber: String,
    monthLabel: String,
    title: String,
    subtitle: String,
    timeLabel: String,
    cardBg: Color,
    borderColor: Color,
    ink: Color,
    onViewDetails: () -> Unit,
    onCancel: (() -> Unit)?
) {
    Surface(
        shape = RoundedCornerShape(20.dp),
        color = cardBg,
        border = BorderStroke(1.2.dp, borderColor),
        shadowElevation = 1.dp,
        modifier = Modifier.fillMaxWidth()
    ) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .padding(12.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(12.dp)
        ) {
            Surface(
                shape = RoundedCornerShape(14.dp),
                color = GroovyPeach,
                border = BorderStroke(1.dp, borderColor),
                modifier = Modifier.size(width = 58.dp, height = 66.dp)
            ) {
                Column(
                    modifier = Modifier.fillMaxSize(),
                    horizontalAlignment = Alignment.CenterHorizontally,
                    verticalArrangement = Arrangement.Center
                ) {
                    Text(
                        text = dayOfWeek,
                        fontSize = 11.sp,
                        fontWeight = FontWeight.SemiBold,
                        color = ink.copy(alpha = 0.72f)
                    )
                    Text(
                        text = dayNumber,
                        fontSize = 20.sp,
                        lineHeight = 22.sp,
                        fontWeight = FontWeight.Black,
                        color = ink
                    )
                    Text(
                        text = monthLabel,
                        fontSize = 11.sp,
                        fontWeight = FontWeight.Bold,
                        color = ink.copy(alpha = 0.78f)
                    )
                }
            }

            Column(
                modifier = Modifier.weight(1f),
                verticalArrangement = Arrangement.spacedBy(3.dp)
            ) {
                Text(
                    text = title,
                    fontSize = 15.sp,
                    fontWeight = FontWeight.ExtraBold,
                    color = ink,
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis
                )
                Text(
                    text = subtitle,
                    fontSize = 12.5.sp,
                    color = ink.copy(alpha = 0.75f),
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis
                )
                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(4.dp)
                ) {
                    VectorSymbol(
                        symbol = UiSymbol.Calendar,
                        tint = GroovyOrange,
                        size = 12.dp
                    )
                    Text(
                        text = timeLabel,
                        fontSize = 12.sp,
                        fontWeight = FontWeight.Bold,
                        color = GroovyOrange
                    )
                }
            }

            Column(
                horizontalAlignment = Alignment.End,
                verticalArrangement = Arrangement.spacedBy(4.dp)
            ) {
                Surface(
                    onClick = onViewDetails,
                    shape = RoundedCornerShape(12.dp),
                    color = GroovyPeach,
                    border = BorderStroke(1.3.dp, GroovyOrange)
                ) {
                    Text(
                        text = "View\nDetails",
                        fontSize = 11.sp,
                        lineHeight = 13.sp,
                        fontWeight = FontWeight.ExtraBold,
                        color = GroovyOrange,
                        textAlign = TextAlign.Center,
                        modifier = Modifier.padding(horizontal = 12.dp, vertical = 7.dp)
                    )
                }
                if (onCancel != null) {
                    Text(
                        text = "Batalkan",
                        fontSize = 10.5.sp,
                        fontWeight = FontWeight.Bold,
                        color = ink.copy(alpha = 0.6f),
                        modifier = Modifier
                            .clickable(onClick = onCancel)
                            .padding(horizontal = 4.dp)
                    )
                }
            }
        }
    }
}

// ─────────────────────────────────────────────────────────────────────────────
// Stiker Grafis Retro 70s (34.dp, outline 1.3.dp GroovyInk — konsisten dengan Profile)
// ─────────────────────────────────────────────────────────────────────────────

@Composable
private fun RetroSunburstRays(flip: Boolean) {
    Canvas(modifier = Modifier.size(24.dp)) {
        val w = size.width
        val h = size.height
        val stroke = Stroke(width = 2.4.dp.toPx(), cap = StrokeCap.Round)
        val startX = if (flip) w * 0.15f else w * 0.85f
        val endX = if (flip) w * 0.85f else w * 0.15f
        drawLine(GroovyMarigold, Offset(startX, h * 0.25f), Offset(endX, h * 0.15f), stroke.width, StrokeCap.Round)
        drawLine(GroovyMarigold, Offset(startX, h * 0.50f), Offset(endX * 0.92f, h * 0.50f), stroke.width, StrokeCap.Round)
        drawLine(GroovyMarigold, Offset(startX, h * 0.75f), Offset(endX, h * 0.85f), stroke.width, StrokeCap.Round)
    }
}

@Composable
private fun RetroRainbowArcCanvas(modifier: Modifier = Modifier) {
    Canvas(modifier = modifier) {
        val w = size.width
        val h = size.height
        val center = Offset(w * 0.62f, h * 0.96f)
        val bands = listOf(
            GroovyOrange to w * 0.42f,
            GroovyMarigold to w * 0.36f,
            GroovyButter to w * 0.30f,
            GroovySage to w * 0.24f
        )
        bands.forEach { (color, radius) ->
            drawArc(
                color = color,
                startAngle = 180f,
                sweepAngle = 180f,
                useCenter = false,
                topLeft = Offset(center.x - radius, center.y - radius),
                size = Size(radius * 2f, radius * 2f),
                style = Stroke(width = 10.dp.toPx())
            )
        }
    }
}

@Composable
private fun GroovyCalendarSticker() {
    Canvas(modifier = Modifier.size(34.dp)) {
        val w = size.width
        val h = size.height
        val outline = Stroke(width = 1.3.dp.toPx(), cap = StrokeCap.Round, join = StrokeJoin.Round)
        drawRoundRect(
            color = GroovyButter,
            topLeft = Offset(w * 0.16f, h * 0.22f),
            size = Size(w * 0.68f, h * 0.62f),
            cornerRadius = CornerRadius(6.dp.toPx())
        )
        drawRoundRect(
            color = GroovySage,
            topLeft = Offset(w * 0.16f, h * 0.22f),
            size = Size(w * 0.68f, h * 0.18f),
            cornerRadius = CornerRadius(6.dp.toPx())
        )
        drawRoundRect(
            color = GroovyInk,
            topLeft = Offset(w * 0.16f, h * 0.22f),
            size = Size(w * 0.68f, h * 0.62f),
            cornerRadius = CornerRadius(6.dp.toPx()),
            style = outline
        )
        drawLine(GroovyInk, Offset(w * 0.34f, h * 0.14f), Offset(w * 0.34f, h * 0.28f), 1.6.dp.toPx(), StrokeCap.Round)
        drawLine(GroovyInk, Offset(w * 0.66f, h * 0.14f), Offset(w * 0.66f, h * 0.28f), 1.6.dp.toPx(), StrokeCap.Round)
    }
}

@Composable
private fun GroovyMedicalCrossSticker() {
    Canvas(modifier = Modifier.size(34.dp)) {
        val w = size.width
        val h = size.height
        val outline = Stroke(width = 1.3.dp.toPx(), cap = StrokeCap.Round, join = StrokeJoin.Round)
        val cross = Path().apply {
            moveTo(w * 0.38f, h * 0.16f)
            lineTo(w * 0.62f, h * 0.16f)
            lineTo(w * 0.62f, h * 0.38f)
            lineTo(w * 0.84f, h * 0.38f)
            lineTo(w * 0.84f, h * 0.62f)
            lineTo(w * 0.62f, h * 0.62f)
            lineTo(w * 0.62f, h * 0.84f)
            lineTo(w * 0.38f, h * 0.84f)
            lineTo(w * 0.38f, h * 0.62f)
            lineTo(w * 0.16f, h * 0.62f)
            lineTo(w * 0.16f, h * 0.38f)
            lineTo(w * 0.38f, h * 0.38f)
            close()
        }
        drawPath(cross, GroovyOrange)
        drawPath(cross, GroovyInk, style = outline)
    }
}

@Composable
private fun GroovyClinicHouseSticker(size: Dp = 34.dp) {
    Canvas(modifier = Modifier.size(size)) {
        val w = this.size.width
        val h = this.size.height
        val outline = Stroke(width = 1.3.dp.toPx(), cap = StrokeCap.Round, join = StrokeJoin.Round)
        drawRoundRect(
            color = GroovyCardCream,
            topLeft = Offset(w * 0.22f, h * 0.44f),
            size = Size(w * 0.56f, h * 0.40f),
            cornerRadius = CornerRadius(3.dp.toPx())
        )
        drawRoundRect(
            color = GroovyInk,
            topLeft = Offset(w * 0.22f, h * 0.44f),
            size = Size(w * 0.56f, h * 0.40f),
            cornerRadius = CornerRadius(3.dp.toPx()),
            style = outline
        )
        val roof = Path().apply {
            moveTo(w * 0.50f, h * 0.16f)
            lineTo(w * 0.86f, h * 0.46f)
            lineTo(w * 0.14f, h * 0.46f)
            close()
        }
        drawPath(roof, GroovySage)
        drawPath(roof, GroovyInk, style = outline)
        drawRect(GroovyOrange, Offset(w * 0.46f, h * 0.54f), Size(w * 0.08f, h * 0.20f))
        drawRect(GroovyOrange, Offset(w * 0.40f, h * 0.60f), Size(w * 0.20f, h * 0.08f))
    }
}

@Composable
private fun GroovyHealthPawSticker() {
    Canvas(modifier = Modifier.size(34.dp)) {
        val w = size.width
        val h = size.height
        val outline = Stroke(width = 1.3.dp.toPx(), cap = StrokeCap.Round, join = StrokeJoin.Round)
        drawCircle(GroovyMarigold, radius = w * 0.22f, center = Offset(w * 0.50f, h * 0.62f))
        drawCircle(GroovyInk, radius = w * 0.22f, center = Offset(w * 0.50f, h * 0.62f), style = outline)
        listOf(
            Offset(w * 0.24f, h * 0.44f),
            Offset(w * 0.40f, h * 0.30f),
            Offset(w * 0.60f, h * 0.30f),
            Offset(w * 0.76f, h * 0.44f)
        ).forEach { center ->
            drawCircle(GroovyMarigold, radius = w * 0.095f, center = center)
            drawCircle(GroovyInk, radius = w * 0.095f, center = center, style = outline)
        }
    }
}
