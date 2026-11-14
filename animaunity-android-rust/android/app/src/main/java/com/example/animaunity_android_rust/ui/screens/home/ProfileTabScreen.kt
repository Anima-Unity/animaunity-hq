package com.example.animaunity_android_rust.ui.screens.home

import com.example.animaunity_android_rust.app.model.*
import com.example.animaunity_android_rust.core.designsystem.illustrations.*

import com.example.animaunity_android_rust.core.designsystem.components.*

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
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
import androidx.compose.ui.draw.drawBehind
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import com.example.animaunity_android_rust.R
import com.example.animaunity_android_rust.core.designsystem.components.AnimaCard
import com.example.animaunity_android_rust.core.designsystem.illustrations.drawIntroHeart
import com.example.animaunity_android_rust.core.designsystem.illustrations.drawIntroPaw
import com.example.animaunity_android_rust.core.designsystem.theme.AccentLavender
import com.example.animaunity_android_rust.core.designsystem.theme.AccentPink
import com.example.animaunity_android_rust.core.designsystem.theme.AccentYellow
import com.example.animaunity_android_rust.core.designsystem.theme.AnimaAlpha
import com.example.animaunity_android_rust.core.designsystem.theme.AnimaDecor
import com.example.animaunity_android_rust.core.designsystem.theme.AnimaGradient
import com.example.animaunity_android_rust.core.designsystem.theme.AnimaSize
import com.example.animaunity_android_rust.core.designsystem.theme.AnimaSpacing
import com.example.animaunity_android_rust.core.designsystem.theme.BrandGreen
import com.example.animaunity_android_rust.core.designsystem.theme.InfoBlue
import com.example.animaunity_android_rust.core.designsystem.theme.WarningAmber

/**
 * Layar Profil. Parameter statistik, jumlah notifikasi, dan label membership masih data contoh
 * (TODO: sambungkan ke Rust core). Callback dan state lama tidak berubah.
 */
