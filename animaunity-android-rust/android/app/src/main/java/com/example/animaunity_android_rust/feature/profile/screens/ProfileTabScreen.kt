package com.example.animaunity_android_rust.feature.profile.screens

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
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.offset
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.layout.wrapContentHeight
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.rememberLazyListState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.Switch
import androidx.compose.material3.SwitchDefaults
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableFloatStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.alpha
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.clipToBounds
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.StrokeJoin
import androidx.compose.ui.graphics.drawscope.DrawScope
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.input.nestedscroll.NestedScrollConnection
import androidx.compose.ui.input.nestedscroll.NestedScrollSource
import androidx.compose.ui.input.nestedscroll.nestedScroll
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.lerp
import androidx.compose.ui.unit.sp
import com.example.animaunity_android_rust.app.shell.components.GlobalHeader
import com.example.animaunity_android_rust.core.designsystem.components.UiSymbol
import com.example.animaunity_android_rust.core.designsystem.components.UserAvatar
import com.example.animaunity_android_rust.core.designsystem.components.VectorSymbol
import com.example.animaunity_android_rust.core.designsystem.illustrations.GroovyBackdropStyle
import com.example.animaunity_android_rust.core.designsystem.illustrations.RetroGroovyCompactBackground
import com.example.animaunity_android_rust.core.model.SamplePets
import kotlin.math.PI
import kotlin.math.cos
import kotlin.math.roundToInt
import kotlin.math.sin

// Palet 70s Retro Groovy (token tidak diubah)
private val GroovyInk = Color(0xFF2B231D)
private val GroovyOrange = Color(0xFFE85D3F)
private val GroovyButter = Color(0xFFFBE88E)
private val GroovyMarigold = Color(0xFFF59E2D)

// Warna permukaan khusus layar ini (krem lembut sesuai mockup)
private val GroovyCardCream = Color(0xFFFFF7E8)
private val GroovyPeach = Color(0xFFFFEBD0)
private val GroovyBioPill = Color(0xFFFBE6B8)
private val GroovyVerified = Color(0xFF3B9BEB)

private val HeroExpandedHeight = 290.dp
private val AvatarOuter = 150.dp

