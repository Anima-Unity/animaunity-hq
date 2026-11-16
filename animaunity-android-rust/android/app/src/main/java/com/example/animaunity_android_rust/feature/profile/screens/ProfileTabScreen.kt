package com.example.animaunity_android_rust.feature.profile.screens

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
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
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Surface
import androidx.compose.material3.Switch
import androidx.compose.material3.SwitchDefaults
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
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.animaunity_android_rust.app.shell.components.GlobalHeader
import com.example.animaunity_android_rust.core.designsystem.components.AnimaCard
import com.example.animaunity_android_rust.core.designsystem.components.MascotRemoteImage
import com.example.animaunity_android_rust.core.designsystem.components.UiSymbol
import com.example.animaunity_android_rust.core.designsystem.components.UserAvatar
import com.example.animaunity_android_rust.core.designsystem.components.VectorSymbol
import com.example.animaunity_android_rust.core.designsystem.illustrations.drawIntroHeart
import com.example.animaunity_android_rust.core.designsystem.illustrations.drawIntroPaw
import com.example.animaunity_android_rust.core.designsystem.theme.AccentPink
import com.example.animaunity_android_rust.core.designsystem.theme.AccentYellow
import com.example.animaunity_android_rust.core.designsystem.theme.AnimaAlpha
import com.example.animaunity_android_rust.core.designsystem.theme.AnimaSize
import com.example.animaunity_android_rust.core.designsystem.theme.AnimaSpacing
import com.example.animaunity_android_rust.core.designsystem.theme.AquaTop
import com.example.animaunity_android_rust.core.designsystem.theme.BrandGreen
import com.example.animaunity_android_rust.core.designsystem.theme.ErrorRed
import com.example.animaunity_android_rust.core.designsystem.theme.ForestGreen
import com.example.animaunity_android_rust.core.designsystem.theme.InkGreen
import com.example.animaunity_android_rust.core.designsystem.theme.Mint
import com.example.animaunity_android_rust.core.designsystem.theme.WarningAmber
import com.example.animaunity_android_rust.core.model.SamplePets

private const val PROFILE_MASCOT_URL =
    "https://i.supaimg.com/bffacf42-0e07-4b00-af45-123648e402b8/1251e1b7-e981-47d7-a692-d3cb959b471c.png"

@Composable
fun ProfileTabScreen(
    userName: String,
    userEmail: String,
    userAvatarUrl: String? = null,
    darkTheme: Boolean,
    onDarkThemeChange: (Boolean) -> Unit,
    onOpenEditProfile: () -> Unit = {},
    onOpenSecurity: () -> Unit = {},
    onOpenDesignSystem: () -> Unit,
    onLogout: () -> Unit,
    petCount: Int = SamplePets.size,
    activityCount: Int = 12,
    ratingLabel: String = "4.8",
    notificationCount: Int = 3,
    membershipLabel: String? = "Premium Member"
) {
    val scheme = MaterialTheme.colorScheme
    var confirmLogout by rememberSaveable { mutableStateOf(false) }
    val firstName = userName.trim().substringBefore(' ').ifBlank { userName }

    Box(
        modifier = Modifier
            .fillMaxSize()
            .background(scheme.background)
    ) {
        Column(
            modifier = Modifier
                .fillMaxSize()
                .verticalScroll(rememberScrollState())
                .padding(bottom = 20.dp),
            verticalArrangement = Arrangement.spacedBy(12.dp)
        ) {
            Box(modifier = Modifier.fillMaxWidth()) {
                ProfileHeroSection(
                    firstName = firstName,
                    userName = userName,
                    userAvatarUrl = userAvatarUrl,
                    membershipLabel = membershipLabel,
                    hasUnread = notificationCount > 0,
                    onNotifications = onOpenSecurity,
                    onSettings = onOpenSecurity,
                    onMembership = onOpenEditProfile
                )

                StatsCard(
                    petCount = petCount,
                    activityCount = activityCount,
                    ratingLabel = ratingLabel,
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(horizontal = 16.dp)
                        .padding(top = 248.dp)
                )
            }

            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(horizontal = 16.dp),
                verticalArrangement = Arrangement.spacedBy(12.dp)
            ) {
                ProfileBanner(
                    userName = userName,
                    userAvatarUrl = userAvatarUrl,
                    subtitle = userEmail.ifBlank { "Kelola informasi profil dan akun Anda" },
                    onClick = onOpenEditProfile
                )

                InviteBanner(onInvite = onOpenEditProfile)

                AccountSettingsBentoSection(
                    notificationCount = notificationCount,
                    darkTheme = darkTheme,
                    onDarkThemeChange = onDarkThemeChange,
                    onOpenSecurity = onOpenSecurity,
                    onOpenDesignSystem = onOpenDesignSystem
                )

                OutlinedButton(
                    onClick = { confirmLogout = true },
                    modifier = Modifier
                        .fillMaxWidth()
                        .height(44.dp),
                    shape = CircleShape,
                    border = BorderStroke(
                        AnimaSize.borderThin,
                        scheme.error.copy(alpha = AnimaAlpha.errorBorder)
                    ),
                    colors = ButtonDefaults.outlinedButtonColors(
                        containerColor = scheme.error.copy(alpha = AnimaAlpha.errorFill),
                        contentColor = scheme.error
                    )
                ) {
                    Text("Keluar", style = MaterialTheme.typography.titleSmall)
                }
            }
        }
    }

    if (confirmLogout) {
        AlertDialog(
            onDismissRequest = { confirmLogout = false },
            title = { Text("Keluar dari akun?") },
            text = { Text("Kamu perlu masuk lagi untuk mengakses hewan dan komunitasmu.") },
            confirmButton = {
                TextButton(onClick = {
                    confirmLogout = false
                    onLogout()
                }) { Text("Keluar") }
            },
            dismissButton = {
                TextButton(onClick = { confirmLogout = false }) { Text("Batal") }
            }
        )
    }
}