@Composable
internal fun ProfileTabScreen(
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
            .background(
                Brush.verticalGradient(
                    0f to scheme.primaryContainer,
                    AnimaGradient.heroFadeEnd to scheme.background,
                    1f to scheme.background
                )
            )
    ) {
        Column(
            modifier = Modifier
                .fillMaxSize()
                .verticalScroll(rememberScrollState())
        ) {
            ProfileHeader(
                firstName = firstName,
                userName = userName,
                userAvatarUrl = userAvatarUrl,
                membershipLabel = membershipLabel,
                hasUnread = notificationCount > 0,
                onEdit = onOpenEditProfile,
                onNotifications = {},
                onSettings = {},
                onMembership = {}
            )

            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(horizontal = AnimaSpacing.lg)
                    .padding(bottom = AnimaSpacing.lg),
                verticalArrangement = Arrangement.spacedBy(AnimaSpacing.sm)
            ) {
                StatsCard(petCount, activityCount, ratingLabel)

                ProfileBanner(
                    subtitle = userEmail.ifBlank { "Kelola informasi profil dan akun Anda" },
                    onClick = onOpenEditProfile
                )

                MenuCard(
                    title = "Keamanan Akun",
                    subtitle = "Ubah password, atur MFA, dan keamanan akun",
                    tint = BrandGreen,
                    onClick = onOpenSecurity
                ) { ProfileGlyphIcon(ProfileGlyph.Shield, BrandGreen) }

                MenuCard(
                    title = "Notifikasi",
                    subtitle = "Atur preferensi notifikasi Anda",
                    tint = AccentPink,
                    badge = notificationCount,
                    onClick = {}
                ) { ProfileGlyphIcon(ProfileGlyph.Bell, BrandGreen) }

                MenuCard(
                    title = "Metode Pembayaran",
                    subtitle = "Kelola metode pembayaran dan riwayat transaksi",
                    tint = BrandGreen,
                    onClick = {}
                ) { ProfileGlyphIcon(ProfileGlyph.Wallet, BrandGreen) }

                MenuCard(
                    title = "Donasi Saya",
                    subtitle = "Lihat riwayat donasi untuk hewan",
                    tint = AccentPink,
                    onClick = {}
                ) { ProfileGlyphIcon(ProfileGlyph.Donation, BrandGreen) }

                MenuCard(
                    title = "Pencapaian",
                    subtitle = "Lihat pencapaian dan progres Anda",
                    tint = AccentYellow,
                    onClick = {}
                ) { ProfileGlyphIcon(ProfileGlyph.Trophy, WarningAmber) }

                MenuCard(
                    title = "Bantuan & Dukungan",
                    subtitle = "Pusat bantuan, FAQ, dan hubungi kami",
                    tint = InfoBlue,
                    onClick = {}
                ) { ProfileGlyphIcon(ProfileGlyph.Headset, InfoBlue) }

                InviteBanner(onInvite = {})

                MenuCard(
                    title = "Mode gelap",
                    subtitle = "Ganti tema terang atau gelap",
                    tint = AccentLavender,
                    onClick = { onDarkThemeChange(!darkTheme) },
                    trailing = {
                        Switch(
                            checked = darkTheme,
                            onCheckedChange = null,
                            colors = SwitchDefaults.colors(
                                checkedTrackColor = scheme.secondary,
                                checkedThumbColor = scheme.onSecondary
                            )
                        )
                    }
                ) { ProfileGlyphIcon(ProfileGlyph.Moon, scheme.onSurfaceVariant) }

                MenuCard(
                    title = "Design System",
                    subtitle = "Khusus pengembangan",
                    tint = AccentLavender,
                    onClick = onOpenDesignSystem
                ) { ProfileGlyphIcon(ProfileGlyph.Code, scheme.onSurfaceVariant) }

                OutlinedButton(
                    onClick = { confirmLogout = true },
                    modifier = Modifier
                        .fillMaxWidth()
                        .height(AnimaSize.buttonCompact),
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
private fun ProfileHeader(
    firstName: String,
    userName: String,
    userAvatarUrl: String?,
    membershipLabel: String?,
    hasUnread: Boolean,
    onEdit: () -> Unit,
    onNotifications: () -> Unit,
    onSettings: () -> Unit,
    onMembership: () -> Unit
) {
    val scheme = MaterialTheme.colorScheme

    Column(
        modifier = Modifier
            .fillMaxWidth()
            .drawBehind {
                val w = size.width
                val h = size.height
                val blobR = AnimaSize.blob.toPx()
                val blobColor = BrandGreen.copy(alpha = AnimaAlpha.blob)
                drawCircle(blobColor, blobR, Offset(w, 0f))
                drawCircle(blobColor, blobR * 0.7f, Offset(0f, h))
                AnimaDecor.paws.forEach { (fx, fy, s) ->
                    drawIntroPaw(w * fx, h * fy, s.toPx(), BrandGreen.copy(alpha = AnimaAlpha.decor))
                }
                drawIntroHeart(
                    w * AnimaDecor.heartX, h * AnimaDecor.heartY,
                    AnimaDecor.heartSize.toPx(), AccentPink
                )
            }
            .statusBarsPadding()
            .padding(horizontal = AnimaSpacing.lg)
            .padding(top = AnimaSpacing.sm, bottom = AnimaSpacing.md),
        verticalArrangement = Arrangement.spacedBy(AnimaSpacing.md)
    ) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.SpaceBetween
        ) {
            Row(
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(AnimaSpacing.sm)
            ) {
                Image(
                    painter = painterResource(R.drawable.ic_logo_mark),
                    contentDescription = null,
                    modifier = Modifier.size(AnimaSize.logoMark)
                )
                Text(
                    text = "Anima\nUnity",
                    style = MaterialTheme.typography.titleSmall,
                    fontWeight = FontWeight.Bold,
                    color = scheme.onBackground
                )
            }
            Row(horizontalArrangement = Arrangement.spacedBy(AnimaSpacing.xs)) {
                HeaderAction(onClick = onNotifications, showDot = hasUnread) {
                    ProfileGlyphIcon(ProfileGlyph.Bell, scheme.onBackground)
                }
                HeaderAction(onClick = onSettings) {
                    ProfileGlyphIcon(ProfileGlyph.Gear, scheme.onBackground)
                }
            }
        }

        Row(
            modifier = Modifier.fillMaxWidth(),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(AnimaSpacing.lg)
        ) {
            Box(Modifier.size(AnimaSize.avatarHero)) {
                Box(
                    modifier = Modifier
                        .fillMaxSize()
                        .clip(CircleShape)
                        .background(scheme.surface)
                        .border(AnimaSize.avatarRing, BrandGreen, CircleShape)
                        .padding(AnimaSpacing.xs),
                    contentAlignment = Alignment.Center
                ) {
                    UserAvatar(
                        name = userName,
                        avatarUrl = userAvatarUrl,
                        diameter = AnimaSize.avatarHero - AnimaSpacing.xs * 2 - AnimaSize.avatarRing * 2
                    )
                }
                Box(
                    modifier = Modifier
                        .align(Alignment.BottomEnd)
                        .size(AnimaSize.cameraBadge)
                        .clip(CircleShape)
                        .background(scheme.secondary)
                        .border(AnimaSize.avatarRing, scheme.surface, CircleShape)
                        .clickable(role = Role.Button, onClick = onEdit),
                    contentAlignment = Alignment.Center
                ) {
                    ProfileGlyphIcon(ProfileGlyph.Camera, scheme.onSecondary, iconSize = AnimaSize.iconSm)
                }
            }

            Column(
                modifier = Modifier.weight(1f),
                verticalArrangement = Arrangement.spacedBy(AnimaSpacing.sm)
            ) {
                Text(
                    text = "Hello,\n$firstName! \uD83D\uDC4B",
                    style = MaterialTheme.typography.displayMedium,
                    color = scheme.onBackground,
                    maxLines = 2,
                    overflow = TextOverflow.Ellipsis
                )
                Text(
                    text = "Bersama Anima, selalu peduli untuk hewan kesayangan",
                    style = MaterialTheme.typography.bodySmall,
                    color = scheme.onSurfaceVariant
                )
                if (membershipLabel != null) {
                    Row(
                        modifier = Modifier
                            .height(AnimaSize.pillHeight)
                            .clip(CircleShape)
                            .background(AccentYellow.copy(alpha = AnimaAlpha.premium))
                            .clickable(role = Role.Button, onClick = onMembership)
                            .padding(horizontal = AnimaSpacing.md),
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.spacedBy(AnimaSpacing.sm)
                    ) {
                        ProfileGlyphIcon(ProfileGlyph.Crown, WarningAmber, iconSize = AnimaSize.iconSm)
                        Text(
                            text = membershipLabel,
                            style = MaterialTheme.typography.labelMedium,
                            color = scheme.onSurface
                        )
                        VectorSymbol(UiSymbol.ChevronRight, WarningAmber, size = AnimaSize.iconSm)
                    }
                }
            }
        }
    }
}

@Composable
private fun HeaderAction(
    onClick: () -> Unit,
    showDot: Boolean = false,
    icon: @Composable () -> Unit
) {
    Box(
        modifier = Modifier
            .size(AnimaSize.headerAction)
            .clip(CircleShape)
            .clickable(role = Role.Button, onClick = onClick),
        contentAlignment = Alignment.Center
    ) {
        icon()
        if (showDot) {
            Box(
                modifier = Modifier
                    .align(Alignment.TopEnd)
                    .padding(AnimaSpacing.sm)
                    .size(AnimaSize.dot)
                    .clip(CircleShape)
                    .background(MaterialTheme.colorScheme.error)
            )
        }
    }
}

@Composable
private fun StatsCard(petCount: Int, activityCount: Int, ratingLabel: String) {
    val scheme = MaterialTheme.colorScheme
    AnimaCard(modifier = Modifier.fillMaxWidth()) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .padding(vertical = AnimaSpacing.md),
            verticalAlignment = Alignment.CenterVertically
        ) {
            StatItem(
                value = petCount.toString(),
                label = "Hewan Peliharaan",
                modifier = Modifier.weight(1f)
            ) {
                Canvas(Modifier.size(AnimaSize.iconMd)) {
                    drawIntroPaw(size.width / 2f, size.height / 2f, size.minDimension, BrandGreen)
                }
            }
            StatDivider(scheme.outline)
            StatItem(
                value = activityCount.toString(),
                label = "Aktivitas Bulan Ini",
                modifier = Modifier.weight(1f)
            ) {
                Canvas(Modifier.size(AnimaSize.iconMd)) {
                    drawIntroHeart(size.width / 2f, size.height / 2f, size.minDimension, BrandGreen)
                }
            }
            StatDivider(scheme.outline)
            StatItem(
                value = ratingLabel,
                label = "Rating Komunitas",
                modifier = Modifier.weight(1f)
            ) { ProfileGlyphIcon(ProfileGlyph.Star, AccentYellow) }
        }
    }
}

