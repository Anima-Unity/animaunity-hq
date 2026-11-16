package com.example.animaunity_android_rust.feature.vetcare.components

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
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.offset
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.font.FontStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.animaunity_android_rust.VetClinicItem
import com.example.animaunity_android_rust.app.shell.components.GlobalHeader
import com.example.animaunity_android_rust.core.designsystem.components.AnimaCard
import com.example.animaunity_android_rust.core.designsystem.components.MascotRemoteImage
import com.example.animaunity_android_rust.core.designsystem.components.UiSymbol
import com.example.animaunity_android_rust.core.designsystem.components.VectorSymbol
import com.example.animaunity_android_rust.core.designsystem.components.PetPortraitPlaceholder
import com.example.animaunity_android_rust.core.designsystem.illustrations.drawIntroHeart
import com.example.animaunity_android_rust.core.designsystem.illustrations.drawIntroPaw
import com.example.animaunity_android_rust.core.designsystem.theme.AccentLavender
import com.example.animaunity_android_rust.core.designsystem.theme.AccentPink
import com.example.animaunity_android_rust.core.designsystem.theme.AquaTop
import com.example.animaunity_android_rust.core.designsystem.theme.BrandGreen
import com.example.animaunity_android_rust.core.designsystem.theme.ForestGreen
import com.example.animaunity_android_rust.core.designsystem.theme.InkGreen
import com.example.animaunity_android_rust.core.designsystem.theme.Mint
import com.example.animaunity_android_rust.core.designsystem.theme.SuccessGreen
import com.example.animaunity_android_rust.core.model.PetUi

private const val VETCARE_MASCOT_URL =
    "https://i.supaimg.com/bffacf42-0e07-4b00-af45-123648e402b8/06c7dcad-8b61-4806-9fcc-a4e8194eda7a.png"

@Composable
internal fun VetCareHero(
    userName: String,
    userAvatarUrl: String?,
    onNotifications: () -> Unit,
    onSettings: () -> Unit,
    modifier: Modifier = Modifier
) {
    Box(
        modifier = modifier
            .fillMaxWidth()
            .height(236.dp)
            .background(
                Brush.verticalGradient(
                    colors = listOf(
                        Mint.copy(alpha = 0.72f),
                        AquaTop.copy(alpha = 0.45f),
                        Mint.copy(alpha = 0.85f)
                    )
                )
            )
    ) {
        Canvas(modifier = Modifier.fillMaxSize()) {
            drawCircle(
                color = BrandGreen.copy(alpha = 0.08f),
                radius = size.width * 0.35f,
                center = Offset(size.width * 0.85f, size.height * 0.56f)
            )
            // Tanda + medis tipis di latar belakang hero
            val p1 = Offset(size.width * 0.50f, size.height * 0.30f)
            drawRect(BrandGreen.copy(alpha = 0.14f), Offset(p1.x - 2.dp.toPx(), p1.y - 7.dp.toPx()), androidx.compose.ui.geometry.Size(4.dp.toPx(), 14.dp.toPx()))
            drawRect(BrandGreen.copy(alpha = 0.14f), Offset(p1.x - 7.dp.toPx(), p1.y - 2.dp.toPx()), androidx.compose.ui.geometry.Size(14.dp.toPx(), 4.dp.toPx()))

            val p2 = Offset(size.width * 0.91f, size.height * 0.54f)
            drawRect(BrandGreen.copy(alpha = 0.16f), Offset(p2.x - 2.5.dp.toPx(), p2.y - 8.dp.toPx()), androidx.compose.ui.geometry.Size(5.dp.toPx(), 16.dp.toPx()))
            drawRect(BrandGreen.copy(alpha = 0.16f), Offset(p2.x - 8.dp.toPx(), p2.y - 2.5.dp.toPx()), androidx.compose.ui.geometry.Size(16.dp.toPx(), 5.dp.toPx()))

            drawOval(
                color = BrandGreen.copy(alpha = 0.18f),
                topLeft = Offset(size.width * 0.44f, size.height * 0.72f),
                size = androidx.compose.ui.geometry.Size(size.width * 0.60f, size.height * 0.32f)
            )
        }

        Column(
            modifier = Modifier
                .fillMaxSize()
                .statusBarsPadding()
                .padding(horizontal = 16.dp)
                .padding(top = 4.dp)
        ) {
            GlobalHeader(
                userName = userName,
                userAvatarUrl = userAvatarUrl,
                onNotifications = onNotifications,
                showProfileAvatar = false,
                onSettings = onSettings
            )

            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .weight(1f)
            ) {
                Column(
                    modifier = Modifier
                        .align(Alignment.TopStart)
                        .padding(top = 10.dp, end = 148.dp),
                    verticalArrangement = Arrangement.spacedBy(6.dp)
                ) {
                    Row(
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.spacedBy(6.dp)
                    ) {
                        Text(
                            text = "Vet Care",
                            fontSize = 27.sp,
                            lineHeight = 30.sp,
                            fontWeight = FontWeight.ExtraBold,
                            fontStyle = FontStyle.Italic,
                            letterSpacing = (-0.4).sp,
                            color = InkGreen
                        )
                        Canvas(modifier = Modifier.size(20.dp)) {
                            drawIntroHeart(
                                cx = size.width / 2f,
                                cy = size.height / 2f,
                                s = size.minDimension,
                                color = AccentPink
                            )
                        }
                    }

                    Text(
                        text = "Jadwal dokter hewan, vaksinasi,\ndan layanan klinik terdekat.",
                        fontSize = 11.5.sp,
                        lineHeight = 15.5.sp,
                        fontWeight = FontWeight.Medium,
                        color = InkGreen.copy(alpha = 0.85f)
                    )
                }

                MascotRemoteImage(
                    url = VETCARE_MASCOT_URL,
                    contentDescription = "Maskot dokter hewan AnimaUnity",
                    alignment = Alignment.BottomEnd,
                    contentScale = ContentScale.Fit,
                    modifier = Modifier
                        .align(Alignment.BottomEnd)
                        .padding(bottom = 14.dp)
                        .size(width = 154.dp, height = 148.dp)
                ) {
                    VetDoctorCatMascot(modifier = Modifier.fillMaxSize())
                }
            }
        }
    }
}