/**
 * Halaman Profile.
 *
 * [heroDecor] = ilustrasi dekoratif header (bunga kiri, pelangi kanan, awan) sebagai URL (String)
 * atau resource drawable (Int). Null = tanpa dekorasi. Tidak digambar via Canvas.
 */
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
    rescueCount: Int = 12,
    adoptionCount: Int = 8,
    donationLabel: String = "Rp 1.4M",
    notificationCount: Int = 3,
    username: String? = null,
    bio: String? = null,
    isVerified: Boolean = false,
    levelLabel: String = "Level 3 • Animal Hero",
    levelProgress: Float = 0.75f,
    heroDecor: Any? = null,
    onOpenPets: () -> Unit = {},
    onOpenActivityHistory: () -> Unit = {},
    onOpenDonations: () -> Unit = {},
    onOpenNotifications: () -> Unit = {},
    onOpenHelp: () -> Unit = {},
    onOpenAbout: () -> Unit = onOpenDesignSystem,
    onOpenLevel: () -> Unit = {}
) {
    val scheme = MaterialTheme.colorScheme
    val isDark = scheme.background.red < 0.25f
    val ink = if (isDark) scheme.onBackground else GroovyInk

    var confirmLogout by rememberSaveable { mutableStateOf(false) }
    val firstName = userName.trim().substringBefore(' ').ifBlank { userName }
    val handle = username?.takeIf { it.isNotBlank() }?.let { "@$it" }
        ?: userEmail.takeIf { it.isNotBlank() }

    val listState = rememberLazyListState()
    val density = LocalDensity.current
    val maxCollapsePx = with(density) { HeroExpandedHeight.toPx() }
    var collapsedPx by remember { mutableFloatStateOf(0f) }

    val nestedScrollConnection = remember(maxCollapsePx) {
        object : NestedScrollConnection {
            override fun onPreScroll(available: Offset, source: NestedScrollSource): Offset {
                val delta = available.y
                if (delta < 0f && collapsedPx < maxCollapsePx) {
                    val prev = collapsedPx
                    collapsedPx = (collapsedPx - delta).coerceIn(0f, maxCollapsePx)
                    return Offset(0f, -(collapsedPx - prev))
                }
                return Offset.Zero
            }

            override fun onPostScroll(
                consumed: Offset,
                available: Offset,
                source: NestedScrollSource
            ): Offset {
                val delta = available.y
                if (delta > 0f && collapsedPx > 0f) {
                    val prev = collapsedPx
                    collapsedPx = (collapsedPx - delta).coerceIn(0f, maxCollapsePx)
                    return Offset(0f, -(collapsedPx - prev))
                }
                return Offset.Zero
            }
        }
    }
    val collapseFraction = (collapsedPx / maxCollapsePx).coerceIn(0f, 1f)

    RetroGroovyCompactBackground(
        style = GroovyBackdropStyle.ContentSubtle,
        modifier = Modifier
            .fillMaxSize()
            .nestedScroll(nestedScrollConnection)
    ) {
        Column(modifier = Modifier.fillMaxSize()) {
            ProfileHeroSection(
                firstName = firstName,
                userName = userName,
                userAvatarUrl = userAvatarUrl,
                handle = handle,
                bio = bio,
                isVerified = isVerified,
                hasUnread = notificationCount > 0,
                collapseFraction = collapseFraction,
                decor = heroDecor,
                onNotifications = onOpenSecurity,
                onSettings = onOpenSecurity,
                onEditProfile = onOpenEditProfile
            )

            LazyColumn(
                state = listState,
                modifier = Modifier
                    .weight(1f)
                    .fillMaxWidth(),
                contentPadding = PaddingValues(start = 16.dp, end = 16.dp, top = 8.dp, bottom = 96.dp),
                verticalArrangement = Arrangement.spacedBy(12.dp)
            ) {
                item {
                    StatsCard(
                        rescueCount = rescueCount,
                        adoptionCount = adoptionCount,
                        donationLabel = donationLabel
                    )
                }

                item {
                    LevelCard(
                        label = levelLabel,
                        progress = levelProgress,
                        onClick = onOpenLevel
                    )
                }

                item {
                    ProfileMenuCard(
                        petCount = petCount,
                        notificationCount = notificationCount,
                        darkTheme = darkTheme,
                        onDarkThemeChange = onDarkThemeChange,
                        onOpenPets = onOpenPets,
                        onOpenActivityHistory = onOpenActivityHistory,
                        onOpenDonations = onOpenDonations,
                        onOpenSecurity = onOpenSecurity,
                        onOpenNotifications = onOpenNotifications,
                        onOpenHelp = onOpenHelp,
                        onOpenAbout = onOpenAbout,
                        onLogoutClick = { confirmLogout = true }
                    )
                }
            }
        }
    }

    if (confirmLogout) {
        AlertDialog(
            onDismissRequest = { confirmLogout = false },
            title = { Text("Keluar dari akun?", fontWeight = FontWeight.Bold, color = ink) },
            text = { Text("Kamu perlu masuk lagi untuk mengakses hewan dan komunitasmu.") },
            confirmButton = {
                TextButton(onClick = {
                    confirmLogout = false
                    onLogout()
                }) {
                    Text("Keluar", color = GroovyOrange, fontWeight = FontWeight.Bold)
                }
            },
            dismissButton = {
                TextButton(onClick = { confirmLogout = false }) {
                    Text("Batal")
                }
            }
        )
    }
}

// ───────────────────────────── Hero ─────────────────────────────