@Composable
private fun ProfileHeroSection(
    firstName: String,
    userName: String,
    userAvatarUrl: String?,
    membershipLabel: String?,
    hasUnread: Boolean,
    onNotifications: () -> Unit,
    onSettings: () -> Unit,
    onMembership: () -> Unit
) {
    Box(
        modifier = Modifier
            .fillMaxWidth()
            .height(276.dp)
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
                radius = size.width * 0.36f,
                center = Offset(size.width * 0.86f, size.height * 0.56f)
            )
            drawIntroPaw(
                cx = size.width * 0.48f,
                cy = size.height * 0.25f,
                s = 22.dp.toPx(),
                color = BrandGreen.copy(alpha = 0.14f)
            )
            drawIntroHeart(
                cx = size.width * 0.60f,
                cy = size.height * 0.50f,
                s = 12.dp.toPx(),
                color = BrandGreen.copy(alpha = 0.22f)
            )
            // Bukit hijau lembut di bawah kaki kucing
            drawOval(
                color = BrandGreen.copy(alpha = 0.18f),
                topLeft = Offset(size.width * 0.36f, size.height * 0.78f),
                size = androidx.compose.ui.geometry.Size(size.width * 0.68f, size.height * 0.28f)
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
                showNotificationDot = hasUnread,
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
                        .padding(top = 8.dp, end = 142.dp),
                    verticalArrangement = Arrangement.spacedBy(6.dp)
                ) {
                    Row(verticalAlignment = Alignment.Top) {
                        Column {
                            Text(
                                text = "Hello,",
                                fontSize = 21.sp,
                                lineHeight = 24.sp,
                                fontWeight = FontWeight.Bold,
                                color = InkGreen
                            )
                            Text(
                                text = "$firstName!",
                                fontSize = 32.sp,
                                lineHeight = 35.sp,
                                fontWeight = FontWeight.ExtraBold,
                                letterSpacing = (-0.5).sp,
                                color = InkGreen,
                                maxLines = 1,
                                overflow = TextOverflow.Ellipsis
                            )
                        }

                        Canvas(
                            modifier = Modifier
                                .padding(start = 6.dp, top = 2.dp)
                                .size(22.dp)
                        ) {
                            drawLine(
                                color = AccentYellow,
                                start = Offset(size.width * 0.25f, size.height * 0.85f),
                                end = Offset(size.width * 0.35f, size.height * 0.15f),
                                strokeWidth = 3.2.dp.toPx(),
                                cap = StrokeCap.Round
                            )
                            drawLine(
                                color = AccentYellow,
                                start = Offset(size.width * 0.55f, size.height * 0.90f),
                                end = Offset(size.width * 0.90f, size.height * 0.40f),
                                strokeWidth = 3.2.dp.toPx(),
                                cap = StrokeCap.Round
                            )
                        }
                    }

                    Text(
                        text = "Bersama Anima, selalu peduli\nuntuk hewan kesayangan ♥",
                        fontSize = 11.5.sp,
                        lineHeight = 15.sp,
                        fontWeight = FontWeight.Medium,
                        color = InkGreen.copy(alpha = 0.88f)
                    )

                    if (membershipLabel != null) {
                        Row(
                            modifier = Modifier
                                .padding(top = 2.dp)
                                .height(30.dp)
                                .clip(CircleShape)
                                .background(
                                    Brush.horizontalGradient(
                                        colors = listOf(
                                            AccentYellow.copy(alpha = 0.45f),
                                            AccentYellow.copy(alpha = 0.25f)
                                        )
                                    )
                                )
                                .border(1.dp, AccentYellow.copy(alpha = 0.65f), CircleShape)
                                .clickable(role = Role.Button, onClick = onMembership)
                                .padding(horizontal = 12.dp),
                            verticalAlignment = Alignment.CenterVertically,
                            horizontalArrangement = Arrangement.spacedBy(6.dp)
                        ) {
                            ProfileGlyphIcon(
                                glyph = ProfileGlyph.Crown,
                                tint = WarningAmber,
                                iconSize = 14.dp
                            )
                            Text(
                                text = membershipLabel,
                                fontSize = 11.sp,
                                fontWeight = FontWeight.SemiBold,
                                color = InkGreen
                            )
                            VectorSymbol(
                                symbol = UiSymbol.ChevronRight,
                                tint = InkGreen,
                                size = 12.dp
                            )
                        }
                    }
                }

                MascotRemoteImage(
                    url = PROFILE_MASCOT_URL,
                    contentDescription = "Maskot kucing berkalung QR AnimaUnity",
                    alignment = Alignment.BottomEnd,
                    contentScale = ContentScale.Fit,
                    modifier = Modifier
                        .align(Alignment.BottomEnd)
                        .padding(bottom = 14.dp)
                        .size(width = 152.dp, height = 166.dp)
                ) {
                    ProfileHeroCatMascot(modifier = Modifier.fillMaxSize())
                }
            }
        }
    }
}