@Composable
internal fun VetPatientsCard(
    pets: List<PetUi>,
    activePetId: String?,
    onSelectPet: (String) -> Unit,
    onOpenPets: () -> Unit,
    modifier: Modifier = Modifier
) {
    val scheme = MaterialTheme.colorScheme

    AnimaCard(modifier = modifier) {
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .padding(vertical = 12.dp),
            verticalArrangement = Arrangement.spacedBy(10.dp)
        ) {
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(horizontal = 14.dp),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(6.dp)
                ) {
                    Canvas(modifier = Modifier.size(16.dp)) {
                        drawIntroPaw(size.width / 2f, size.height / 2f, size.minDimension, InkGreen)
                    }
                    Text(
                        text = "Pasien Hewan",
                        fontSize = 14.sp,
                        fontWeight = FontWeight.Bold,
                        color = InkGreen
                    )
                }

                Row(
                    modifier = Modifier
                        .clip(CircleShape)
                        .clickable(role = Role.Button, onClick = onOpenPets)
                        .padding(horizontal = 6.dp, vertical = 2.dp),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(3.dp)
                ) {
                    Text(
                        text = "Kelola",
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

            LazyRow(
                contentPadding = PaddingValues(horizontal = 14.dp),
                horizontalArrangement = Arrangement.spacedBy(10.dp)
            ) {
                items(pets, key = { it.id }) { pet ->
                    val selected = pet.id == activePetId
                    Box {
                        Surface(
                            onClick = { onSelectPet(pet.id) },
                            shape = RoundedCornerShape(14.dp),
                            color = if (selected) Mint else scheme.surfaceVariant.copy(alpha = 0.35f),
                            border = BorderStroke(
                                width = if (selected) 1.5.dp else 1.dp,
                                color = if (selected) BrandGreen else scheme.outline.copy(alpha = 0.5f)
                            ),
                            modifier = Modifier
                                .width(124.dp)
                                .height(56.dp)
                        ) {
                            Row(
                                modifier = Modifier
                                    .fillMaxSize()
                                    .padding(horizontal = 8.dp),
                                verticalAlignment = Alignment.CenterVertically,
                                horizontalArrangement = Arrangement.spacedBy(8.dp)
                            ) {
                                Box(
                                    modifier = Modifier
                                        .size(38.dp)
                                        .clip(CircleShape)
                                        .border(1.5.dp, pet.accent.copy(alpha = 0.8f), CircleShape)
                                ) {
                                    PetPortraitPlaceholder(
                                        kind = pet.kind,
                                        accent = pet.accent,
                                        modifier = Modifier.fillMaxSize()
                                    )
                                }

                                Column(
                                    modifier = Modifier.weight(1f),
                                    verticalArrangement = Arrangement.spacedBy(1.dp)
                                ) {
                                    Text(
                                        text = pet.name,
                                        fontSize = 12.sp,
                                        fontWeight = FontWeight.Bold,
                                        color = InkGreen,
                                        maxLines = 1,
                                        overflow = TextOverflow.Ellipsis
                                    )
                                    Text(
                                        text = "(${pet.kind})",
                                        fontSize = 10.sp,
                                        color = scheme.onSurfaceVariant,
                                        maxLines = 1,
                                        overflow = TextOverflow.Ellipsis
                                    )
                                }
                            }
                        }

                        if (selected) {
                            Box(
                                modifier = Modifier
                                    .align(Alignment.TopEnd)
                                    .offset(x = 4.dp, y = (-4).dp)
                                    .size(18.dp)
                                    .clip(CircleShape)
                                    .background(ForestGreen)
                                    .border(1.5.dp, Color.White, CircleShape),
                                contentAlignment = Alignment.Center
                            ) {
                                VectorSymbol(
                                    symbol = UiSymbol.Check,
                                    tint = Color.White,
                                    size = 10.dp
                                )
                            }
                        }
                    }
                }
            }
        }
    }
}