@Composable
private fun ProfileHeroSection(
    firstName: String,
    userName: String,
    userAvatarUrl: String?,
    handle: String?,
    bio: String?,
    isVerified: Boolean,
    hasUnread: Boolean,
    collapseFraction: Float,
    decor: Any?,
    onNotifications: () -> Unit,
    onSettings: () -> Unit,
    onEditProfile: () -> Unit
) {
    val scheme = MaterialTheme.colorScheme
    val isDark = scheme.background.red < 0.25f
    val ink = if (isDark) scheme.onBackground else GroovyInk
    val f = collapseFraction.coerceIn(0f, 1f)
    val expandableHeight = lerp(HeroExpandedHeight, 0.dp, f)
    val contentAlpha = (1f - f * 1.45f).coerceIn(0f, 1f)
    val decorAlpha = contentAlpha * (if (isDark) 0.3f else 1f)

    Box(modifier = Modifier.fillMaxWidth()) {
        if (decor != null && decorAlpha > 0.02f) {
            coil.compose.SubcomposeAsyncImage(
                model = decor,
                contentDescription = null,
                contentScale = ContentScale.Crop,
                alignment = Alignment.TopCenter,
                modifier = Modifier
                    .matchParentSize()
                    .alpha(decorAlpha)
            )
        }

        Column(
            modifier = Modifier
                .fillMaxWidth()
                .statusBarsPadding()
                .padding(horizontal = 16.dp)
                .padding(top = 4.dp, bottom = lerp(10.dp, 6.dp, f))
        ) {
            GlobalHeader(
                userName = userName,
                userAvatarUrl = userAvatarUrl,
                onNotifications = onNotifications,
                showNotificationDot = hasUnread,
                showProfileAvatar = false,
                onSettings = onSettings,
                trailingAction = if (f > 0.45f) {
                    {
                        Text(
                            text = "Hai, $firstName!",
                            fontSize = 14.sp,
                            fontWeight = FontWeight.ExtraBold,
                            color = ink,
                            modifier = Modifier
                                .padding(end = 4.dp)
                                .alpha(((f - 0.45f) / 0.55f).coerceIn(0f, 1f))
                        )
                    }
                } else null
            )

            if (expandableHeight > 1.dp) {
                Box(
                    modifier = Modifier
                        .fillMaxWidth()
                        .height(expandableHeight)
                        .clipToBounds()
                        .alpha(contentAlpha)
                ) {
                    Column(
                        modifier = Modifier
                            .fillMaxWidth()
                            .wrapContentHeight(Alignment.Top, unbounded = true)
                            .padding(top = 6.dp),
                        horizontalAlignment = Alignment.CenterHorizontally,
                        verticalArrangement = Arrangement.spacedBy(6.dp)
                    ) {
                        ProfileAvatar(
                            userName = userName,
                            avatarUrl = userAvatarUrl,
                            onClick = onEditProfile
                        )

                        Row(
                            modifier = Modifier
                                .padding(top = 4.dp)
                                .padding(horizontal = 24.dp),
                            verticalAlignment = Alignment.CenterVertically,
                            horizontalArrangement = Arrangement.spacedBy(6.dp)
                        ) {
                            Text(
                                text = userName,
                                fontSize = 24.sp,
                                fontWeight = FontWeight.ExtraBold,
                                color = ink,
                                maxLines = 1,
                                overflow = TextOverflow.Ellipsis,
                                modifier = Modifier.weight(1f, fill = false)
                            )
                            if (isVerified) VerifiedBadge()
                        }

                        if (!handle.isNullOrBlank()) {
                            Text(
                                text = handle,
                                fontSize = 14.sp,
                                fontWeight = FontWeight.Medium,
                                color = ink.copy(alpha = 0.75f),
                                maxLines = 1,
                                overflow = TextOverflow.Ellipsis
                            )
                        }

                        if (!bio.isNullOrBlank()) {
                            Surface(
                                shape = RoundedCornerShape(22.dp),
                                color = if (isDark) scheme.surfaceVariant else GroovyBioPill,
                                border = BorderStroke(1.dp, ink.copy(alpha = 0.08f)),
                                modifier = Modifier.fillMaxWidth(0.84f)
                            ) {
                                Text(
                                    text = bio,
                                    fontSize = 14.sp,
                                    lineHeight = 19.sp,
                                    fontWeight = FontWeight.Medium,
                                    color = ink,
                                    textAlign = TextAlign.Center,
                                    maxLines = 2,
                                    overflow = TextOverflow.Ellipsis,
                                    modifier = Modifier.padding(horizontal = 18.dp, vertical = 10.dp)
                                )
                            }
                        }
                    }
                }
            }
        }
    }
}

@Composable
private fun ProfileAvatar(
    userName: String,
    avatarUrl: String?,
    onClick: () -> Unit
) {
    Box(modifier = Modifier.size(AvatarOuter)) {
        Box(
            modifier = Modifier
                .fillMaxSize()
                .clip(CircleShape)
                .background(GroovyButter)
                .border(
                    width = 4.dp,
                    brush = Brush.sweepGradient(
                        listOf(GroovyMarigold, GroovyOrange, GroovyButter, GroovyMarigold)
                    ),
                    shape = CircleShape
                )
                .padding(6.dp)
                .clickable(role = Role.Button, onClick = onClick),
            contentAlignment = Alignment.Center
        ) {
            UserAvatar(
                name = userName.ifBlank { "Sahabat" },
                avatarUrl = avatarUrl,
                diameter = AvatarOuter - 20.dp
            )
        }

        Surface(
            onClick = onClick,
            shape = CircleShape,
            color = Color.White,
            shadowElevation = 3.dp,
            modifier = Modifier
                .align(Alignment.BottomEnd)
                .offset(x = (-2).dp, y = (-2).dp)
                .size(38.dp)
        ) {
            Box(modifier = Modifier.fillMaxSize(), contentAlignment = Alignment.Center) {
                CameraIcon(GroovyInk)
            }
        }
    }
}