@Composable
private fun StatsCard(
    petCount: Int,
    activityCount: Int,
    ratingLabel: String,
    modifier: Modifier = Modifier
) {
    val scheme = MaterialTheme.colorScheme
    AnimaCard(modifier = modifier) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .padding(vertical = 12.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            StatItem(
                value = petCount.toString(),
                label = "Hewan Peliharaan",
                modifier = Modifier.weight(1f)
            ) {
                Canvas(Modifier.size(18.dp)) {
                    drawIntroPaw(size.width / 2f, size.height / 2f, size.minDimension, ForestGreen)
                }
            }
            StatDivider(scheme.outline.copy(alpha = 0.65f))
            StatItem(
                value = activityCount.toString(),
                label = "Aktivitas Bulan Ini",
                modifier = Modifier.weight(1f)
            ) {
                Canvas(Modifier.size(18.dp)) {
                    drawIntroHeart(size.width / 2f, size.height / 2f, size.minDimension, BrandGreen)
                }
            }
            StatDivider(scheme.outline.copy(alpha = 0.65f))
            StatItem(
                value = ratingLabel,
                label = "Rating Komunitas",
                modifier = Modifier.weight(1f)
            ) {
                ProfileGlyphIcon(ProfileGlyph.Star, AccentYellow, iconSize = 18.dp)
            }
        }
    }
}

@Composable
private fun StatDivider(color: Color) {
    Box(
        Modifier
            .width(AnimaSize.borderThin)
            .height(34.dp)
            .background(color)
    )
}