private data class VetServiceOption(
    val title: String,
    val subtitle: String,
    val circleTint: Color,
    val iconTint: Color
)

private val VetServiceOptions = listOf(
    VetServiceOption("Konsultasi", "Pemeriksaan Umum", AccentPink.copy(alpha = 0.25f), InkGreen),
    VetServiceOption("Vaksinasi", "Jadwal Imunisasi", Mint, InkGreen),
    VetServiceOption("Rekam Medis", "Riwayat Klinis", AccentLavender.copy(alpha = 0.30f), InkGreen)
)

@Composable
internal fun VetServicesSection(
    onServiceClick: () -> Unit,
    modifier: Modifier = Modifier
) {
    val scheme = MaterialTheme.colorScheme

    Column(
        modifier = modifier.fillMaxWidth(),
        verticalArrangement = Arrangement.spacedBy(10.dp)
    ) {
        Row(
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(7.dp)
        ) {
            StethoscopeGlyph(tint = InkGreen, size = 18.dp)
            Text(
                text = "Layanan Vet Care",
                fontSize = 15.sp,
                fontWeight = FontWeight.Bold,
                color = InkGreen
            )
        }

        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.spacedBy(10.dp)
        ) {
            VetServiceOptions.forEachIndexed { index, item ->
                AnimaCard(
                    modifier = Modifier.weight(1f),
                    onClick = onServiceClick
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
                                .size(48.dp)
                                .clip(CircleShape)
                                .background(item.circleTint),
                            contentAlignment = Alignment.Center
                        ) {
                            VetServiceGlyph(
                                index = index,
                                tint = item.iconTint,
                                size = 22.dp
                            )
                        }

                        Row(
                            verticalAlignment = Alignment.CenterVertically,
                            horizontalArrangement = Arrangement.spacedBy(2.dp)
                        ) {
                            Text(
                                text = item.title,
                                fontSize = 11.5.sp,
                                fontWeight = FontWeight.Bold,
                                color = InkGreen,
                                maxLines = 1,
                                overflow = TextOverflow.Ellipsis
                            )
                            VectorSymbol(
                                symbol = UiSymbol.ChevronRight,
                                tint = InkGreen,
                                size = 12.dp
                            )
                        }

                        Text(
                            text = item.subtitle,
                            fontSize = 9.5.sp,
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
}

@Composable
internal fun VetClinicCard(
    clinic: VetClinicItem,
    variantIndex: Int,
    onBookClick: () -> Unit,
    modifier: Modifier = Modifier
) {
    val scheme = MaterialTheme.colorScheme
    val doctorDisplay = buildString {
        append(clinic.doctorInCharge)
        if (clinic.doctorTitle.isNotBlank()) {
            append(", ")
            append(clinic.doctorTitle)
        }
    }
    val distanceLabel = clinic.distanceStr ?: clinic.city
    val hoursLabel = clinic.operatingHours
        ?: if (clinic.isEmergency24h) "24 Jam (UGD Hewan)" else "08.00 – 21.00"

    AnimaCard(
        modifier = modifier.fillMaxWidth(),
        onClick = onBookClick
    ) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .padding(10.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(10.dp)
        ) {
            ClinicBuildingIllustration(
                variant = variantIndex,
                modifier = Modifier
                    .size(width = 86.dp, height = 74.dp)
                    .clip(RoundedCornerShape(12.dp))
                    .border(1.dp, scheme.outline.copy(alpha = 0.45f), RoundedCornerShape(12.dp))
            )

            Column(
                modifier = Modifier.weight(1f),
                verticalArrangement = Arrangement.spacedBy(4.dp)
            ) {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.Top
                ) {
                    Text(
                        text = clinic.name,
                        fontSize = 13.5.sp,
                        fontWeight = FontWeight.Bold,
                        color = InkGreen,
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis,
                        modifier = Modifier
                            .weight(1f)
                            .padding(end = 6.dp)
                    )

                    Row(
                        modifier = Modifier
                            .clip(CircleShape)
                            .background(
                                if (clinic.isOpen) Mint else scheme.surfaceVariant
                            )
                            .padding(horizontal = 8.dp, vertical = 2.5.dp),
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.spacedBy(4.dp)
                    ) {
                        Box(
                            modifier = Modifier
                                .size(6.dp)
                                .clip(CircleShape)
                                .background(
                                    if (clinic.isOpen) SuccessGreen else scheme.onSurfaceVariant
                                )
                        )
                        Text(
                            text = if (clinic.isOpen) "Buka" else "Tutup",
                            fontSize = 9.5.sp,
                            fontWeight = FontWeight.SemiBold,
                            color = if (clinic.isOpen) ForestGreen else scheme.onSurfaceVariant
                        )
                    }
                }

                Text(
                    text = "$doctorDisplay • $distanceLabel",
                    fontSize = 10.5.sp,
                    color = scheme.onSurfaceVariant,
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis
                )

                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Row(
                        modifier = Modifier
                            .weight(1f)
                            .padding(end = 6.dp),
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.spacedBy(4.dp)
                    ) {
                        ClockGlyph(tint = ForestGreen, size = 12.dp)
                        Text(
                            text = "Jam: $hoursLabel",
                            fontSize = 10.sp,
                            color = scheme.onSurfaceVariant,
                            maxLines = 1,
                            overflow = TextOverflow.Ellipsis
                        )
                    }

                    Row(
                        modifier = Modifier
                            .height(30.dp)
                            .clip(CircleShape)
                            .background(InkGreen)
                            .clickable(role = Role.Button, onClick = onBookClick)
                            .padding(horizontal = 11.dp),
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.spacedBy(5.dp)
                    ) {
                        VectorSymbol(
                            symbol = UiSymbol.Calendar,
                            tint = Color.White,
                            size = 12.dp
                        )
                        Text(
                            text = "Buat Janji",
                            fontSize = 10.sp,
                            fontWeight = FontWeight.SemiBold,
                            color = Color.White
                        )
                    }
                }
            }
        }
    }
}

