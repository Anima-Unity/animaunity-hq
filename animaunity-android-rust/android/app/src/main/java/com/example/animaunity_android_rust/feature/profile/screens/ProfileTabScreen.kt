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
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.offset
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.rememberLazyListState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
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
import androidx.compose.runtime.mutableFloatStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.alpha
import androidx.compose.ui.draw.clip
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
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.lerp
import androidx.compose.ui.unit.sp
import com.example.animaunity_android_rust.app.shell.components.GlobalHeader
import com.example.animaunity_android_rust.core.designsystem.components.MascotRemoteImage
import com.example.animaunity_android_rust.core.designsystem.components.UiSymbol
import com.example.animaunity_android_rust.core.designsystem.components.UserAvatar
import com.example.animaunity_android_rust.core.designsystem.components.VectorSymbol
import com.example.animaunity_android_rust.core.designsystem.illustrations.GroovyBackdropStyle
import com.example.animaunity_android_rust.core.designsystem.illustrations.RetroGroovyCompactBackground
import com.example.animaunity_android_rust.core.designsystem.illustrations.drawIntroHeart
import com.example.animaunity_android_rust.core.designsystem.illustrations.drawIntroPaw
import com.example.animaunity_android_rust.core.designsystem.illustrations.drawIntroSparkle
import com.example.animaunity_android_rust.core.model.SamplePets
import kotlin.math.PI
import kotlin.math.cos
import kotlin.math.sin

private const val PROFILE_MASCOT_URL =
    "https://i.supaimg.com/bffacf42-0e07-4b00-af45-123648e402b8"