// ───────────────────────────── Statistik & level ─────────────────────────────

@Composable
private fun StatsCard(
    rescueCount: Int,
    adoptionCount: Int,
    donationLabel: String
) {
    val scheme = MaterialTheme.colorScheme
    val isDark = scheme.background.red < 0.25f
    val ink = if (isDark) scheme.onBackground else GroovyInk
    val cardBg = if (isDark) scheme.surface else GroovyCardCream

    Surface(
        shape = RoundedCornerShape(20.dp),
        color = cardBg,
        border = BorderStroke(1.dp, ink.copy(alpha = 0.10f)),
        shadowElevation = 2.dp,
        modifier = Modifier.fillMaxWidth()
    ) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .padding(vertical = 14.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            StatItem(
                value = rescueCount.toString(),
                label = "Rescue",
                ink = ink,
                modifier = Modifier.weight(1f)
            )
            StatDivider(ink.copy(alpha = 0.14f))
            StatItem(
                value = adoptionCount.toString(),
                label = "Adopsi",
                ink = ink,
                modifier = Modifier.weight(1f)
            )
            StatDivider(ink.copy(alpha = 0.14f))
            StatItem(
                value = donationLabel,
                label = "Donasi",
                ink = ink,
                modifier = Modifier.weight(1f)
            )
        }
    }
}

@Composable
private fun StatDivider(color: Color) {
    Box(
        Modifier
            .width(1.dp)
            .height(36.dp)
            .background(color)
    )
}

@Composable
private fun StatItem(
    value: String,
    label: String,
    ink: Color,
    modifier: Modifier = Modifier
) {
    Column(
        modifier = modifier.padding(horizontal = 4.dp),
        horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.spacedBy(2.dp)
    ) {
        Text(
            text = value,
            fontSize = 20.sp,
            fontWeight = FontWeight.ExtraBold,
            color = ink,
            maxLines = 1,
            overflow = TextOverflow.Ellipsis
        )
        Text(
            text = label,
            fontSize = 12.sp,
            color = ink.copy(alpha = 0.70f),
            textAlign = TextAlign.Center,
            maxLines = 1,
            overflow = TextOverflow.Ellipsis
        )
    }
}

@Composable
private fun LevelCard(
    label: String,
    progress: Float,
    onClick: () -> Unit
) {
    val scheme = MaterialTheme.colorScheme
    val isDark = scheme.background.red < 0.25f
    val ink = if (isDark) scheme.onBackground else GroovyInk
    val p = progress.coerceIn(0f, 1f)

    Surface(
        onClick = onClick,
        shape = RoundedCornerShape(20.dp),
        color = if (isDark) scheme.surface else GroovyPeach,
        border = BorderStroke(1.dp, GroovyOrange.copy(alpha = 0.35f)),
        shadowElevation = 2.dp,
        modifier = Modifier.fillMaxWidth()
    ) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .padding(horizontal = 16.dp, vertical = 14.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(14.dp)
        ) {
            Box(modifier = Modifier.size(40.dp), contentAlignment = Alignment.Center) {
                Text("🐾", fontSize = 30.sp)
            }

            Column(
                modifier = Modifier.weight(1f),
                verticalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                Text(
                    text = label,
                    fontSize = 16.sp,
                    fontWeight = FontWeight.ExtraBold,
                    color = ink,
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis
                )
                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(12.dp)
                ) {
                    Box(
                        modifier = Modifier
                            .weight(1f)
                            .height(9.dp)
                            .clip(CircleShape)
                            .background(ink.copy(alpha = 0.12f))
                    ) {
                        Box(
                            modifier = Modifier
                                .fillMaxHeight()
                                .fillMaxWidth(p)
                                .clip(CircleShape)
                                .background(GroovyOrange)
                        )
                    }
                    Text(
                        text = "${(p * 100).roundToInt()}%",
                        fontSize = 13.sp,
                        fontWeight = FontWeight.SemiBold,
                        color = ink
                    )
                }
            }

            VectorSymbol(
                symbol = UiSymbol.ChevronRight,
                tint = ink.copy(alpha = 0.70f),
                size = 18.dp
            )
        }
    }
}