@Composable
private fun StethoscopeGlyph(tint: Color, size: Dp) {
    Canvas(modifier = Modifier.size(size)) {
        val u = this.size.width / 24f
        val stroke = Stroke(width = 2.0f * u, cap = StrokeCap.Round)
        drawLine(tint, Offset(6f * u, 4f * u), Offset(6f * u, 10f * u), stroke.width, StrokeCap.Round)
        drawLine(tint, Offset(13f * u, 4f * u), Offset(13f * u, 10f * u), stroke.width, StrokeCap.Round)
        drawArc(
            color = tint,
            startAngle = 0f,
            sweepAngle = 180f,
            useCenter = false,
            topLeft = Offset(6f * u, 6.5f * u),
            size = androidx.compose.ui.geometry.Size(7f * u, 7f * u),
            style = stroke
        )
        drawArc(
            color = tint,
            startAngle = 0f,
            sweepAngle = 180f,
            useCenter = false,
            topLeft = Offset(9.5f * u, 11f * u),
            size = androidx.compose.ui.geometry.Size(8.5f * u, 8.5f * u),
            style = stroke
        )
        drawCircle(tint, 2.2f * u, Offset(18f * u, 14f * u))
    }
}

@Composable
private fun ClockGlyph(tint: Color, size: Dp) {
    Canvas(modifier = Modifier.size(size)) {
        val cx = this.size.width / 2f
        val cy = this.size.height / 2f
        val r = this.size.minDimension * 0.42f
        val sw = 1.4.dp.toPx()
        drawCircle(tint, r, Offset(cx, cy), style = Stroke(sw))
        drawLine(tint, Offset(cx, cy), Offset(cx, cy - r * 0.55f), sw, StrokeCap.Round)
        drawLine(tint, Offset(cx, cy), Offset(cx + r * 0.45f, cy), sw, StrokeCap.Round)
    }
}