@Composable
private fun StatItem(
    value: String,
    label: String,
    modifier: Modifier = Modifier,
    icon: @Composable () -> Unit
) {
    val scheme = MaterialTheme.colorScheme
    Column(
        modifier = modifier.padding(horizontal = AnimaSpacing.xs),
        horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.spacedBy(3.dp)
    ) {
        Row(
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(5.dp)
        ) {
            icon()
            Text(
                text = value,
                fontSize = 16.sp,
                fontWeight = FontWeight.Bold,
                color = InkGreen
            )
        }
        Text(
            text = label,
            fontSize = 10.sp,
            color = scheme.onSurfaceVariant,
            textAlign = TextAlign.Center,
            maxLines = 1,
            overflow = TextOverflow.Ellipsis
        )
    }
}

@Composable
private fun ProfileBanner(
    userName: String,
    userAvatarUrl: String?,
    subtitle: String,
    onClick: () -> Unit
) {
    Surface(
        modifier = Modifier
            .fillMaxWidth()
            .clip(RoundedCornerShape(18.dp))
            .clickable(role = Role.Button, onClick = onClick),
        shape = RoundedCornerShape(18.dp),
        shadowElevation = 3.dp
    ) {
        Box(
            modifier = Modifier
                .fillMaxWidth()
                .background(
                    Brush.horizontalGradient(
                        colors = listOf(
                            InkGreen,
                            ForestGreen,
                            BrandGreen
                        )
                    )
                )
        ) {
            Canvas(modifier = Modifier.matchParentSize()) {
                drawCircle(
                    color = Color.White.copy(alpha = 0.08f),
                    radius = size.height * 0.85f,
                    center = Offset(size.width * 0.90f, size.height * 0.85f)
                )
                drawIntroPaw(
                    cx = size.width * 0.72f,
                    cy = size.height * 0.30f,
                    s = 22.dp.toPx(),
                    color = Color.White.copy(alpha = 0.14f)
                )
            }

            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(horizontal = 14.dp, vertical = 12.dp),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(14.dp)
            ) {
                Box(modifier = Modifier.size(64.dp)) {
                    Box(
                        modifier = Modifier
                            .fillMaxSize()
                            .clip(CircleShape)
                            .background(Color.White)
                            .border(2.5.dp, Color.White, CircleShape)
                            .padding(2.dp),
                        contentAlignment = Alignment.Center
                    ) {
                        UserAvatar(
                            name = userName.ifBlank { "Sahabat" },
                            avatarUrl = userAvatarUrl,
                            diameter = 56.dp
                        )
                    }

                    Box(
                        modifier = Modifier
                            .align(Alignment.BottomEnd)
                            .offset(x = 2.dp, y = 2.dp)
                            .size(22.dp)
                            .clip(CircleShape)
                            .background(ForestGreen)
                            .border(1.5.dp, Color.White, CircleShape),
                        contentAlignment = Alignment.Center
                    ) {
                        ProfileGlyphIcon(
                            glyph = ProfileGlyph.Camera,
                            tint = Color.White,
                            iconSize = 11.dp
                        )
                    }
                }

                Column(
                    modifier = Modifier.weight(1f),
                    verticalArrangement = Arrangement.spacedBy(3.dp)
                ) {
                    Text(
                        text = "Profil Saya",
                        fontSize = 17.sp,
                        fontWeight = FontWeight.Bold,
                        color = Color.White
                    )
                    Text(
                        text = subtitle,
                        fontSize = 11.5.sp,
                        color = Color.White.copy(alpha = 0.90f),
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis
                    )
                }

                VectorSymbol(
                    symbol = UiSymbol.ChevronRight,
                    tint = Color.White,
                    size = 18.dp
                )
            }
        }
    }
}