// Palet 70s Retro Groovy
private val GroovyInk = Color(0xFF2B231D)
private val GroovyOrange = Color(0xFFE85D3F)
private val GroovyMarigold = Color(0xFFF59E2D)
private val GroovyButter = Color(0xFFFBE88E)
private val GroovySage = Color(0xFF7FB8B0)
private val GroovyViolet = Color(0xFFA97BE5)
private val GroovyCream = Color(0xFFF8F6EB)
private val GroovySurface = Color(0xFFFFFFFF)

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
    val isDark = scheme.background.red < 0.25f
    val ink = if (isDark) scheme.onBackground else GroovyInk

    var confirmLogout by rememberSaveable { mutableStateOf(false) }
    val firstName = userName.trim().substringBefore(' ').ifBlank { userName }

    val listState = rememberLazyListState()
    val density = LocalDensity.current
    val maxCollapsePx = with(density) { 162.dp.toPx() }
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
            // Collapsing 70s Retro Hero
            ProfileHeroSection(
                firstName = firstName,
                userName = userName,
                userAvatarUrl = userAvatarUrl,
                membershipLabel = membershipLabel,
                hasUnread = notificationCount > 0,
                collapseFraction = collapseFraction,
                onNotifications = onOpenSecurity,
                onSettings = onOpenSecurity,
                onMembership = onOpenEditProfile
            )

            LazyColumn(
                state = listState,
                modifier = Modifier
                    .weight(1f)
                    .fillMaxWidth()
                    .background(Color.Transparent),
                contentPadding = PaddingValues(start = 16.dp, end = 16.dp, top = 12.dp, bottom = 96.dp),
                verticalArrangement = Arrangement.spacedBy(12.dp)
            ) {
                item {
                    StatsCard(
                        petCount = petCount,
                        activityCount = activityCount,
                        ratingLabel = ratingLabel
                    )
                }

                item {
                    ProfileBanner(
                        userName = userName,
                        userAvatarUrl = userAvatarUrl,
                        subtitle = userEmail.ifBlank { "Kelola informasi profil dan akun Anda" },
                        onClick = onOpenEditProfile
                    )
                }

                item {
                    InviteBanner(onInvite = onOpenEditProfile)
                }

                item {
                    AccountSettingsBentoSection(
                        notificationCount = notificationCount,
                        darkTheme = darkTheme,
                        onDarkThemeChange = onDarkThemeChange,
                        onOpenSecurity = onOpenSecurity,
                        onOpenDesignSystem = onOpenDesignSystem
                    )
                }

                item {
                    OutlinedButton(
                        onClick = { confirmLogout = true },
                        modifier = Modifier
                            .fillMaxWidth()
                            .height(46.dp),
                        shape = CircleShape,
                        border = BorderStroke(1.2.dp, GroovyOrange.copy(alpha = 0.65f)),
                        colors = ButtonDefaults.outlinedButtonColors(
                            containerColor = GroovyOrange.copy(alpha = 0.12f),
                            contentColor = GroovyOrange
                        )
                    ) {
                        Row(
                            verticalAlignment = Alignment.CenterVertically,
                            horizontalArrangement = Arrangement.spacedBy(8.dp)
                        ) {
                            GroovyLogoutSticker()
                            Text(
                                text = "Keluar dari Akun",
                                fontSize = 13.5.sp,
                                fontWeight = FontWeight.Bold,
                                color = if (isDark) GroovyButter else GroovyOrange
                            )
                        }
                    }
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

@Composable
private fun ProfileHeroSection(
    firstName: String,
    userName: String,
    userAvatarUrl: String?,
    membershipLabel: String?,
    hasUnread: Boolean,
    collapseFraction: Float,
    onNotifications: () -> Unit,
    onSettings: () -> Unit,
    onMembership: () -> Unit
) {
    val scheme = MaterialTheme.colorScheme
    val isDark = scheme.background.red < 0.25f
    val ink = if (isDark) scheme.onBackground else GroovyInk
    val f = collapseFraction.coerceIn(0f, 1f)
    val heroShape = RoundedCornerShape(
        bottomStart = lerp(28.dp, 18.dp, f),
        bottomEnd = lerp(28.dp, 18.dp, f)
    )
    val expandableHeight = lerp(162.dp, 0.dp, f)
    val contentAlpha = (1f - f * 1.45f).coerceIn(0f, 1f)

    Box(
        modifier = Modifier
            .fillMaxWidth()
            .clip(heroShape)
            .background(
                if (isDark) {
                    Brush.verticalGradient(listOf(scheme.surface, scheme.surfaceVariant))
                } else {
                    Brush.verticalGradient(
                        colors = listOf(
                            GroovyCream,
                            GroovyButter.copy(alpha = lerpFloat(0.45f, 0.20f, f)),
                            GroovySage.copy(alpha = lerpFloat(0.24f, 0.10f, f))
                        )
                    )
                }
            )
            .border(1.dp, ink.copy(alpha = 0.12f), heroShape)
    ) {
        if (contentAlpha > 0.02f) {
            Canvas(
                modifier = Modifier
                    .matchParentSize()
                    .alpha(contentAlpha)
            ) {
                val w = size.width
                val h = size.height
                val outline = Stroke(width = 1.35.dp.toPx(), cap = StrokeCap.Round, join = StrokeJoin.Round)

                // Pelangi retro 4-lapis di sudut kanan bawah sesuai estetika 1000176101.png
                val cx = w * 0.78f
                val cy = h * 0.98f
                val bands = listOf(
                    GroovyOrange to w * 0.36f,
                    GroovyMarigold to w * 0.30f,
                    GroovySage to w * 0.24f,
                    GroovyViolet to w * 0.18f
                )
                bands.forEach { (color, r) ->
                    drawArc(
                        color = color.copy(alpha = 0.68f),
                        startAngle = 180f,
                        sweepAngle = 180f,
                        useCenter = true,
                        topLeft = Offset(cx - r, cy - r),
                        size = Size(r * 2f, r * 2f)
                    )
                    drawArc(
                        color = GroovyInk.copy(alpha = 0.50f),
                        startAngle = 180f,
                        sweepAngle = 180f,
                        useCenter = false,
                        topLeft = Offset(cx - r, cy - r),
                        size = Size(r * 2f, r * 2f),
                        style = outline
                    )
                }

                // Awan krem lembut & bunga aster 70s
                drawCircle(GroovySurface.copy(alpha = 0.92f), 22.dp.toPx(), Offset(w * 0.42f, h * 0.98f))
                drawCircle(GroovySurface.copy(alpha = 0.92f), 28.dp.toPx(), Offset(w * 0.64f, h * 1.00f))
                drawCircle(GroovySurface.copy(alpha = 0.92f), 26.dp.toPx(), Offset(w * 0.90f, h * 0.98f))

                drawRetroDaisy(Offset(w * 0.46f, h * 0.78f), 11.dp.toPx(), GroovyMarigold, GroovyOrange)
                drawIntroPaw(w * 0.52f, h * 0.34f, 18.dp.toPx(), GroovyOrange.copy(alpha = 0.22f))
                drawIntroSparkle(w * 0.90f, h * 0.36f, 13.dp.toPx(), GroovyMarigold)
            }
        }

        Column(
            modifier = Modifier
                .fillMaxWidth()
                .statusBarsPadding()
                .padding(horizontal = 16.dp)
                .padding(top = 4.dp, bottom = lerp(12.dp, 8.dp, f))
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
                        .alpha(contentAlpha)
                ) {
                    Column(
                        modifier = Modifier
                            .align(Alignment.TopStart)
                            .padding(top = 6.dp, end = 146.dp),
                        verticalArrangement = Arrangement.spacedBy(5.dp)
                    ) {
                        Row(verticalAlignment = Alignment.Top) {
                            Column {
                                Text(
                                    text = "Hello,",
                                    fontSize = 19.sp,
                                    lineHeight = 22.sp,
                                    fontWeight = FontWeight.Bold,
                                    color = ink
                                )
                                Text(
                                    text = "$firstName!",
                                    fontSize = 30.sp,
                                    lineHeight = 33.sp,
                                    fontWeight = FontWeight.ExtraBold,
                                    letterSpacing = (-0.5).sp,
                                    color = ink,
                                    maxLines = 1,
                                    overflow = TextOverflow.Ellipsis
                                )
                            }

                            // 3 garis sunburst Marigold sesuai referensi 1000176101.png
                            Canvas(
                                modifier = Modifier
                                    .padding(start = 6.dp, top = 4.dp)
                                    .size(22.dp)
                            ) {
                                val sw = 2.6.dp.toPx()
                                drawLine(
                                    color = GroovyMarigold,
                                    start = Offset(size.width * 0.20f, size.height * 0.78f),
                                    end = Offset(size.width * 0.35f, size.height * 0.16f),
                                    strokeWidth = sw,
                                    cap = StrokeCap.Round
                                )
                                drawLine(
                                    color = GroovyMarigold,
                                    start = Offset(size.width * 0.42f, size.height * 0.85f),
                                    end = Offset(size.width * 0.84f, size.height * 0.34f),
                                    strokeWidth = sw,
                                    cap = StrokeCap.Round
                                )
                                drawLine(
                                    color = GroovyMarigold,
                                    start = Offset(size.width * 0.52f, size.height * 0.92f),
                                    end = Offset(size.width * 0.92f, size.height * 0.72f),
                                    strokeWidth = sw,
                                    cap = StrokeCap.Round
                                )
                            }
                        }

                        Text(
                            text = "Bersama Anima, selalu peduli\nuntuk hewan kesayangan ♥",
                            fontSize = 11.5.sp,
                            lineHeight = 15.sp,
                            fontWeight = FontWeight.Medium,
                            color = ink.copy(alpha = 0.85f)
                        )

                        if (membershipLabel != null) {
                            Row(
                                modifier = Modifier
                                    .padding(top = 2.dp)
                                    .height(30.dp)
                                    .clip(CircleShape)
                                    .background(
                                        Brush.horizontalGradient(
                                            colors = listOf(GroovyButter, GroovyMarigold.copy(alpha = 0.45f))
                                        )
                                    )
                                    .border(1.2.dp, GroovyInk, CircleShape)
                                    .clickable(role = Role.Button, onClick = onMembership)
                                    .padding(horizontal = 12.dp),
                                verticalAlignment = Alignment.CenterVertically,
                                horizontalArrangement = Arrangement.spacedBy(6.dp)
                            ) {
                                GroovyCrownSticker()
                                Text(
                                    text = membershipLabel,
                                    fontSize = 11.sp,
                                    fontWeight = FontWeight.Bold,
                                    color = GroovyInk
                                )
                                VectorSymbol(
                                    symbol = UiSymbol.ChevronRight,
                                    tint = GroovyInk,
                                    size = 12.dp
                                )
                            }
                        }
                    }

                    coil.compose.SubcomposeAsyncImage(
                        model = PROFILE_MASCOT_URL,
                        contentDescription = "Maskot kucing AnimaUnity",
                        contentScale = ContentScale.Fit,
                        alignment = Alignment.BottomEnd,
                        modifier = Modifier
                            .align(Alignment.BottomEnd)
                            .padding(bottom = 2.dp)
                            .size(width = 148.dp, height = 158.dp)
                    )
                }
            }
        }
    }
}