// ───────────────────────────── Menu ─────────────────────────────

@Composable
private fun ProfileMenuCard(
    petCount: Int,
    notificationCount: Int,
    darkTheme: Boolean,
    onDarkThemeChange: (Boolean) -> Unit,
    onOpenPets: () -> Unit,
    onOpenActivityHistory: () -> Unit,
    onOpenDonations: () -> Unit,
    onOpenSecurity: () -> Unit,
    onOpenNotifications: () -> Unit,
    onOpenHelp: () -> Unit,
    onOpenAbout: () -> Unit,
    onLogoutClick: () -> Unit
) {
    val scheme = MaterialTheme.colorScheme
    val isDark = scheme.background.red < 0.25f
    val ink = if (isDark) scheme.onBackground else GroovyInk
    val cardBg = if (isDark) scheme.surface else GroovyCardCream
    val iconTint = ink.copy(alpha = 0.85f)

    Surface(
        shape = RoundedCornerShape(22.dp),
        color = cardBg,
        border = BorderStroke(1.dp, ink.copy(alpha = 0.10f)),
        shadowElevation = 2.dp,
        modifier = Modifier.fillMaxWidth()
    ) {
        Column(modifier = Modifier.fillMaxWidth()) {
            MenuRow(
                label = "Hewan Peliharaan Saya",
                ink = ink,
                onClick = onOpenPets,
                icon = { Text("🐱", fontSize = 22.sp) },
                trailingText = petCount.toString()
            )
            MenuDivider(ink)
            MenuRow(
                label = "Riwayat Aktivitas",
                ink = ink,
                onClick = onOpenActivityHistory,
                icon = { ClockIcon(iconTint) }
            )
            MenuDivider(ink)
            MenuRow(
                label = "Donasi Saya",
                ink = ink,
                onClick = onOpenDonations,
                icon = { HeartIcon(iconTint) }
            )
            MenuDivider(ink)
            MenuRow(
                label = "Pengaturan Akun",
                ink = ink,
                onClick = onOpenSecurity,
                icon = { GearIcon(iconTint) }
            )
            MenuDivider(ink)
            MenuRow(
                label = "Notifikasi",
                ink = ink,
                onClick = onOpenNotifications,
                icon = { BellIcon(iconTint) },
                badgeCount = notificationCount
            )
            MenuDivider(ink)
            MenuRow(
                label = "Mode Gelap",
                ink = ink,
                onClick = { onDarkThemeChange(!darkTheme) },
                icon = { MoonIcon(iconTint) },
                showChevron = false,
                verticalPadding = 6.dp,
                trailing = {
                    Switch(
                        checked = darkTheme,
                        onCheckedChange = null,
                        colors = SwitchDefaults.colors(
                            checkedTrackColor = GroovyOrange,
                            checkedThumbColor = GroovyButter,
                            uncheckedTrackColor = ink.copy(alpha = 0.22f),
                            uncheckedThumbColor = Color.White,
                            uncheckedBorderColor = Color.Transparent
                        )
                    )
                }
            )
            MenuDivider(ink)
            MenuRow(
                label = "Bantuan & Dukungan",
                ink = ink,
                onClick = onOpenHelp,
                icon = { GlyphCircleIcon("?", iconTint) }
            )
            MenuDivider(ink)
            MenuRow(
                label = "Tentang Anima Unity",
                ink = ink,
                onClick = onOpenAbout,
                icon = { GlyphCircleIcon("i", iconTint) }
            )
            MenuDivider(ink)
            MenuRow(
                label = "Keluar",
                ink = ink,
                labelColor = if (isDark) GroovyButter else GroovyOrange,
                onClick = onLogoutClick,
                icon = { LogoutIcon(GroovyOrange) }
            )
        }
    }
}