@Composable
private fun InviteBanner(onInvite: () -> Unit) {
    Surface(
        modifier = Modifier
            .fillMaxWidth()
            .clip(RoundedCornerShape(18.dp)),
        shape = RoundedCornerShape(18.dp),
        border = BorderStroke(1.dp, BrandGreen.copy(alpha = 0.25f))
    ) {
        Box(
            modifier = Modifier
                .fillMaxWidth()
                .background(
                    Brush.horizontalGradient(
                        colors = listOf(
                            Mint,
                            AquaTop.copy(alpha = 0.45f),
                            BrandGreen.copy(alpha = 0.22f)
                        )
                    )
                )
                .padding(horizontal = 14.dp, vertical = 12.dp)
        ) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                Column(
                    modifier = Modifier.weight(1f),
                    verticalArrangement = Arrangement.spacedBy(5.dp)
                ) {
                    Text(
                        text = "Ajak Teman, Tebar Kebaikan!",
                        fontSize = 13.5.sp,
                        fontWeight = FontWeight.Bold,
                        color = InkGreen
                    )
                    Text(
                        text = "Dapatkan bonus menarik untuk\nAnda dan teman yang bergabung.",
                        fontSize = 10.5.sp,
                        lineHeight = 14.sp,
                        color = InkGreen.copy(alpha = 0.82f)
                    )
                    Row(
                        modifier = Modifier
                            .padding(top = 3.dp)
                            .height(32.dp)
                            .clip(CircleShape)
                            .background(InkGreen)
                            .clickable(role = Role.Button, onClick = onInvite)
                            .padding(horizontal = 14.dp),
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.spacedBy(6.dp)
                    ) {
                        Text(
                            text = "Undang Teman",
                            fontSize = 11.sp,
                            fontWeight = FontWeight.SemiBold,
                            color = Color.White
                        )
                        VectorSymbol(
                            symbol = UiSymbol.ArrowRight,
                            tint = Color.White,
                            size = 12.dp
                        )
                    }
                }

                GiftIllustration()
            }
        }
    }
}

@Composable
private fun AccountSettingsBentoSection(
    notificationCount: Int,
    darkTheme: Boolean,
    onDarkThemeChange: (Boolean) -> Unit,
    onOpenSecurity: () -> Unit,
    onOpenDesignSystem: () -> Unit
) {
    val scheme = MaterialTheme.colorScheme

    Column(
        modifier = Modifier.fillMaxWidth(),
        verticalArrangement = Arrangement.spacedBy(10.dp)
    ) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Text(
                text = "Pengaturan Akun",
                fontSize = 15.sp,
                fontWeight = FontWeight.Bold,
                color = InkGreen
            )

            Row(
                modifier = Modifier
                    .clip(CircleShape)
                    .clickable(role = Role.Button, onClick = onOpenDesignSystem)
                    .padding(horizontal = 6.dp, vertical = 4.dp),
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

        // Baris 1 Bento Grid (4 Kolom): Keamanan Akun, Notifikasi, Metode Pembayaran, Donasi Saya
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.spacedBy(8.dp)
        ) {
            BentoMenuTile(
                label = "Keamanan\nAkun",
                icon = { ProfileGlyphIcon(ProfileGlyph.Shield, ForestGreen, iconSize = 20.dp) },
                onClick = onOpenSecurity,
                modifier = Modifier.weight(1f)
            )

            BentoMenuTile(
                label = "Notifikasi",
                badgeCount = notificationCount,
                icon = { ProfileGlyphIcon(ProfileGlyph.Bell, InkGreen, iconSize = 20.dp) },
                onClick = {},
                modifier = Modifier.weight(1f)
            )

            BentoMenuTile(
                label = "Metode\nPembayaran",
                icon = { ProfileGlyphIcon(ProfileGlyph.Wallet, BrandGreen, iconSize = 20.dp) },
                onClick = {},
                modifier = Modifier.weight(1f)
            )

            BentoMenuTile(
                label = "Donasi Saya",
                icon = { ProfileGlyphIcon(ProfileGlyph.Donation, ForestGreen, iconSize = 20.dp) },
                onClick = {},
                modifier = Modifier.weight(1f)
            )
        }

        // Baris 2 Bento Grid: Pencapaian (1 kolom), Bantuan & Dukungan (1 kolom), Mode Gelap (2 kolom lebar)
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.spacedBy(8.dp)
        ) {
            BentoMenuTile(
                label = "Pencapaian",
                icon = { ProfileGlyphIcon(ProfileGlyph.Trophy, WarningAmber, iconSize = 20.dp) },
                onClick = {},
                modifier = Modifier.weight(1f)
            )

            BentoMenuTile(
                label = "Bantuan &\nDukungan",
                icon = { ProfileGlyphIcon(ProfileGlyph.Headset, ForestGreen, iconSize = 20.dp) },
                onClick = {},
                modifier = Modifier.weight(1f)
            )

            Surface(
                onClick = { onDarkThemeChange(!darkTheme) },
                shape = RoundedCornerShape(16.dp),
                color = scheme.surface,
                border = BorderStroke(1.dp, scheme.outline.copy(alpha = 0.65f)),
                shadowElevation = 1.dp,
                modifier = Modifier
                    .weight(2.08f)
                    .height(88.dp)
            ) {
                Row(
                    modifier = Modifier
                        .fillMaxSize()
                        .padding(horizontal = 12.dp, vertical = 10.dp),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.SpaceBetween
                ) {
                    Column(
                        verticalArrangement = Arrangement.spacedBy(6.dp),
                        modifier = Modifier.weight(1f)
                    ) {
                        Box(
                            modifier = Modifier
                                .size(34.dp)
                                .clip(CircleShape)
                                .background(Mint),
                            contentAlignment = Alignment.Center
                        ) {
                            ProfileGlyphIcon(
                                glyph = ProfileGlyph.Moon,
                                tint = InkGreen,
                                iconSize = 18.dp
                            )
                        }

                        Text(
                            text = "Mode Gelap",
                            fontSize = 11.sp,
                            fontWeight = FontWeight.SemiBold,
                            color = scheme.onSurface,
                            maxLines = 1,
                            overflow = TextOverflow.Ellipsis
                        )
                    }

                    Switch(
                        checked = darkTheme,
                        onCheckedChange = null,
                        colors = SwitchDefaults.colors(
                            checkedTrackColor = BrandGreen,
                            checkedThumbColor = Color.White,
                            uncheckedTrackColor = scheme.outline.copy(alpha = 0.45f),
                            uncheckedThumbColor = Color.White,
                            uncheckedBorderColor = Color.Transparent
                        )
                    )
                }
            }
        }
    }
}