@Composable
private fun StatDivider(color: Color) {
    Box(
        Modifier
            .width(AnimaSize.borderThin)
            .height(AnimaSize.statDivider)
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
        verticalArrangement = Arrangement.spacedBy(AnimaSpacing.xxs)
    ) {
        Row(
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(AnimaSpacing.xs)
        ) {
            icon()
            Text(
                text = value,
                style = MaterialTheme.typography.titleLarge,
                color = scheme.onSurface
            )
        }
        Text(
            text = label,
            style = MaterialTheme.typography.labelSmall,
            color = scheme.onSurfaceVariant,
            textAlign = TextAlign.Center,
            maxLines = 2
        )
    }
}

@Composable
private fun ProfileBanner(subtitle: String, onClick: () -> Unit) {
    val scheme = MaterialTheme.colorScheme
    AnimaCard(
        modifier = Modifier.fillMaxWidth(),
        onClick = onClick,
        containerColor = scheme.primaryContainer
    ) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .padding(AnimaSpacing.md),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(AnimaSpacing.lg)
        ) {
            PetAvatar(accent = AccentYellow, diameter = AnimaSize.mascot)
            Column(
                modifier = Modifier.weight(1f),
                verticalArrangement = Arrangement.spacedBy(AnimaSpacing.xxs)
            ) {
                Text(
                    text = "Profil Saya",
                    style = MaterialTheme.typography.titleLarge,
                    color = scheme.onPrimaryContainer
                )
                Text(
                    text = subtitle,
                    style = MaterialTheme.typography.bodySmall,
                    color = scheme.onSurfaceVariant,
                    maxLines = 2,
                    overflow = TextOverflow.Ellipsis
                )
            }
            VectorSymbol(UiSymbol.ChevronRight, scheme.onPrimaryContainer, size = AnimaSize.iconMd)
        }
    }
}