private fun lerpFloat(start: Float, stop: Float, fraction: Float): Float =
    start + (stop - start) * fraction

private fun DrawScope.drawRetroDaisy(
    center: Offset,
    radius: Float,
    petalColor: Color,
    coreColor: Color
) {
    val outline = Stroke(width = 1.2.dp.toPx(), cap = StrokeCap.Round)
    val count = 6
    for (i in 0 until count) {
        val angle = (i * 2.0 * PI) / count
        val px = center.x + cos(angle).toFloat() * radius * 0.60f
        val py = center.y + sin(angle).toFloat() * radius * 0.60f
        drawCircle(petalColor, radius * 0.44f, Offset(px, py))
        drawCircle(GroovyInk, radius * 0.44f, Offset(px, py), style = outline)
    }
    drawCircle(coreColor, radius * 0.36f, center)
    drawCircle(GroovyInk, radius * 0.36f, center, style = outline)
}

@Composable
private fun StatsCard(
    petCount: Int,
    activityCount: Int,
    ratingLabel: String,
    modifier: Modifier = Modifier
) {
    val scheme = MaterialTheme.colorScheme
    val isDark = scheme.background.red < 0.25f
    val ink = if (isDark) scheme.onBackground else GroovyInk
    val cardBg = if (isDark) scheme.surface else GroovySurface

    Surface(
        shape = RoundedCornerShape(18.dp),
        color = cardBg,
        border = BorderStroke(1.dp, ink.copy(alpha = 0.14f)),
        shadowElevation = 2.dp,
        modifier = modifier.fillMaxWidth()
    ) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .padding(vertical = 13.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            StatItem(
                value = petCount.toString(),
                label = "Hewan Peliharaan",
                ink = ink,
                modifier = Modifier.weight(1f)
            ) {
                Canvas(Modifier.size(19.dp)) {
                    drawIntroPaw(size.width / 2f, size.height / 2f, size.minDimension, GroovyOrange)
                }
            }
            StatDivider(ink.copy(alpha = 0.14f))
            StatItem(
                value = activityCount.toString(),
                label = "Aktivitas Bulan Ini",
                ink = ink,
                modifier = Modifier.weight(1f)
            ) {
                Canvas(Modifier.size(19.dp)) {
                    drawIntroHeart(size.width / 2f, size.height / 2f, size.minDimension, GroovySage)
                }
            }
            StatDivider(ink.copy(alpha = 0.14f))
            StatItem(
                value = ratingLabel,
                label = "Rating Komunitas",
                ink = ink,
                modifier = Modifier.weight(1f)
            ) {
                GroovyStarSticker()
            }
        }
    }
}