@Composable
private fun BentoMenuTile(
    label: String,
    icon: @Composable () -> Unit,
    onClick: () -> Unit,
    modifier: Modifier = Modifier,
    badgeCount: Int = 0
) {
    val scheme = MaterialTheme.colorScheme

    Box(modifier = modifier.height(88.dp)) {
        Surface(
            onClick = onClick,
            shape = RoundedCornerShape(16.dp),
            color = scheme.surface,
            border = BorderStroke(1.dp, scheme.outline.copy(alpha = 0.65f)),
            shadowElevation = 1.dp,
            modifier = Modifier.fillMaxSize()
        ) {
            Column(
                modifier = Modifier
                    .fillMaxSize()
                    .padding(horizontal = 6.dp, vertical = 8.dp),
                horizontalAlignment = Alignment.CenterHorizontally,
                verticalArrangement = Arrangement.Center
            ) {
                Box(
                    modifier = Modifier
                        .size(36.dp)
                        .clip(CircleShape)
                        .background(Mint),
                    contentAlignment = Alignment.Center
                ) {
                    icon()
                }

                Spacer(Modifier.height(6.dp))

                Text(
                    text = label,
                    fontSize = 10.sp,
                    lineHeight = 12.5.sp,
                    fontWeight = FontWeight.Medium,
                    color = scheme.onSurface,
                    textAlign = TextAlign.Center,
                    maxLines = 2,
                    overflow = TextOverflow.Ellipsis
                )
            }
        }

        if (badgeCount > 0) {
            Box(
                modifier = Modifier
                    .align(Alignment.TopEnd)
                    .offset(x = 3.dp, y = (-4).dp)
                    .size(19.dp)
                    .clip(CircleShape)
                    .background(ErrorRed)
                    .border(1.5.dp, scheme.background, CircleShape),
                contentAlignment = Alignment.Center
            ) {
                Text(
                    text = badgeCount.toString(),
                    fontSize = 9.5.sp,
                    fontWeight = FontWeight.Bold,
                    color = Color.White
                )
            }
        }
    }
}