@Composable
private fun MenuRow(
    label: String,
    ink: Color,
    onClick: () -> Unit,
    icon: @Composable () -> Unit,
    modifier: Modifier = Modifier,
    labelColor: Color = ink,
    trailingText: String? = null,
    badgeCount: Int = 0,
    showChevron: Boolean = true,
    verticalPadding: Dp = 13.dp,
    trailing: (@Composable () -> Unit)? = null
) {
    Row(
        modifier = modifier
            .fillMaxWidth()
            .clickable(role = Role.Button, onClick = onClick)
            .padding(horizontal = 14.dp, vertical = verticalPadding),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.spacedBy(14.dp)
    ) {
        Box(modifier = Modifier.size(28.dp), contentAlignment = Alignment.Center) { icon() }

        Text(
            text = label,
            fontSize = 15.sp,
            fontWeight = FontWeight.Medium,
            color = labelColor,
            maxLines = 1,
            overflow = TextOverflow.Ellipsis,
            modifier = Modifier.weight(1f)
        )

        if (trailingText != null) {
            Text(
                text = trailingText,
                fontSize = 14.sp,
                fontWeight = FontWeight.SemiBold,
                color = ink.copy(alpha = 0.80f)
            )
        }
        if (badgeCount > 0) CountBadge(badgeCount)
        trailing?.invoke()
        if (showChevron) {
            VectorSymbol(
                symbol = UiSymbol.ChevronRight,
                tint = ink.copy(alpha = 0.70f),
                size = 16.dp
            )
        }
    }
}

@Composable
private fun MenuDivider(ink: Color) {
    Box(
        modifier = Modifier
            .fillMaxWidth()
            .padding(start = 56.dp, end = 14.dp)
            .height(1.dp)
            .background(ink.copy(alpha = 0.08f))
    )
}

@Composable
private fun CountBadge(count: Int) {
    Box(
        modifier = Modifier
            .size(22.dp)
            .clip(CircleShape)
            .background(GroovyOrange),
        contentAlignment = Alignment.Center
    ) {
        Text(
            text = if (count > 99) "99+" else count.toString(),
            fontSize = 11.sp,
            fontWeight = FontWeight.Bold,
            color = Color.White,
            maxLines = 1
        )
    }
}

// ───────────────────────────── Ikon garis (outline) ─────────────────────────────

@Composable
private fun LineIcon(
    modifier: Modifier = Modifier,
    size: Dp = 26.dp,
    block: DrawScope.(stroke: Stroke) -> Unit
) {
    Canvas(modifier = modifier.size(size)) {
        this.block(Stroke(width = 1.7.dp.toPx(), cap = StrokeCap.Round, join = StrokeJoin.Round))
    }
}

@Composable
private fun ClockIcon(tint: Color) = LineIcon { s ->
    val w = size.width
    val h = size.height
    drawCircle(tint, w * 0.40f, Offset(w * 0.5f, h * 0.5f), style = s)
    drawLine(tint, Offset(w * 0.5f, h * 0.5f), Offset(w * 0.5f, h * 0.27f), s.width, StrokeCap.Round)
    drawLine(tint, Offset(w * 0.5f, h * 0.5f), Offset(w * 0.67f, h * 0.60f), s.width, StrokeCap.Round)
}

@Composable
private fun HeartIcon(tint: Color) = LineIcon { s ->
    val w = size.width
    val h = size.height
    val cx = w * 0.5f
    val cy = h * 0.52f
    val r = w * 0.38f
    val heart = Path().apply {
        moveTo(cx, cy + r * 0.88f)
        cubicTo(cx - r * 1.15f, cy + r * 0.14f, cx - r * 1.10f, cy - r * 0.84f, cx, cy - r * 0.34f)
        cubicTo(cx + r * 1.10f, cy - r * 0.84f, cx + r * 1.15f, cy + r * 0.14f, cx, cy + r * 0.88f)
        close()
    }
    drawPath(heart, tint, style = s)
}

@Composable
private fun GearIcon(tint: Color) = LineIcon { s ->
    val w = size.width
    val c = Offset(w / 2f, size.height / 2f)
    drawCircle(tint, w * 0.15f, c, style = s)
    drawCircle(tint, w * 0.29f, c, style = s)
    for (i in 0 until 8) {
        val a = i * PI / 4.0
        val dx = cos(a).toFloat()
        val dy = sin(a).toFloat()
        drawLine(
            tint,
            Offset(c.x + dx * w * 0.29f, c.y + dy * w * 0.29f),
            Offset(c.x + dx * w * 0.42f, c.y + dy * w * 0.42f),
            s.width * 1.9f,
            StrokeCap.Round
        )
    }
}