@Composable
private fun StatDivider(color: Color) {
    Box(
        Modifier
            .width(1.dp)
            .height(34.dp)
            .background(color)
    )
}

@Composable
private fun StatItem(
    value: String,
    label: String,
    ink: Color,
    modifier: Modifier = Modifier,
    icon: @Composable () -> Unit
) {
    Column(
        modifier = modifier.padding(horizontal = 4.dp),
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
                fontWeight = FontWeight.ExtraBold,
                color = ink
            )
        }
        Text(
            text = label,
            fontSize = 10.sp,
            color = ink.copy(alpha = 0.65f),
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
        border = BorderStroke(1.2.dp, GroovyInk),
        shadowElevation = 3.dp
    ) {
        Box(
            modifier = Modifier
                .fillMaxWidth()
                .background(
                    Brush.horizontalGradient(
                        colors = listOf(
                            GroovyOrange,
                            Color(0xFFEF7A4B),
                            GroovyMarigold
                        )
                    )
                )
        ) {
            Canvas(modifier = Modifier.matchParentSize()) {
                drawCircle(
                    color = GroovyButter.copy(alpha = 0.22f),
                    radius = size.height * 0.85f,
                    center = Offset(size.width * 0.90f, size.height * 0.85f)
                )
                drawIntroPaw(
                    cx = size.width * 0.72f,
                    cy = size.height * 0.30f,
                    s = 22.dp.toPx(),
                    color = Color.White.copy(alpha = 0.20f)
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
                            .background(GroovyButter)
                            .border(2.dp, GroovyInk, CircleShape)
                            .padding(2.dp),
                        contentAlignment = Alignment.Center
                    ) {
                        UserAvatar(
                            name = userName.ifBlank { "Sahabat" },
                            avatarUrl = userAvatarUrl,
                            diameter = 56.dp
                        )
                    }

                    // Stiker kamera retro tanpa border kaku
                    Box(
                        modifier = Modifier
                            .align(Alignment.BottomEnd)
                            .offset(x = 2.dp, y = 2.dp)
                            .size(24.dp),
                        contentAlignment = Alignment.Center
                    ) {
                        GroovyCameraSticker()
                    }
                }

                Column(
                    modifier = Modifier.weight(1f),
                    verticalArrangement = Arrangement.spacedBy(3.dp)
                ) {
                    Text(
                        text = "Profil Saya",
                        fontSize = 17.sp,
                        fontWeight = FontWeight.ExtraBold,
                        color = Color.White
                    )
                    Text(
                        text = subtitle,
                        fontSize = 11.5.sp,
                        color = Color.White.copy(alpha = 0.92f),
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
        border = BorderStroke(1.dp, GroovyInk.copy(alpha = 0.16f))
    ) {
        Box(
            modifier = Modifier
                .fillMaxWidth()
                .background(
                    Brush.horizontalGradient(
                        colors = listOf(
                            GroovyCream,
                            GroovyButter.copy(alpha = 0.55f),
                            GroovySage.copy(alpha = 0.30f)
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
                        fontSize = 14.sp,
                        fontWeight = FontWeight.ExtraBold,
                        color = GroovyInk
                    )
                    Text(
                        text = "Dapatkan bonus menarik untuk\nAnda dan teman yang bergabung.",
                        fontSize = 10.5.sp,
                        lineHeight = 14.sp,
                        color = GroovyInk.copy(alpha = 0.80f)
                    )
                    Row(
                        modifier = Modifier
                            .padding(top = 3.dp)
                            .height(33.dp)
                            .clip(CircleShape)
                            .background(GroovyOrange)
                            .border(1.2.dp, GroovyInk, CircleShape)
                            .clickable(role = Role.Button, onClick = onInvite)
                            .padding(horizontal = 14.dp),
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.spacedBy(6.dp)
                    ) {
                        Text(
                            text = "Undang Teman",
                            fontSize = 11.5.sp,
                            fontWeight = FontWeight.Bold,
                            color = Color.White
                        )
                        VectorSymbol(
                            symbol = UiSymbol.ArrowRight,
                            tint = Color.White,
                            size = 12.dp
                        )
                    }
                }

                coil.compose.SubcomposeAsyncImage(
                    model = "https://i.supaimg.com/bffacf42-0e07-4b00-af45-123648e402b8/022d76c4-86d2-49d0-9766-081c681e3eb4.png",
                    contentDescription = "Ilustrasi Kado Undangan",
                    contentScale = ContentScale.Fit,
                    modifier = Modifier.size(76.dp)
                )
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
    val isDark = scheme.background.red < 0.25f
    val ink = if (isDark) scheme.onBackground else GroovyInk
    val tileBg = if (isDark) scheme.surface else GroovySurface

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
                fontSize = 15.5.sp,
                fontWeight = FontWeight.ExtraBold,
                color = ink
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
                    color = GroovyOrange
                )
                VectorSymbol(
                    symbol = UiSymbol.ChevronRight,
                    tint = GroovyOrange,
                    size = 13.dp
                )
            }
        }

        // Baris 1 Bento Grid (4 Kolom) dengan stiker ilustrasi 70s Groovy tanpa lingkaran border kaku
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.spacedBy(8.dp)
        ) {
            BentoMenuTile(
                label = "Keamanan\nAkun",
                icon = { GroovyShieldSticker() },
                onClick = onOpenSecurity,
                modifier = Modifier.weight(1f)
            )

            BentoMenuTile(
                label = "Notifikasi",
                badgeCount = notificationCount,
                icon = { GroovyBellSticker() },
                onClick = {},
                modifier = Modifier.weight(1f)
            )

            BentoMenuTile(
                label = "Metode\nPembayaran",
                icon = { GroovyWalletSticker() },
                onClick = {},
                modifier = Modifier.weight(1f)
            )

            BentoMenuTile(
                label = "Donasi Saya",
                icon = { GroovyDonationSticker() },
                onClick = {},
                modifier = Modifier.weight(1f)
            )
        }

        // Baris 2 Bento Grid: Pencapaian, Bantuan & Dukungan, Mode Gelap
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.spacedBy(8.dp)
        ) {
            BentoMenuTile(
                label = "Pencapaian",
                icon = { GroovyTrophySticker() },
                onClick = {},
                modifier = Modifier.weight(1f)
            )

            BentoMenuTile(
                label = "Bantuan &\nDukungan",
                icon = { GroovySupportSticker() },
                onClick = {},
                modifier = Modifier.weight(1f)
            )

            Surface(
                onClick = { onDarkThemeChange(!darkTheme) },
                shape = RoundedCornerShape(16.dp),
                color = tileBg,
                border = BorderStroke(1.dp, ink.copy(alpha = 0.14f)),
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
                        GroovyMoonSticker()

                        Text(
                            text = "Mode Gelap",
                            fontSize = 11.sp,
                            fontWeight = FontWeight.Bold,
                            color = ink,
                            maxLines = 1,
                            overflow = TextOverflow.Ellipsis
                        )
                    }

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
    val isDark = scheme.background.red < 0.25f
    val ink = if (isDark) scheme.onBackground else GroovyInk
    val tileBg = if (isDark) scheme.surface else GroovySurface

    Box(modifier = modifier.height(88.dp)) {
        Surface(
            onClick = onClick,
            shape = RoundedCornerShape(16.dp),
            color = tileBg,
            border = BorderStroke(1.dp, ink.copy(alpha = 0.14f)),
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
                icon()

                Spacer(Modifier.height(6.dp))

                Text(
                    text = label,
                    fontSize = 10.sp,
                    lineHeight = 12.5.sp,
                    fontWeight = FontWeight.SemiBold,
                    color = ink,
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
                    .background(GroovyOrange)
                    .border(1.2.dp, GroovyInk, CircleShape),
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

// ── Stiker Ilustrasi 70s Groovy (Tanpa border lingkaran kaku) ──

@Composable
private fun GroovyCrownSticker() {
    Canvas(modifier = Modifier.size(15.dp)) {
        val w = size.width
        val h = size.height
        val outline = Stroke(width = 1.2.dp.toPx(), cap = StrokeCap.Round, join = StrokeJoin.Round)
        val crown = Path().apply {
            moveTo(w * 0.14f, h * 0.78f)
            lineTo(w * 0.18f, h * 0.30f)
            lineTo(w * 0.38f, h * 0.52f)
            lineTo(w * 0.50f, h * 0.22f)
            lineTo(w * 0.62f, h * 0.52f)
            lineTo(w * 0.82f, h * 0.30f)
            lineTo(w * 0.86f, h * 0.78f)
            close()
        }
        drawPath(crown, GroovyMarigold)
        drawPath(crown, GroovyInk, style = outline)
    }
}

@Composable
private fun GroovyStarSticker() {
    Canvas(modifier = Modifier.size(19.dp)) {
        val cx = size.width / 2f
        val cy = size.height / 2f
        val outerR = size.minDimension * 0.45f
        val innerR = outerR * 0.48f
        val path = Path()
        for (i in 0 until 10) {
            val r = if (i % 2 == 0) outerR else innerR
            val angle = -PI / 2.0 + i * PI / 5.0
            val x = cx + cos(angle).toFloat() * r
            val y = cy + sin(angle).toFloat() * r
            if (i == 0) path.moveTo(x, y) else path.lineTo(x, y)
        }
        path.close()
        drawPath(path, GroovyMarigold)
        drawPath(path, GroovyInk, style = Stroke(width = 1.2.dp.toPx(), join = StrokeJoin.Round))
    }
}

@Composable
private fun GroovyCameraSticker() {
    Canvas(modifier = Modifier.size(24.dp)) {
        val w = size.width
        val h = size.height
        val outline = Stroke(width = 1.3.dp.toPx(), cap = StrokeCap.Round, join = StrokeJoin.Round)
        drawRoundRect(
            color = GroovyButter,
            topLeft = Offset(w * 0.12f, h * 0.26f),
            size = Size(w * 0.76f, h * 0.56f),
            cornerRadius = CornerRadius(5.dp.toPx())
        )
        drawRoundRect(
            color = GroovyInk,
            topLeft = Offset(w * 0.12f, h * 0.26f),
            size = Size(w * 0.76f, h * 0.56f),
            cornerRadius = CornerRadius(5.dp.toPx()),
            style = outline
        )
        drawCircle(GroovySage, w * 0.16f, Offset(w * 0.50f, h * 0.54f))
        drawCircle(GroovyInk, w * 0.16f, Offset(w * 0.50f, h * 0.54f), style = outline)
    }
}

@Composable
private fun GroovyShieldSticker(size: Dp = 32.dp) {
    Canvas(modifier = Modifier.size(size)) {
        val w = this.size.width
        val h = this.size.height
        val outline = Stroke(width = 1.35.dp.toPx(), cap = StrokeCap.Round, join = StrokeJoin.Round)
        val shield = Path().apply {
            moveTo(w * 0.50f, h * 0.12f)
            lineTo(w * 0.82f, h * 0.24f)
            quadraticTo(w * 0.82f, h * 0.64f, w * 0.50f, h * 0.88f)
            quadraticTo(w * 0.18f, h * 0.64f, w * 0.18f, h * 0.24f)
            close()
        }
        drawPath(shield, GroovySage)
        drawPath(shield, GroovyInk, style = outline)
        drawIntroHeart(w * 0.50f, h * 0.48f, w * 0.24f, GroovyButter)
    }
}

@Composable
private fun GroovyBellSticker(size: Dp = 32.dp) {
    Canvas(modifier = Modifier.size(size)) {
        val w = this.size.width
        val h = this.size.height
        val outline = Stroke(width = 1.35.dp.toPx(), cap = StrokeCap.Round, join = StrokeJoin.Round)
        val bell = Path().apply {
            moveTo(w * 0.24f, h * 0.68f)
            cubicTo(w * 0.24f, h * 0.24f, w * 0.76f, h * 0.24f, w * 0.76f, h * 0.68f)
            lineTo(w * 0.84f, h * 0.74f)
            lineTo(w * 0.16f, h * 0.74f)
            close()
        }
        drawPath(bell, GroovyMarigold)
        drawPath(bell, GroovyInk, style = outline)
        drawCircle(GroovyOrange, w * 0.09f, Offset(w * 0.50f, h * 0.82f))
        drawCircle(GroovyInk, w * 0.09f, Offset(w * 0.50f, h * 0.82f), style = outline)
    }
}

@Composable
private fun GroovyWalletSticker(size: Dp = 32.dp) {
    Canvas(modifier = Modifier.size(size)) {
        val w = this.size.width
        val h = this.size.height
        val outline = Stroke(width = 1.35.dp.toPx(), cap = StrokeCap.Round, join = StrokeJoin.Round)
        drawRoundRect(
            color = GroovyButter,
            topLeft = Offset(w * 0.16f, h * 0.26f),
            size = Size(w * 0.68f, h * 0.50f),
            cornerRadius = CornerRadius(7.dp.toPx())
        )
        drawRoundRect(
            color = GroovyInk,
            topLeft = Offset(w * 0.16f, h * 0.26f),
            size = Size(w * 0.68f, h * 0.50f),
            cornerRadius = CornerRadius(7.dp.toPx()),
            style = outline
        )
        drawRoundRect(
            color = GroovyOrange,
            topLeft = Offset(w * 0.58f, h * 0.42f),
            size = Size(w * 0.26f, h * 0.18f),
            cornerRadius = CornerRadius(4.dp.toPx())
        )
        drawRoundRect(
            color = GroovyInk,
            topLeft = Offset(w * 0.58f, h * 0.42f),
            size = Size(w * 0.26f, h * 0.18f),
            cornerRadius = CornerRadius(4.dp.toPx()),
            style = outline
        )
    }
}

@Composable
private fun GroovyDonationSticker(size: Dp = 32.dp) {
    Canvas(modifier = Modifier.size(size)) {
        val w = this.size.width
        val h = this.size.height
        val outline = Stroke(width = 1.35.dp.toPx(), cap = StrokeCap.Round, join = StrokeJoin.Round)
        drawIntroHeart(w * 0.50f, h * 0.42f, w * 0.36f, GroovyOrange)
        val hand = Path().apply {
            moveTo(w * 0.18f, h * 0.72f)
            quadraticTo(w * 0.50f, h * 0.86f, w * 0.82f, h * 0.68f)
            lineTo(w * 0.78f, h * 0.82f)
            quadraticTo(w * 0.48f, h * 0.94f, w * 0.18f, h * 0.80f)
            close()
        }
        drawPath(hand, GroovyButter)
        drawPath(hand, GroovyInk, style = outline)
    }
}

@Composable
private fun GroovyTrophySticker(size: Dp = 32.dp) {
    Canvas(modifier = Modifier.size(size)) {
        val w = this.size.width
        val h = this.size.height
        val outline = Stroke(width = 1.35.dp.toPx(), cap = StrokeCap.Round, join = StrokeJoin.Round)
        val cup = Path().apply {
            moveTo(w * 0.26f, h * 0.20f)
            lineTo(w * 0.74f, h * 0.20f)
            quadraticTo(w * 0.72f, h * 0.56f, w * 0.50f, h * 0.60f)
            quadraticTo(w * 0.28f, h * 0.56f, w * 0.26f, h * 0.20f)
            close()
        }
        drawPath(cup, GroovyMarigold)
        drawPath(cup, GroovyInk, style = outline)
        drawLine(GroovyInk, Offset(w * 0.50f, h * 0.60f), Offset(w * 0.50f, h * 0.78f), 1.6.dp.toPx(), StrokeCap.Round)
        drawRoundRect(GroovyOrange, Offset(w * 0.32f, h * 0.76f), Size(w * 0.36f, h * 0.10f), CornerRadius(3.dp.toPx()))
        drawRoundRect(GroovyInk, Offset(w * 0.32f, h * 0.76f), Size(w * 0.36f, h * 0.10f), CornerRadius(3.dp.toPx()), style = outline)
    }
}

@Composable
private fun GroovySupportSticker(size: Dp = 32.dp) {
    Canvas(modifier = Modifier.size(size)) {
        val w = this.size.width
        val h = this.size.height
        val outline = Stroke(width = 1.35.dp.toPx(), cap = StrokeCap.Round, join = StrokeJoin.Round)
        val bubble = Path().apply {
            moveTo(w * 0.20f, h * 0.72f)
            cubicTo(w * 0.08f, h * 0.52f, w * 0.16f, h * 0.18f, w * 0.50f, h * 0.18f)
            cubicTo(w * 0.84f, h * 0.18f, w * 0.92f, h * 0.68f, w * 0.54f, h * 0.72f)
            lineTo(w * 0.30f, h * 0.86f)
            lineTo(w * 0.32f, h * 0.72f)
            close()
        }
        drawPath(bubble, GroovyViolet.copy(alpha = 0.85f))
        drawPath(bubble, GroovyInk, style = outline)
        drawIntroSparkle(w * 0.50f, h * 0.46f, w * 0.26f, GroovyButter)
    }
}

@Composable
private fun GroovyMoonSticker(size: Dp = 32.dp) {
    Canvas(modifier = Modifier.size(size)) {
        val w = this.size.width
        val h = this.size.height
        val outline = Stroke(width = 1.35.dp.toPx(), cap = StrokeCap.Round, join = StrokeJoin.Round)
        val moon = Path().apply {
            moveTo(w * 0.56f, h * 0.16f)
            cubicTo(w * 0.22f, h * 0.20f, w * 0.22f, h * 0.80f, w * 0.62f, h * 0.82f)
            cubicTo(w * 0.42f, h * 0.72f, w * 0.42f, h * 0.30f, w * 0.56f, h * 0.16f)
            close()
        }
        drawPath(moon, GroovyButter)
        drawPath(moon, GroovyInk, style = outline)
        drawIntroSparkle(w * 0.72f, h * 0.36f, w * 0.20f, GroovyMarigold)
    }
}

@Composable
private fun GroovyLogoutSticker(size: Dp = 18.dp) {
    Canvas(modifier = Modifier.size(size)) {
        val w = this.size.width
        val h = this.size.height
        val stroke = Stroke(width = 1.6.dp.toPx(), cap = StrokeCap.Round, join = StrokeJoin.Round)
        val door = Path().apply {
            moveTo(w * 0.52f, h * 0.18f)
            lineTo(w * 0.22f, h * 0.18f)
            lineTo(w * 0.22f, h * 0.82f)
            lineTo(w * 0.52f, h * 0.82f)
        }
        drawPath(door, GroovyOrange, style = stroke)
        drawLine(GroovyOrange, Offset(w * 0.44f, h * 0.50f), Offset(w * 0.84f, h * 0.50f), 1.6.dp.toPx(), StrokeCap.Round)
        drawLine(GroovyOrange, Offset(w * 0.68f, h * 0.34f), Offset(w * 0.84f, h * 0.50f), 1.6.dp.toPx(), StrokeCap.Round)
        drawLine(GroovyOrange, Offset(w * 0.68f, h * 0.66f), Offset(w * 0.84f, h * 0.50f), 1.6.dp.toPx(), StrokeCap.Round)
    }
}