@Composable
private fun MenuCard(
    title: String,
    subtitle: String?,
    tint: Color,
    onClick: () -> Unit,
    badge: Int = 0,
    trailing: (@Composable () -> Unit)? = null,
    icon: @Composable () -> Unit
) {
    val scheme = MaterialTheme.colorScheme
    AnimaCard(modifier = Modifier.fillMaxWidth(), onClick = onClick) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .heightIn(min = AnimaSize.menuRowMin)
                .padding(horizontal = AnimaSpacing.md, vertical = AnimaSpacing.sm),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(AnimaSpacing.md)
        ) {
            Box(
                modifier = Modifier
                    .size(AnimaSize.menuIcon)
                    .clip(CircleShape)
                    .background(tint.copy(alpha = AnimaAlpha.tint)),
                contentAlignment = Alignment.Center
            ) { icon() }

            Column(modifier = Modifier.weight(1f)) {
                Text(
                    text = title,
                    style = MaterialTheme.typography.titleSmall,
                    fontWeight = FontWeight.SemiBold,
                    color = scheme.onSurface
                )
                if (subtitle != null) {
                    Text(
                        text = subtitle,
                        style = MaterialTheme.typography.bodySmall,
                        color = scheme.onSurfaceVariant
                    )
                }
            }

            if (badge > 0) {
                Box(
                    modifier = Modifier
                        .size(AnimaSize.badgeCount)
                        .clip(CircleShape)
                        .background(scheme.error),
                    contentAlignment = Alignment.Center
                ) {
                    Text(
                        text = badge.toString(),
                        style = MaterialTheme.typography.labelSmall,
                        color = scheme.onError
                    )
                }
            }

            if (trailing != null) {
                trailing()
            } else {
                VectorSymbol(UiSymbol.ChevronRight, scheme.onSurfaceVariant, size = AnimaSize.iconMd)
            }
        }
    }
}

@Composable
private fun InviteBanner(onInvite: () -> Unit) {
    val scheme = MaterialTheme.colorScheme
    AnimaCard(modifier = Modifier.fillMaxWidth(), containerColor = scheme.primaryContainer) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .padding(AnimaSpacing.md),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(AnimaSpacing.md)
        ) {
            GiftIllustration()
            Column(
                modifier = Modifier.weight(1f),
                verticalArrangement = Arrangement.spacedBy(AnimaSpacing.xxs)
            ) {
                Text(
                    text = "Ajak Teman, Tebar Kebaikan!",
                    style = MaterialTheme.typography.titleSmall,
                    fontWeight = FontWeight.SemiBold,
                    color = scheme.onPrimaryContainer
                )
                Text(
                    text = "Dapatkan bonus menarik untuk Anda dan teman yang bergabung.",
                    style = MaterialTheme.typography.bodySmall,
                    color = scheme.onSurfaceVariant
                )
            }
            Row(
                modifier = Modifier
                    .height(AnimaSize.inviteButton)
                    .clip(CircleShape)
                    .background(scheme.primary)
                    .clickable(role = Role.Button, onClick = onInvite)
                    .padding(horizontal = AnimaSpacing.md),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(AnimaSpacing.xs)
            ) {
                Text(
                    text = "Undang",
                    style = MaterialTheme.typography.labelMedium,
                    color = scheme.onPrimary
                )
                VectorSymbol(UiSymbol.ChevronRight, scheme.onPrimary, size = AnimaSize.iconSm)
            }
        }
    }
}