@Composable
private fun BellIcon(tint: Color) = LineIcon { s ->
    val w = size.width
    val h = size.height
    val bell = Path().apply {
        moveTo(w * 0.22f, h * 0.72f)
        cubicTo(w * 0.24f, h * 0.62f, w * 0.26f, h * 0.60f, w * 0.26f, h * 0.44f)
        cubicTo(w * 0.26f, h * 0.18f, w * 0.74f, h * 0.18f, w * 0.74f, h * 0.44f)
        cubicTo(w * 0.74f, h * 0.60f, w * 0.76f, h * 0.62f, w * 0.78f, h * 0.72f)
        close()
    }
    drawPath(bell, tint, style = s)
    drawLine(tint, Offset(w * 0.43f, h * 0.85f), Offset(w * 0.57f, h * 0.85f), s.width, StrokeCap.Round)
}

@Composable
private fun MoonIcon(tint: Color) = LineIcon { s ->
    val w = size.width
    val h = size.height
    val moon = Path().apply {
        moveTo(w * 0.62f, h * 0.12f)
        cubicTo(w * 0.08f, h * 0.18f, w * 0.08f, h * 0.82f, w * 0.62f, h * 0.88f)
        cubicTo(w * 0.34f, h * 0.70f, w * 0.34f, h * 0.30f, w * 0.62f, h * 0.12f)
        close()
    }
    drawPath(moon, tint, style = s)
}

@Composable
private fun LogoutIcon(tint: Color) = LineIcon { s ->
    val w = size.width
    val h = size.height
    val door = Path().apply {
        moveTo(w * 0.50f, h * 0.18f)
        lineTo(w * 0.20f, h * 0.18f)
        lineTo(w * 0.20f, h * 0.82f)
        lineTo(w * 0.50f, h * 0.82f)
    }
    drawPath(door, tint, style = s)
    drawLine(tint, Offset(w * 0.40f, h * 0.50f), Offset(w * 0.84f, h * 0.50f), s.width, StrokeCap.Round)
    drawLine(tint, Offset(w * 0.68f, h * 0.34f), Offset(w * 0.84f, h * 0.50f), s.width, StrokeCap.Round)
    drawLine(tint, Offset(w * 0.68f, h * 0.66f), Offset(w * 0.84f, h * 0.50f), s.width, StrokeCap.Round)
}

@Composable
private fun CameraIcon(tint: Color) = LineIcon(size = 20.dp) { s ->
    val w = size.width
    val h = size.height
    drawRoundRect(tint, Offset(w * 0.10f, h * 0.26f), Size(w * 0.80f, h * 0.58f), CornerRadius(w * 0.14f), style = s)
    drawCircle(tint, w * 0.18f, Offset(w * 0.5f, h * 0.55f), style = s)
    drawLine(tint, Offset(w * 0.34f, h * 0.26f), Offset(w * 0.40f, h * 0.14f), s.width, StrokeCap.Round)
    drawLine(tint, Offset(w * 0.40f, h * 0.14f), Offset(w * 0.60f, h * 0.14f), s.width, StrokeCap.Round)
    drawLine(tint, Offset(w * 0.60f, h * 0.14f), Offset(w * 0.66f, h * 0.26f), s.width, StrokeCap.Round)
}

@Composable
private fun GlyphCircleIcon(glyph: String, tint: Color) {
    Box(
        modifier = Modifier
            .size(24.dp)
            .border(1.7.dp, tint, CircleShape),
        contentAlignment = Alignment.Center
    ) {
        Text(
            text = glyph,
            fontSize = 14.sp,
            fontWeight = FontWeight.Bold,
            color = tint
        )
    }
}

@Composable
private fun VerifiedBadge() {
    Canvas(modifier = Modifier.size(22.dp)) {
        val w = size.width
        val h = size.height
        drawCircle(GroovyVerified)
        val tick = Path().apply {
            moveTo(w * 0.28f, h * 0.52f)
            lineTo(w * 0.43f, h * 0.67f)
            lineTo(w * 0.73f, h * 0.35f)
        }
        drawPath(
            tick,
            Color.White,
            style = Stroke(width = 2.2.dp.toPx(), cap = StrokeCap.Round, join = StrokeJoin.Round)
        )
    }
}
