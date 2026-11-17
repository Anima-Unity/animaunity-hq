package com.example.animaunity_android_rust.app.debug

import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.animateColorAsState
import androidx.compose.animation.core.animateDpAsState
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ColumnScope
import androidx.compose.foundation.layout.ExperimentalLayoutApi
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.IntrinsicSize
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.selection.selectable
import androidx.compose.foundation.selection.selectableGroup
import androidx.compose.foundation.selection.toggleable
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.CornerBasedShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.ArrowBack
import androidx.compose.material.icons.automirrored.filled.ArrowForward
import androidx.compose.material.icons.filled.AccountBox
import androidx.compose.material.icons.filled.AccountCircle
import androidx.compose.material.icons.filled.Add
import androidx.compose.material.icons.filled.Call
import androidx.compose.material.icons.filled.CheckCircle
import androidx.compose.material.icons.filled.Close
import androidx.compose.material.icons.filled.Delete
import androidx.compose.material.icons.filled.Edit
import androidx.compose.material.icons.filled.Email
import androidx.compose.material.icons.filled.Face
import androidx.compose.material.icons.filled.Favorite
import androidx.compose.material.icons.filled.FavoriteBorder
import androidx.compose.material.icons.filled.Home
import androidx.compose.material.icons.filled.Info
import androidx.compose.material.icons.filled.KeyboardArrowDown
import androidx.compose.material.icons.filled.LocationOn
import androidx.compose.material.icons.filled.Lock
import androidx.compose.material.icons.filled.MoreVert
import androidx.compose.material.icons.filled.Notifications
import androidx.compose.material.icons.filled.PlayArrow
import androidx.compose.material.icons.filled.Search
import androidx.compose.material.icons.filled.Settings
import androidx.compose.material.icons.filled.Share
import androidx.compose.material.icons.filled.Star
import androidx.compose.material.icons.filled.ThumbUp
import androidx.compose.material.icons.filled.Warning
import androidx.compose.material3.Badge
import androidx.compose.material3.BadgedBox
import androidx.compose.material3.Checkbox
import androidx.compose.material3.CheckboxDefaults
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.LinearProgressIndicator
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.OutlinedTextFieldDefaults
import androidx.compose.material3.RadioButton
import androidx.compose.material3.RadioButtonDefaults
import androidx.compose.material3.Slider
import androidx.compose.material3.SliderDefaults
import androidx.compose.material3.Surface
import androidx.compose.material3.Switch
import androidx.compose.material3.SwitchDefaults
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Rect
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.PathOperation
import androidx.compose.ui.graphics.Shape
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.graphics.luminance
import androidx.compose.ui.graphics.painter.ColorPainter
import androidx.compose.ui.graphics.toArgb
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.heading
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.semantics.stateDescription
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import coil.compose.AsyncImage
import com.example.animaunity_android_rust.core.bridge.AnimaRustBridge
import com.example.animaunity_android_rust.core.designsystem.components.AnimaCard
import com.example.animaunity_android_rust.core.designsystem.components.AnimaCardVariant
import com.example.animaunity_android_rust.core.designsystem.components.AnimaGoogleButton
import com.example.animaunity_android_rust.core.designsystem.components.AnimaOrDivider
import com.example.animaunity_android_rust.core.designsystem.components.AnimaOtpField
import com.example.animaunity_android_rust.core.designsystem.components.AnimaPrimaryButton
import com.example.animaunity_android_rust.core.designsystem.components.AnimaSecondaryButton
import com.example.animaunity_android_rust.core.designsystem.components.AnimaTertiaryButton
import com.example.animaunity_android_rust.core.designsystem.components.AnimaTextField
import com.example.animaunity_android_rust.core.designsystem.components.UiSymbol
import com.example.animaunity_android_rust.core.designsystem.components.VectorSymbol
import com.example.animaunity_android_rust.core.designsystem.illustrations.AnimaBrandMark
import com.example.animaunity_android_rust.core.designsystem.illustrations.drawIntroHeart
import com.example.animaunity_android_rust.core.designsystem.illustrations.drawIntroPaw
import com.example.animaunity_android_rust.core.designsystem.theme.AnimaTheme
import com.example.animaunity_android_rust.core.designsystem.theme.ErrorContainer
import com.example.animaunity_android_rust.core.designsystem.theme.ErrorRed
import com.example.animaunity_android_rust.core.designsystem.theme.InfoBlue
import com.example.animaunity_android_rust.core.designsystem.theme.InfoContainer
import com.example.animaunity_android_rust.core.designsystem.theme.RetroCocoa
import com.example.animaunity_android_rust.core.designsystem.theme.RetroLavender
import com.example.animaunity_android_rust.core.designsystem.theme.RetroMint
import com.example.animaunity_android_rust.core.designsystem.theme.RetroOrange
import com.example.animaunity_android_rust.core.designsystem.theme.RetroPink
import com.example.animaunity_android_rust.core.designsystem.theme.RetroYellow
import com.example.animaunity_android_rust.core.designsystem.theme.SuccessContainer
import com.example.animaunity_android_rust.core.designsystem.theme.SuccessGreen
import com.example.animaunity_android_rust.core.designsystem.theme.WarningAmber
import com.example.animaunity_android_rust.core.designsystem.theme.WarningContainer
import com.example.animaunity_android_rust.core.designsystem.theme.inkStrong
import java.util.Locale
import kotlin.math.cos
import kotlin.math.roundToInt
import kotlin.math.sin

private object ShowcaseAssets {
    private const val BASE = "https://i.supaimg.com/bffacf42-0e07-4b00-af45-123648e402b8"

    const val MASCOT = "$BASE/4987030b-9dd0-4bdc-be10-b4050c7ef88c.png"
    const val CAT_PHOTO = "$BASE/493b117f-2141-4e50-aff4-b1df02617530.png"
    const val COMMUNITY = "$BASE/06c7dcad-8b61-4806-9fcc-a4e8194eda7a.png"
}

@OptIn(ExperimentalLayoutApi::class)
@Composable
fun DesignSystemShowcase(
    darkTheme: Boolean,
    onDarkThemeChange: (Boolean) -> Unit
) {
    var petName by rememberSaveable { mutableStateOf("") }
    var searchQuery by rememberSaveable { mutableStateOf("") }
    var passwordText by rememberSaveable { mutableStateOf("anima2026") }
    var otpCode by rememberSaveable { mutableStateOf("482") }
    var rustResult by rememberSaveable { mutableStateOf("Rust belum dipanggil") }

    val scheme = MaterialTheme.colorScheme

    Column(
        modifier = Modifier
            .fillMaxSize()
            .background(
                Brush.verticalGradient(
                    listOf(
                        scheme.tertiaryContainer.copy(alpha = 0.28f),
                        scheme.background
                    )
                )
            )
            .statusBarsPadding()
            .verticalScroll(rememberScrollState())
            .padding(horizontal = 16.dp, vertical = 12.dp),
        verticalArrangement = Arrangement.spacedBy(14.dp)
    ) {
        // ── Header: Brand + Retro Theme Toggle ───────────────────────
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            AnimaBrandMark(textColor = scheme.inkStrong)
            ThemeToggle(darkTheme = darkTheme, onDarkThemeChange = onDarkThemeChange)
        }

        // ── Hero: Retro Vintage Modern ───────────────────────────────
        ShowcaseHero()

        // ── 01 · Color System ────────────────────────────────────────
        ShowcaseSection(
            index = "01",
            title = "Color System",
            icon = { BadgeIcon(Icons.Default.Star) }
        ) {
            ShowcaseLabel("Brand & Playful Palette")
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                ColorSwatch("Primary", RetroOrange, Modifier.weight(1f))
                ColorSwatch("Secondary", RetroMint, Modifier.weight(1f))
                ColorSwatch("Accent", RetroYellow, Modifier.weight(1f))
                ColorSwatch("Tertiary", RetroLavender, Modifier.weight(1f))
                ColorSwatch("Ink", RetroCocoa, Modifier.weight(1f))
            }

            ShowcaseLabel("Semantic Palette")
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                ColorSwatch("Success", SuccessGreen, Modifier.weight(1f))
                ColorSwatch("Warning", WarningAmber, Modifier.weight(1f))
                ColorSwatch("Error", ErrorRed, Modifier.weight(1f))
                ColorSwatch("Info", InfoBlue, Modifier.weight(1f))
                ColorSwatch("Pink", RetroPink, Modifier.weight(1f))
            }
        }

        // ── 02 · Typography ──────────────────────────────────────────
        ShowcaseSection(
            index = "02",
            title = "Typography",
            icon = {
                Text(
                    text = "Aa",
                    style = MaterialTheme.typography.titleMedium,
                    fontWeight = FontWeight.Bold,
                    color = scheme.onPrimaryContainer
                )
            }
        ) {
            Text(
                text = "Together for a kinder tomorrow.",
                style = MaterialTheme.typography.headlineMedium,
                fontWeight = FontWeight.ExtraBold,
                color = scheme.inkStrong
            )
            Text(
                text = "H1 · Bold 28/34",
                style = MaterialTheme.typography.headlineLarge,
                color = scheme.inkStrong
            )
            Text(
                text = "H2 · SemiBold 20/26",
                style = MaterialTheme.typography.headlineSmall,
                color = scheme.inkStrong
            )
            Text(
                text = "Body · Regular — Warm organic readability across light & espresso dark surfaces.",
                style = MaterialTheme.typography.bodyLarge,
                color = scheme.onSurface
            )
            Text(
                text = "OVERLINE • BADGES • RETRO LABELS",
                style = MaterialTheme.typography.labelSmall,
                color = scheme.onSurfaceVariant
            )
        }

        // ── 03 · Buttons & Controls ──────────────────────────────────
        ShowcaseSection(
            index = "03",
            title = "Buttons & Controls",
            icon = { BadgeIcon(Icons.Default.ThumbUp) }
        ) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(10.dp),
                verticalAlignment = Alignment.CenterVertically
            ) {
                Box(modifier = Modifier.weight(1f)) {
                    AnimaPrimaryButton(label = "Primary", onClick = {})
                }
                Box(modifier = Modifier.weight(1f)) {
                    AnimaSecondaryButton(label = "Secondary", onClick = {})
                }
            }
            AnimaGoogleButton(label = "Continue with Google", onClick = {})
            AnimaOrDivider()
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceEvenly,
                verticalAlignment = Alignment.CenterVertically
            ) {
                AnimaTertiaryButton(label = "Ghost Button", onClick = {})
                Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    RetroCircleAction(
                        icon = Icons.Default.Favorite,
                        tint = RetroOrange,
                        contentDescription = "Favorite"
                    )
                    RetroCircleAction(
                        icon = Icons.Default.Star,
                        tint = scheme.inkStrong,
                        contentDescription = "Bookmark"
                    )
                    RetroCircleAction(
                        icon = Icons.Default.Share,
                        tint = scheme.inkStrong,
                        contentDescription = "Share"
                    )
                }
            }
        }

        // ── 04 · Cards ───────────────────────────────────────────────
        ShowcaseSection(
            index = "04",
            title = "Cards",
            icon = { BadgeIcon(Icons.Default.AccountBox) }
        ) {
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .height(IntrinsicSize.Min),
                horizontalArrangement = Arrangement.spacedBy(10.dp)
            ) {
                AnimaCard(
                    modifier = Modifier
                        .weight(1f)
                        .fillMaxHeight(),
                    variant = AnimaCardVariant.Elevated,
                    onClick = {}
                ) {
                    Column {
                        Box(
                            modifier = Modifier
                                .fillMaxWidth()
                                .height(98.dp)
                        ) {
                            ShowcaseImage(
                                url = ShowcaseAssets.CAT_PHOTO,
                                contentDescription = "Milo kucing",
                                modifier = Modifier
                                    .fillMaxSize()
                                    .clip(RoundedCornerShape(topStart = 20.dp, topEnd = 20.dp))
                            )
                            Box(
                                modifier = Modifier
                                    .align(Alignment.TopEnd)
                                    .padding(8.dp)
                                    .size(28.dp)
                                    .clip(CircleShape)
                                    .background(scheme.surface)
                                    .border(1.dp, scheme.outline, CircleShape),
                                contentAlignment = Alignment.Center
                            ) {
                                Icon(
                                    imageVector = Icons.Default.Favorite,
                                    contentDescription = "Favorit",
                                    tint = RetroOrange,
                                    modifier = Modifier.size(14.dp)
                                )
                            }
                        }
                        Column(
                            modifier = Modifier.padding(12.dp),
                            verticalArrangement = Arrangement.spacedBy(2.dp)
                        ) {
                            Text(
                                text = "Milo ♂",
                                style = MaterialTheme.typography.titleSmall,
                                fontWeight = FontWeight.Bold,
                                color = scheme.inkStrong
                            )
                            Text(
                                text = "2 tahun • Kucing",
                                style = MaterialTheme.typography.bodySmall,
                                color = scheme.onSurfaceVariant
                            )
                        }
                    }
                }

                AnimaCard(
                    modifier = Modifier
                        .weight(1.1f)
                        .fillMaxHeight(),
                    variant = AnimaCardVariant.Tonal,
                    onClick = {}
                ) {
                    Column(
                        modifier = Modifier.padding(14.dp),
                        verticalArrangement = Arrangement.spacedBy(8.dp)
                    ) {
                        Row(
                            verticalAlignment = Alignment.CenterVertically,
                            horizontalArrangement = Arrangement.spacedBy(8.dp)
                        ) {
                            ShowcaseImage(
                                url = ShowcaseAssets.COMMUNITY,
                                contentDescription = null,
                                modifier = Modifier
                                    .size(40.dp)
                                    .clip(RoundedCornerShape(12.dp))
                            )
                            Text(
                                text = "Bantu Hewan yang Membutuhkan!",
                                style = MaterialTheme.typography.titleSmall,
                                fontWeight = FontWeight.Bold,
                                color = scheme.inkStrong,
                                maxLines = 2
                            )
                        }
                        LinearProgressIndicator(
                            progress = { 0.68f },
                            modifier = Modifier
                                .fillMaxWidth()
                                .height(8.dp)
                                .clip(CircleShape),
                            color = RetroOrange,
                            trackColor = scheme.surface
                        )
                        Text(
                            text = "68% • Rp 12.500.000",
                            style = MaterialTheme.typography.labelMedium,
                            fontWeight = FontWeight.SemiBold,
                            color = scheme.onSurface
                        )
                    }
                }
            }

            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(10.dp)
            ) {
                AnimaCard(modifier = Modifier.weight(1f), variant = AnimaCardVariant.Outlined) {
                    Column(
                        modifier = Modifier.padding(14.dp),
                        verticalArrangement = Arrangement.spacedBy(4.dp)
                    ) {
                        Text(
                            "Retro Outlined",
                            style = MaterialTheme.typography.titleSmall,
                            fontWeight = FontWeight.Bold,
                            color = scheme.inkStrong
                        )
                        Text(
                            "Crisp ink border",
                            style = MaterialTheme.typography.bodySmall,
                            color = scheme.onSurfaceVariant
                        )
                    }
                }
                AnimaCard(modifier = Modifier.weight(1f), variant = AnimaCardVariant.Accent) {
                    Column(
                        modifier = Modifier.padding(14.dp),
                        verticalArrangement = Arrangement.spacedBy(4.dp)
                    ) {
                        Text(
                            "Warm Accent",
                            style = MaterialTheme.typography.titleSmall,
                            fontWeight = FontWeight.Bold,
                            color = scheme.inkStrong
                        )
                        Text(
                            "Cream & peach wash",
                            style = MaterialTheme.typography.bodySmall,
                            color = scheme.onSurfaceVariant
                        )
                    }
                }
            }
        }

        // ── 05 · Input Fields ────────────────────────────────────────
        ShowcaseSection(
            index = "05",
            title = "Input Fields",
            icon = { BadgeIcon(Icons.Default.Edit) }
        ) {
            ShowcaseSearchField(
                value = searchQuery,
                onValueChange = { searchQuery = it },
                placeholder = "Cari hewan atau shelter..."
            )
            AnimaTextField(
                value = petName,
                onValueChange = { petName = it },
                label = "Nama Hewan Kesayangan",
                placeholder = "Contoh: Milo",
                hint = "Gunakan nama panggilan sehari-hari",
                success = petName.length >= 3
            )
            AnimaTextField(
                value = passwordText,
                onValueChange = { passwordText = it },
                label = "Kata Sandi",
                isPassword = true
            )
            AnimaOtpField(
                value = otpCode,
                onValueChange = { otpCode = it }
            )
        }

        // ── 06 · Badges & Chips ──────────────────────────────────────
        ShowcaseSection(
            index = "06",
            title = "Badges & Chips",
            icon = { BadgeIcon(Icons.Default.CheckCircle) }
        ) {
            FlowRow(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(8.dp),
                verticalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                StatusChip(
                    label = "Adopted",
                    container = ErrorContainer,
                    content = RetroCocoa
                ) {
                    Icon(
                        imageVector = Icons.Default.Favorite,
                        contentDescription = null,
                        tint = RetroOrange,
                        modifier = Modifier.size(15.dp)
                    )
                }
                StatusChip(
                    label = "Available",
                    container = SuccessContainer,
                    content = RetroCocoa
                ) {
                    Box(
                        modifier = Modifier
                            .size(9.dp)
                            .clip(CircleShape)
                            .background(SuccessGreen)
                    )
                }
                StatusChip(
                    label = "Featured",
                    container = WarningContainer,
                    content = RetroCocoa
                ) {
                    Icon(
                        imageVector = Icons.Default.Star,
                        contentDescription = null,
                        tint = WarningAmber,
                        modifier = Modifier.size(15.dp)
                    )
                }
                StatusChip(
                    label = "New",
                    container = RetroLavender.copy(alpha = 0.25f),
                    content = scheme.onSurface
                ) {
                    Canvas(modifier = Modifier.size(14.dp)) {
                        drawIntroPaw(size.width / 2f, size.height / 2f, size.minDimension, RetroLavender)
                    }
                }
            }
        }

        // ── 07–12 · Icons, Radius, Controls, Feedback, Avatars, Navigation
        IconsSection()
        RadiusSection()
        ControlsSection()
        FeedbackSection()
        AvatarsListSection()
        NavigationSection()

        // ── 13 · Rust Integration ────────────────────────────────────
        ShowcaseSection(
            index = "13",
            title = "Rust Integration",
            icon = {
                Text(
                    text = "</>",
                    style = MaterialTheme.typography.labelLarge,
                    fontWeight = FontWeight.Bold,
                    color = scheme.onPrimaryContainer
                )
            }
        ) {
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .clip(RoundedCornerShape(20.dp))
                    .background(scheme.surfaceVariant.copy(alpha = 0.65f))
                    .border(1.dp, scheme.outline, RoundedCornerShape(20.dp))
                    .padding(12.dp),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(12.dp)
            ) {
                Box(
                    modifier = Modifier
                        .size(40.dp)
                        .clip(CircleShape)
                        .background(scheme.inkStrong),
                    contentAlignment = Alignment.Center
                ) {
                    Text(
                        text = "R",
                        style = MaterialTheme.typography.titleMedium,
                        fontWeight = FontWeight.Bold,
                        color = scheme.background
                    )
                }
                Column(
                    modifier = Modifier.weight(1f),
                    verticalArrangement = Arrangement.spacedBy(2.dp)
                ) {
                    Text(
                        text = rustResult,
                        style = MaterialTheme.typography.titleSmall,
                        fontWeight = FontWeight.SemiBold,
                        color = scheme.onSurface,
                        maxLines = 3,
                        overflow = TextOverflow.Ellipsis
                    )
                    Text(
                        text = "Ketuk tombol untuk menjalankan fungsi Rust.",
                        style = MaterialTheme.typography.bodySmall,
                        color = scheme.onSurfaceVariant
                    )
                }
                CompactActionButton(
                    label = "Call Rust",
                    onClick = {
                        rustResult = runCatching {
                            AnimaRustBridge.ensureInitialized()
                            AnimaRustBridge.greet("Anima Unity")
                        }.fold(
                            onSuccess = { it },
                            onFailure = { "Rust error: ${it.message ?: it.javaClass.simpleName}" }
                        )
                    }
                )
            }
        }

        Spacer(Modifier.navigationBarsPadding().height(8.dp))
    }
}

// ─────────────────────────────────────────────────────────────────────
// Hero (Retro Rainbow & Warm Philosophy)
// ─────────────────────────────────────────────────────────────────────

@Composable
private fun ShowcaseHero() {
    val scheme = MaterialTheme.colorScheme

    AnimaCard(
        modifier = Modifier.fillMaxWidth(),
        variant = AnimaCardVariant.Accent,
        highlighted = true
    ) {
        Box(
            modifier = Modifier
                .fillMaxWidth()
                .heightIn(min = 200.dp)
        ) {
            // Dekorasi pelangi & kilau retro di latar belakang
            Canvas(modifier = Modifier.matchParentSize()) {
                val rainbowColors = listOf(
                    RetroOrange.copy(alpha = 0.25f),
                    RetroYellow.copy(alpha = 0.28f),
                    RetroMint.copy(alpha = 0.26f),
                    RetroLavender.copy(alpha = 0.22f)
                )
                val arcCenter = Offset(size.width * 0.86f, size.height * 0.96f)
                rainbowColors.forEachIndexed { idx, color ->
                    val r = size.height * (0.85f - idx * 0.12f)
                    drawArc(
                        color = color,
                        startAngle = 180f,
                        sweepAngle = 110f,
                        useCenter = false,
                        topLeft = Offset(arcCenter.x - r, arcCenter.y - r),
                        size = Size(r * 2f, r * 2f),
                        style = Stroke(width = 12.dp.toPx(), cap = StrokeCap.Round)
                    )
                }
                drawIntroHeart(
                    cx = size.width * 0.62f,
                    cy = size.height * 0.22f,
                    s = 20.dp.toPx(),
                    color = RetroOrange.copy(alpha = 0.45f)
                )
            }

            Column(
                modifier = Modifier
                    .align(Alignment.CenterStart)
                    .fillMaxWidth(0.64f)
                    .padding(start = 18.dp, top = 18.dp, bottom = 18.dp),
                verticalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                Text(
                    text = "Together for a kinder tomorrow",
                    style = MaterialTheme.typography.headlineSmall,
                    fontWeight = FontWeight.ExtraBold,
                    color = scheme.inkStrong,
                    modifier = Modifier.semantics { heading() }
                )
                Text(
                    text = "A modern superapp for animal welfare, with a retro touch that brings warmth, hope, and kindness.",
                    style = MaterialTheme.typography.bodySmall,
                    color = scheme.onSurface
                )
                Row(
                    horizontalArrangement = Arrangement.spacedBy(6.dp),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    listOf("Compassion", "Community").forEach { tag ->
                        Box(
                            modifier = Modifier
                                .clip(CircleShape)
                                .background(RetroYellow.copy(alpha = 0.45f))
                                .border(1.dp, scheme.onBackground.copy(alpha = 0.35f), CircleShape)
                                .padding(horizontal = 9.dp, vertical = 3.dp)
                        ) {
                            Text(
                                text = tag,
                                style = MaterialTheme.typography.labelSmall,
                                color = scheme.inkStrong
                            )
                        }
                    }
                }
            }

            ShowcaseImage(
                url = ShowcaseAssets.MASCOT,
                contentDescription = null,
                modifier = Modifier
                    .align(Alignment.BottomEnd)
                    .size(152.dp),
                contentScale = ContentScale.Fit,
                alignment = Alignment.BottomEnd
            )
        }
    }
}

@Composable
private fun RetroCircleAction(
    icon: ImageVector,
    tint: Color,
    contentDescription: String
) {
    val scheme = MaterialTheme.colorScheme
    Box(
        modifier = Modifier
            .size(38.dp)
            .clip(CircleShape)
            .background(scheme.surface)
            .border(1.2.dp, scheme.onBackground.copy(alpha = 0.75f), CircleShape)
            .clickable(role = Role.Button, onClick = {}),
        contentAlignment = Alignment.Center
    ) {
        Icon(
            imageVector = icon,
            contentDescription = contentDescription,
            tint = tint,
            modifier = Modifier.size(18.dp)
        )
    }
}

// ─────────────────────────────────────────────────────────────────────
// Accordion section
// ─────────────────────────────────────────────────────────────────────

@Composable
private fun ShowcaseSection(
    index: String,
    title: String,
    icon: @Composable () -> Unit,
    modifier: Modifier = Modifier,
    initiallyExpanded: Boolean = true,
    content: @Composable ColumnScope.() -> Unit
) {
    var expanded by rememberSaveable(title) { mutableStateOf(initiallyExpanded) }
    val chevronRotation by animateFloatAsState(
        targetValue = if (expanded) 180f else 0f,
        label = "sectionChevron"
    )
    val scheme = MaterialTheme.colorScheme

    AnimaCard(
        modifier = modifier.fillMaxWidth(),
        variant = AnimaCardVariant.Elevated
    ) {
        Column {
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .semantics { stateDescription = if (expanded) "Terbuka" else "Tertutup" }
                    .clickable(
                        onClickLabel = if (expanded) "Tutup $title" else "Buka $title",
                        role = Role.Button
                    ) { expanded = !expanded }
                    .padding(horizontal = 14.dp, vertical = 12.dp),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(12.dp)
            ) {
                Box(
                    modifier = Modifier
                        .size(40.dp)
                        .clip(CircleShape)
                        .background(scheme.primaryContainer)
                        .border(1.dp, scheme.outline, CircleShape),
                    contentAlignment = Alignment.Center
                ) { icon() }

                Text(
                    text = "$index · $title",
                    style = MaterialTheme.typography.titleMedium,
                    fontWeight = FontWeight.Bold,
                    color = scheme.inkStrong,
                    modifier = Modifier
                        .weight(1f)
                        .semantics { heading() }
                )

                Icon(
                    imageVector = Icons.Default.KeyboardArrowDown,
                    contentDescription = null,
                    tint = scheme.primary,
                    modifier = Modifier
                        .size(24.dp)
                        .graphicsLayer { rotationZ = chevronRotation }
                )
            }

            AnimatedVisibility(visible = expanded) {
                Column(
                    modifier = Modifier.padding(start = 14.dp, end = 14.dp, bottom = 14.dp),
                    verticalArrangement = Arrangement.spacedBy(12.dp)
                ) {
                    content()
                }
            }
        }
    }
}

// ─────────────────────────────────────────────────────────────────────
// Theme toggle (sun / moon)
// ─────────────────────────────────────────────────────────────────────

@Composable
private fun ThemeToggle(
    darkTheme: Boolean,
    onDarkThemeChange: (Boolean) -> Unit
) {
    val scheme = MaterialTheme.colorScheme

    Row(
        modifier = Modifier
            .clip(CircleShape)
            .background(scheme.surfaceVariant)
            .border(1.dp, scheme.outline, CircleShape)
            .padding(4.dp)
            .selectableGroup(),
        horizontalArrangement = Arrangement.spacedBy(2.dp)
    ) {
        ThemeToggleOption(
            selected = !darkTheme,
            label = "Mode terang",
            onClick = { onDarkThemeChange(false) }
        ) { tint -> SunIcon(tint) }
        ThemeToggleOption(
            selected = darkTheme,
            label = "Mode gelap",
            onClick = { onDarkThemeChange(true) }
        ) { tint -> MoonIcon(tint) }
    }
}

@Composable
private fun ThemeToggleOption(
    selected: Boolean,
    label: String,
    onClick: () -> Unit,
    icon: @Composable (tint: Color) -> Unit
) {
    val scheme = MaterialTheme.colorScheme
    val background by animateColorAsState(
        targetValue = if (selected) scheme.surface else Color.Transparent,
        label = "toggleBackground"
    )
    val tint by animateColorAsState(
        targetValue = if (selected) scheme.primary else scheme.onSurfaceVariant,
        label = "toggleTint"
    )

    Box(
        modifier = Modifier
            .size(width = 48.dp, height = 40.dp)
            .clip(CircleShape)
            .background(background)
            .selectable(selected = selected, role = Role.RadioButton, onClick = onClick)
            .semantics { contentDescription = label },
        contentAlignment = Alignment.Center
    ) {
        icon(tint)
    }
}

@Composable
private fun SunIcon(color: Color, modifier: Modifier = Modifier.size(20.dp)) {
    Canvas(modifier = modifier) {
        val c = center
        val min = size.minDimension
        drawCircle(color = color, radius = min * 0.22f, center = c)
        val inner = min * 0.34f
        val outer = min * 0.48f
        repeat(8) { i ->
            val angle = Math.toRadians(i * 45.0)
            val dx = cos(angle).toFloat()
            val dy = sin(angle).toFloat()
            drawLine(
                color = color,
                start = c + Offset(dx * inner, dy * inner),
                end = c + Offset(dx * outer, dy * outer),
                strokeWidth = min * 0.08f,
                cap = StrokeCap.Round
            )
        }
    }
}

@Composable
private fun MoonIcon(color: Color, modifier: Modifier = Modifier.size(20.dp)) {
    Canvas(modifier = modifier) {
        val r = size.minDimension * 0.42f
        val full = Path().apply { addOval(Rect(center = center, radius = r)) }
        val cut = Path().apply {
            addOval(Rect(center = center + Offset(r * 0.55f, -r * 0.45f), radius = r * 0.85f))
        }
        drawPath(Path.combine(PathOperation.Difference, full, cut), color)
    }
}

// ─────────────────────────────────────────────────────────────────────
// Small building blocks
// ─────────────────────────────────────────────────────────────────────

@Composable
private fun BadgeIcon(imageVector: ImageVector) {
    Icon(
        imageVector = imageVector,
        contentDescription = null,
        tint = MaterialTheme.colorScheme.primary,
        modifier = Modifier.size(21.dp)
    )
}

@Composable
private fun ShowcaseImage(
    url: String,
    contentDescription: String?,
    modifier: Modifier = Modifier,
    contentScale: ContentScale = ContentScale.Crop,
    alignment: Alignment = Alignment.Center
) {
    AsyncImage(
        model = url,
        contentDescription = contentDescription,
        modifier = modifier,
        placeholder = ColorPainter(MaterialTheme.colorScheme.surfaceVariant),
        contentScale = contentScale,
        alignment = alignment
    )
}

@Composable
private fun ShowcaseSearchField(
    value: String,
    onValueChange: (String) -> Unit,
    placeholder: String,
    modifier: Modifier = Modifier
) {
    val scheme = MaterialTheme.colorScheme

    OutlinedTextField(
        value = value,
        onValueChange = onValueChange,
        modifier = modifier.fillMaxWidth(),
        singleLine = true,
        shape = CircleShape,
        placeholder = { Text(placeholder) },
        leadingIcon = {
            Icon(
                imageVector = Icons.Default.Search,
                contentDescription = null,
                tint = scheme.primary
            )
        },
        trailingIcon = {
            if (value.isNotEmpty()) {
                IconButton(onClick = { onValueChange("") }) {
                    Icon(
                        imageVector = Icons.Default.Close,
                        contentDescription = "Hapus teks",
                        tint = scheme.onSurfaceVariant
                    )
                }
            }
        },
        colors = OutlinedTextFieldDefaults.colors(
            focusedBorderColor = scheme.primary,
            unfocusedBorderColor = scheme.outline,
            focusedContainerColor = scheme.surface,
            unfocusedContainerColor = scheme.surface
        )
    )
}

@Composable
private fun StatusChip(
    label: String,
    container: Color,
    content: Color,
    leading: @Composable () -> Unit
) {
    Row(
        modifier = Modifier
            .clip(CircleShape)
            .background(container)
            .border(1.dp, content.copy(alpha = 0.25f), CircleShape)
            .padding(horizontal = 12.dp, vertical = 7.dp),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.spacedBy(6.dp)
    ) {
        leading()
        Text(
            text = label,
            style = MaterialTheme.typography.labelLarge,
            fontWeight = FontWeight.SemiBold,
            color = content
        )
    }
}

@Composable
private fun CompactActionButton(
    label: String,
    onClick: () -> Unit,
    modifier: Modifier = Modifier
) {
    val scheme = MaterialTheme.colorScheme

    Row(
        modifier = modifier
            .heightIn(min = 44.dp)
            .clip(CircleShape)
            .background(scheme.primary)
            .clickable(onClickLabel = label, role = Role.Button, onClick = onClick)
            .padding(horizontal = 14.dp),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.spacedBy(4.dp)
    ) {
        Icon(
            imageVector = Icons.Default.PlayArrow,
            contentDescription = null,
            tint = scheme.onPrimary,
            modifier = Modifier.size(18.dp)
        )
        Text(
            text = label,
            style = MaterialTheme.typography.labelLarge,
            fontWeight = FontWeight.SemiBold,
            color = scheme.onPrimary
        )
    }
}

@Composable
private fun ColorSwatch(
    label: String,
    color: Color,
    modifier: Modifier = Modifier
) {
    val scheme = MaterialTheme.colorScheme
    val hex = "#%06X".format(Locale.ROOT, color.toArgb() and 0xFFFFFF)

    Column(
        modifier = modifier,
        horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.spacedBy(4.dp)
    ) {
        Box(
            modifier = Modifier
                .size(44.dp)
                .clip(CircleShape)
                .background(color)
                .border(1.2.dp, scheme.onBackground.copy(alpha = 0.35f), CircleShape)
        )
        Text(
            text = label,
            style = MaterialTheme.typography.labelMedium,
            fontWeight = FontWeight.Bold,
            color = scheme.onSurface,
            maxLines = 1
        )
        Text(
            text = hex,
            style = MaterialTheme.typography.labelSmall,
            color = scheme.onSurfaceVariant,
            maxLines = 1
        )
    }
}

// ─────────────────────────────────────────────────────────────────────
// 07 · Icons
// ─────────────────────────────────────────────────────────────────────

@Composable
private fun IconsSection() {
    val scheme = MaterialTheme.colorScheme
    val icons: List<Pair<String, ImageVector>> = listOf(
        "Home" to Icons.Default.Home,
        "Search" to Icons.Default.Search,
        "Favorite" to Icons.Default.Favorite,
        "Notif" to Icons.Default.Notifications,
        "Profile" to Icons.Default.AccountCircle,
        "Lokasi" to Icons.Default.LocationOn,
        "Telepon" to Icons.Default.Call,
        "Email" to Icons.Default.Email,
        "Kunci" to Icons.Default.Lock,
        "Bagikan" to Icons.Default.Share,
        "Edit" to Icons.Default.Edit,
        "Hapus" to Icons.Default.Delete,
        "Tambah" to Icons.Default.Add,
        "Info" to Icons.Default.Info,
        "Peringatan" to Icons.Default.Warning,
        "Setelan" to Icons.Default.Settings
    )

    ShowcaseSection(
        index = "07",
        title = "Iconography",
        icon = { BadgeIcon(Icons.Default.Favorite) }
    ) {
        ShowcaseLabel("Retro Sticker Icon Grid (24dp • 2dp stroke)")
        Column(verticalArrangement = Arrangement.spacedBy(10.dp)) {
            icons.chunked(4).forEach { rowItems ->
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    rowItems.forEach { (name, vector) ->
                        IconTile(label = name, icon = vector, modifier = Modifier.weight(1f))
                    }
                    repeat(4 - rowItems.size) { Spacer(Modifier.weight(1f)) }
                }
            }
        }

        ShowcaseLabel("Gaya")
        Row(horizontalArrangement = Arrangement.spacedBy(16.dp)) {
            IconStyleSample("Tonal", scheme.primaryContainer, scheme.outline) {
                Icon(
                    imageVector = Icons.Default.Notifications,
                    contentDescription = null,
                    tint = scheme.primary,
                    modifier = Modifier.size(22.dp)
                )
            }
            IconStyleSample("Filled", scheme.primary, Color.Transparent) {
                Icon(
                    imageVector = Icons.Default.Notifications,
                    contentDescription = null,
                    tint = scheme.onPrimary,
                    modifier = Modifier.size(22.dp)
                )
            }
            IconStyleSample("Outline", scheme.surface, scheme.onBackground.copy(alpha = 0.75f)) {
                Icon(
                    imageVector = Icons.Default.Notifications,
                    contentDescription = null,
                    tint = scheme.inkStrong,
                    modifier = Modifier.size(22.dp)
                )
            }
            IconStyleSample("UiSymbol", scheme.secondaryContainer, scheme.outline) {
                VectorSymbol(symbol = UiSymbol.Check, tint = SuccessGreen, size = 22.dp)
            }
        }
    }
}

@Composable
private fun IconTile(
    label: String,
    icon: ImageVector,
    modifier: Modifier = Modifier
) {
    val scheme = MaterialTheme.colorScheme

    Column(
        modifier = modifier,
        horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.spacedBy(4.dp)
    ) {
        Box(
            modifier = Modifier
                .size(48.dp)
                .clip(RoundedCornerShape(16.dp))
                .background(scheme.surfaceVariant.copy(alpha = 0.7f))
                .border(1.dp, scheme.outline, RoundedCornerShape(16.dp)),
            contentAlignment = Alignment.Center
        ) {
            Icon(
                imageVector = icon,
                contentDescription = label,
                tint = scheme.inkStrong,
                modifier = Modifier.size(24.dp)
            )
        }
        Text(
            text = label,
            style = MaterialTheme.typography.labelSmall,
            color = scheme.onSurfaceVariant,
            maxLines = 1,
            overflow = TextOverflow.Ellipsis
        )
    }
}

@Composable
private fun IconStyleSample(
    label: String,
    container: Color,
    borderColor: Color,
    content: @Composable () -> Unit
) {
    Column(
        horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.spacedBy(4.dp)
    ) {
        Box(
            modifier = Modifier
                .size(48.dp)
                .clip(CircleShape)
                .background(container)
                .border(1.2.dp, borderColor, CircleShape),
            contentAlignment = Alignment.Center
        ) { content() }
        Text(
            text = label,
            style = MaterialTheme.typography.labelSmall,
            color = MaterialTheme.colorScheme.onSurfaceVariant
        )
    }
}

// ─────────────────────────────────────────────────────────────────────
// 08 · Foundations / Radius
// ─────────────────────────────────────────────────────────────────────

@Composable
private fun RadiusSection() {
    val shapes = MaterialTheme.shapes
    val tokens: List<Triple<String, Shape, String>> = listOf(
        Triple("Extra Small", shapes.extraSmall, cornerLabel(shapes.extraSmall)),
        Triple("Small", shapes.small, cornerLabel(shapes.small)),
        Triple("Medium", shapes.medium, cornerLabel(shapes.medium)),
        Triple("Large", shapes.large, cornerLabel(shapes.large)),
        Triple("Extra Large", shapes.extraLarge, cornerLabel(shapes.extraLarge)),
        Triple("Full", CircleShape, "Pill")
    )

    ShowcaseSection(
        index = "08",
        title = "Foundations · Radius",
        icon = { BadgeIcon(Icons.Default.AccountBox) }
    ) {
        Column(verticalArrangement = Arrangement.spacedBy(12.dp)) {
            tokens.chunked(3).forEach { rowItems ->
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.spacedBy(10.dp)
                ) {
                    rowItems.forEach { (name, shape, value) ->
                        RadiusTile(
                            name = name,
                            value = value,
                            shape = shape,
                            modifier = Modifier.weight(1f)
                        )
                    }
                }
            }
        }
    }
}

@Composable
private fun cornerLabel(shape: CornerBasedShape): String {
    val density = LocalDensity.current
    val px = shape.topStart.toPx(Size(1000f, 1000f), density)
    return "${(px / density.density).roundToInt()}dp"
}

@Composable
private fun RadiusTile(
    name: String,
    value: String,
    shape: Shape,
    modifier: Modifier = Modifier
) {
    val scheme = MaterialTheme.colorScheme

    Column(
        modifier = modifier,
        horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.spacedBy(4.dp)
    ) {
        Box(
            modifier = Modifier
                .fillMaxWidth()
                .height(60.dp)
                .clip(shape)
                .background(scheme.surfaceVariant.copy(alpha = 0.7f))
                .border(1.2.dp, scheme.outline, shape)
        )
        Text(
            text = name,
            style = MaterialTheme.typography.labelMedium,
            fontWeight = FontWeight.SemiBold,
            color = scheme.onSurface,
            maxLines = 1
        )
        Text(
            text = value,
            style = MaterialTheme.typography.labelSmall,
            color = scheme.onSurfaceVariant
        )
    }
}

// ─────────────────────────────────────────────────────────────────────
// 09 · Controls
// ─────────────────────────────────────────────────────────────────────

@Composable
private fun ControlsSection() {
    val scheme = MaterialTheme.colorScheme

    var notificationsOn by rememberSaveable { mutableStateOf(true) }
    var agreed by rememberSaveable { mutableStateOf(true) }
    var species by rememberSaveable { mutableStateOf(0) }
    var radiusKm by rememberSaveable { mutableStateOf(25f) }
    var segment by rememberSaveable { mutableStateOf(0) }

    ShowcaseSection(
        index = "09",
        title = "Interactive Controls",
        icon = { BadgeIcon(Icons.Default.Settings) }
    ) {
        ShowcaseLabel("Segmented control")
        ShowcaseSegmented(
            options = listOf("All", "Adopt", "Donate"),
            selectedIndex = segment,
            onSelect = { segment = it }
        )

        ShowcaseLabel("Switch")
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .heightIn(min = 48.dp)
                .toggleable(
                    value = notificationsOn,
                    role = Role.Switch,
                    onValueChange = { notificationsOn = it }
                ),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(12.dp)
        ) {
            Column(modifier = Modifier.weight(1f)) {
                Text(
                    text = "Notifikasi jadwal",
                    style = MaterialTheme.typography.bodyLarge,
                    color = scheme.onSurface
                )
                Text(
                    text = "Ingatkan kontrol rutin hewan peliharaan",
                    style = MaterialTheme.typography.bodySmall,
                    color = scheme.onSurfaceVariant
                )
            }
            Switch(
                checked = notificationsOn,
                onCheckedChange = null,
                colors = SwitchDefaults.colors(
                    checkedTrackColor = SuccessGreen,
                    checkedThumbColor = Color.White
                )
            )
        }

        ShowcaseLabel("Checkbox")
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .heightIn(min = 48.dp)
                .toggleable(
                    value = agreed,
                    role = Role.Checkbox,
                    onValueChange = { agreed = it }
                ),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(8.dp)
        ) {
            Checkbox(
                checked = agreed,
                onCheckedChange = null,
                colors = CheckboxDefaults.colors(checkedColor = scheme.primary)
            )
            Text(
                text = "Saya setuju dengan syarat & ketentuan",
                style = MaterialTheme.typography.bodyMedium,
                color = scheme.onSurface
            )
        }

        ShowcaseLabel("Radio")
        Column(modifier = Modifier.selectableGroup()) {
            listOf("Kucing", "Anjing", "Lainnya").forEachIndexed { index, label ->
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .heightIn(min = 48.dp)
                        .selectable(
                            selected = species == index,
                            role = Role.RadioButton,
                            onClick = { species = index }
                        ),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    RadioButton(
                        selected = species == index,
                        onClick = null,
                        colors = RadioButtonDefaults.colors(selectedColor = scheme.primary)
                    )
                    Text(
                        text = label,
                        style = MaterialTheme.typography.bodyMedium,
                        color = scheme.onSurface
                    )
                }
            }
        }

        ShowcaseLabel("Slider")
        Column {
            Text(
                text = "Radius pencarian: ${radiusKm.roundToInt()} km",
                style = MaterialTheme.typography.bodyMedium,
                color = scheme.onSurface
            )
            Slider(
                value = radiusKm,
                onValueChange = { radiusKm = it },
                valueRange = 1f..100f,
                colors = SliderDefaults.colors(
                    thumbColor = scheme.primary,
                    activeTrackColor = scheme.primary,
                    inactiveTrackColor = scheme.surfaceVariant
                )
            )
        }
    }
}

@Composable
private fun ShowcaseSegmented(
    options: List<String>,
    selectedIndex: Int,
    onSelect: (Int) -> Unit,
    modifier: Modifier = Modifier
) {
    val scheme = MaterialTheme.colorScheme

    Row(
        modifier = modifier
            .fillMaxWidth()
            .clip(CircleShape)
            .background(scheme.surfaceVariant)
            .border(1.dp, scheme.outline, CircleShape)
            .padding(4.dp)
            .selectableGroup(),
        horizontalArrangement = Arrangement.spacedBy(4.dp)
    ) {
        options.forEachIndexed { index, label ->
            val selected = index == selectedIndex
            val background by animateColorAsState(
                targetValue = if (selected) scheme.primary else Color.Transparent,
                label = "segmentBackground"
            )
            val foreground by animateColorAsState(
                targetValue = if (selected) scheme.onPrimary else scheme.onSurface,
                label = "segmentForeground"
            )
            Box(
                modifier = Modifier
                    .weight(1f)
                    .heightIn(min = 38.dp)
                    .clip(CircleShape)
                    .background(background)
                    .selectable(
                        selected = selected,
                        role = Role.Tab,
                        onClick = { onSelect(index) }
                    ),
                contentAlignment = Alignment.Center
            ) {
                Text(
                    text = label,
                    style = MaterialTheme.typography.labelLarge,
                    fontWeight = FontWeight.SemiBold,
                    color = foreground
                )
            }
        }
    }
}

// ─────────────────────────────────────────────────────────────────────
// 10 · Alerts, Toast & Progress
// ─────────────────────────────────────────────────────────────────────

@Composable
private fun FeedbackSection() {
    val scheme = MaterialTheme.colorScheme
    val extended = AnimaTheme.colors

    ShowcaseSection(
        index = "10",
        title = "Loading & Alerts",
        icon = { BadgeIcon(Icons.Default.Info) }
    ) {
        ShowcaseLabel("Progress")
        Column(verticalArrangement = Arrangement.spacedBy(6.dp)) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween
            ) {
                Text(
                    text = "Target donasi tercapai",
                    style = MaterialTheme.typography.labelLarge,
                    color = scheme.onSurface
                )
                Text(
                    text = "75%",
                    style = MaterialTheme.typography.labelLarge,
                    fontWeight = FontWeight.Bold,
                    color = scheme.primary
                )
            }
            LinearProgressIndicator(
                progress = { 0.75f },
                modifier = Modifier
                    .fillMaxWidth()
                    .height(8.dp)
                    .clip(CircleShape),
                color = scheme.primary,
                trackColor = scheme.surfaceVariant
            )
        }

        Row(
            horizontalArrangement = Arrangement.spacedBy(20.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            CircularProgressIndicator(
                progress = { 0.75f },
                modifier = Modifier.size(40.dp),
                color = scheme.primary,
                trackColor = scheme.surfaceVariant,
                strokeWidth = 4.dp
            )
            CircularProgressIndicator(
                modifier = Modifier.size(40.dp),
                color = scheme.primary,
                strokeWidth = 4.dp
            )
            BadgedBox(badge = { Badge(containerColor = scheme.primary) { Text("3", color = Color.White) } }) {
                Icon(
                    imageVector = Icons.Default.Notifications,
                    contentDescription = "3 notifikasi baru",
                    tint = scheme.inkStrong,
                    modifier = Modifier.size(28.dp)
                )
            }
            BadgedBox(badge = { Badge(containerColor = scheme.primary) }) {
                Icon(
                    imageVector = Icons.Default.Email,
                    contentDescription = "Ada pesan baru",
                    tint = scheme.inkStrong,
                    modifier = Modifier.size(28.dp)
                )
            }
        }

        ShowcaseLabel("Alerts & Toast")
        AlertBanner(
            title = "Success!",
            message = "Your action was successful.",
            container = extended.successContainer,
            accent = SuccessGreen,
            icon = Icons.Default.CheckCircle
        )
        AlertBanner(
            title = "Almost there!",
            message = "Please complete your profile.",
            container = extended.warningContainer,
            accent = WarningAmber,
            icon = Icons.Default.Warning
        )
        AlertBanner(
            title = "Oops!",
            message = "Something went wrong.",
            container = scheme.errorContainer,
            accent = ErrorRed,
            icon = Icons.Default.Warning
        )

        ShowcaseLabel("Empty state")
        AnimaCard(modifier = Modifier.fillMaxWidth(), variant = AnimaCardVariant.Tonal) {
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(20.dp),
                horizontalAlignment = Alignment.CenterHorizontally,
                verticalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                ShowcaseImage(
                    url = ShowcaseAssets.MASCOT,
                    contentDescription = null,
                    modifier = Modifier.size(96.dp),
                    contentScale = ContentScale.Fit
                )
                Text(
                    text = "No data yet",
                    style = MaterialTheme.typography.titleSmall,
                    fontWeight = FontWeight.Bold,
                    color = scheme.inkStrong,
                    textAlign = TextAlign.Center
                )
                Text(
                    text = "Try again later or explore other features.",
                    style = MaterialTheme.typography.bodySmall,
                    color = scheme.onSurfaceVariant,
                    textAlign = TextAlign.Center
                )
                AnimaPrimaryButton(label = "Explore", onClick = {})
            }
        }
    }
}

@Composable
private fun AlertBanner(
    title: String,
    message: String,
    container: Color,
    accent: Color,
    icon: ImageVector
) {
    val scheme = MaterialTheme.colorScheme

    Row(
        modifier = Modifier
            .fillMaxWidth()
            .clip(RoundedCornerShape(16.dp))
            .background(container)
            .border(1.dp, accent.copy(alpha = 0.35f), RoundedCornerShape(16.dp))
            .padding(12.dp),
        horizontalArrangement = Arrangement.spacedBy(10.dp),
        verticalAlignment = Alignment.Top
    ) {
        Icon(
            imageVector = icon,
            contentDescription = null,
            tint = accent,
            modifier = Modifier.size(22.dp)
        )
        Column(verticalArrangement = Arrangement.spacedBy(2.dp)) {
            Text(
                text = title,
                style = MaterialTheme.typography.titleSmall,
                fontWeight = FontWeight.Bold,
                color = scheme.onSurface
            )
            Text(
                text = message,
                style = MaterialTheme.typography.bodySmall,
                color = scheme.onSurfaceVariant
            )
        }
    }
}

// ─────────────────────────────────────────────────────────────────────
// 11 · Avatars & Lists
// ─────────────────────────────────────────────────────────────────────

@Composable
private fun AvatarsListSection() {
    val scheme = MaterialTheme.colorScheme

    ShowcaseSection(
        index = "11",
        title = "Avatars & Lists",
        icon = { BadgeIcon(Icons.Default.AccountCircle) }
    ) {
        ShowcaseLabel("Avatar")
        Row(
            horizontalArrangement = Arrangement.spacedBy(12.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            InitialAvatar("R", 32.dp, scheme.tertiaryContainer, scheme.onTertiaryContainer)
            InitialAvatar("A", 40.dp, scheme.primaryContainer, scheme.onPrimaryContainer)
            ShowcaseImage(
                url = ShowcaseAssets.CAT_PHOTO,
                contentDescription = "Foto profil",
                modifier = Modifier
                    .size(56.dp)
                    .clip(CircleShape)
                    .border(1.5.dp, scheme.outline, CircleShape)
            )
            Row(horizontalArrangement = Arrangement.spacedBy((-10).dp)) {
                InitialAvatar(
                    "R", 36.dp, scheme.tertiaryContainer, scheme.onTertiaryContainer,
                    Modifier.border(2.dp, scheme.surface, CircleShape)
                )
                InitialAvatar(
                    "M", 36.dp, scheme.secondaryContainer, scheme.onSecondaryContainer,
                    Modifier.border(2.dp, scheme.surface, CircleShape)
                )
                InitialAvatar(
                    "+5", 36.dp, scheme.primary, scheme.onPrimary,
                    Modifier.border(2.dp, scheme.surface, CircleShape)
                )
            }
        }

        ShowcaseLabel("List")
        AnimaCard(modifier = Modifier.fillMaxWidth(), variant = AnimaCardVariant.Tonal) {
            Column {
                ShowcaseListRow(
                    title = "Milo",
                    subtitle = "Kucing • 2 tahun",
                    leading = {
                        InitialAvatar("M", 40.dp, scheme.primaryContainer, scheme.onPrimaryContainer)
                    },
                    trailing = {
                        StatusChip(
                            label = "Siap diadopsi",
                            container = SuccessContainer,
                            content = RetroCocoa
                        ) {
                            Icon(
                                imageVector = Icons.Default.CheckCircle,
                                contentDescription = null,
                                tint = SuccessGreen,
                                modifier = Modifier.size(16.dp)
                            )
                        }
                    }
                )
                ShowcaseDivider()
                ShowcaseListRow(
                    title = "Luna",
                    subtitle = "Anjing • 2 tahun",
                    leading = {
                        InitialAvatar("L", 40.dp, scheme.secondaryContainer, scheme.onSecondaryContainer)
                    },
                    trailing = {
                        StatusChip(
                            label = "Perawatan",
                            container = WarningContainer,
                            content = RetroCocoa
                        ) {
                            Icon(
                                imageVector = Icons.Default.Warning,
                                contentDescription = null,
                                tint = WarningAmber,
                                modifier = Modifier.size(16.dp)
                            )
                        }
                    }
                )
                ShowcaseDivider()
                ShowcaseListRow(
                    title = "#RU-2026-1024",
                    subtitle = "2 Jam yang lalu • Jakarta Selatan",
                    leading = {
                        Box(
                            modifier = Modifier
                                .size(40.dp)
                                .clip(CircleShape)
                                .background(scheme.primary),
                            contentAlignment = Alignment.Center
                        ) {
                            Icon(
                                imageVector = Icons.Default.Notifications,
                                contentDescription = null,
                                tint = scheme.onPrimary,
                                modifier = Modifier.size(20.dp)
                            )
                        }
                    },
                    trailing = {
                        Icon(
                            imageVector = Icons.AutoMirrored.Filled.ArrowForward,
                            contentDescription = "Lihat detail",
                            tint = scheme.primary,
                            modifier = Modifier.size(20.dp)
                        )
                    }
                )
            }
        }
    }
}

@Composable
private fun InitialAvatar(
    initial: String,
    size: Dp,
    container: Color,
    content: Color,
    modifier: Modifier = Modifier
) {
    Box(
        modifier = modifier
            .size(size)
            .clip(CircleShape)
            .background(container),
        contentAlignment = Alignment.Center
    ) {
        Text(
            text = initial,
            style = MaterialTheme.typography.titleSmall,
            fontWeight = FontWeight.Bold,
            color = content
        )
    }
}

@Composable
private fun ShowcaseListRow(
    title: String,
    subtitle: String,
    leading: @Composable () -> Unit,
    trailing: @Composable () -> Unit,
    modifier: Modifier = Modifier
) {
    val scheme = MaterialTheme.colorScheme

    Row(
        modifier = modifier
            .fillMaxWidth()
            .heightIn(min = 64.dp)
            .clickable(role = Role.Button, onClick = {})
            .padding(horizontal = 14.dp, vertical = 10.dp),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        leading()
        Column(modifier = Modifier.weight(1f)) {
            Text(
                text = title,
                style = MaterialTheme.typography.titleSmall,
                fontWeight = FontWeight.Bold,
                color = scheme.onSurface,
                maxLines = 1,
                overflow = TextOverflow.Ellipsis
            )
            Text(
                text = subtitle,
                style = MaterialTheme.typography.bodySmall,
                color = scheme.onSurfaceVariant,
                maxLines = 1,
                overflow = TextOverflow.Ellipsis
            )
        }
        trailing()
    }
}

// ─────────────────────────────────────────────────────────────────────
// 12 · Navigation
// ─────────────────────────────────────────────────────────────────────

@Composable
private fun NavigationSection() {
    val scheme = MaterialTheme.colorScheme
    var tab by rememberSaveable { mutableStateOf(0) }
    var page by rememberSaveable { mutableStateOf(0) }

    ShowcaseSection(
        index = "12",
        title = "Navigation",
        icon = { BadgeIcon(Icons.Default.Home) }
    ) {
        ShowcaseLabel("Example App Bar")
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .clip(RoundedCornerShape(20.dp))
                .background(scheme.surfaceVariant.copy(alpha = 0.65f))
                .border(1.dp, scheme.outline, RoundedCornerShape(20.dp))
                .padding(horizontal = 4.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            IconButton(onClick = {}) {
                Icon(
                    imageVector = Icons.AutoMirrored.Filled.ArrowBack,
                    contentDescription = "Kembali",
                    tint = scheme.inkStrong
                )
            }
            Text(
                text = "Anima Unity",
                style = MaterialTheme.typography.titleMedium,
                fontWeight = FontWeight.Bold,
                color = scheme.inkStrong,
                modifier = Modifier.weight(1f)
            )
            IconButton(onClick = {}) {
                Icon(
                    imageVector = Icons.Default.Notifications,
                    contentDescription = "Notifikasi",
                    tint = scheme.inkStrong
                )
            }
            IconButton(onClick = {}) {
                Icon(
                    imageVector = Icons.Default.Settings,
                    contentDescription = "Pengaturan",
                    tint = scheme.inkStrong
                )
            }
        }

        ShowcaseLabel("Bottom navigation")
        ShowcaseBottomBar(
            items = listOf(
                "Home" to Icons.Default.Home,
                "Rescue" to Icons.Default.Favorite,
                "Pets" to Icons.Default.Face,
                "Community" to Icons.Default.Notifications,
                "Profile" to Icons.Default.AccountCircle
            ),
            selectedIndex = tab,
            onSelect = { tab = it }
        )

        ShowcaseLabel("Page indicator")
        Row(
            horizontalArrangement = Arrangement.spacedBy(2.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            repeat(3) { index ->
                val selected = index == page
                val dotWidth by animateDpAsState(
                    targetValue = if (selected) 22.dp else 8.dp,
                    label = "dotWidth"
                )
                Box(
                    modifier = Modifier
                        .clickable(
                            onClickLabel = "Halaman ${index + 1}",
                            role = Role.Button
                        ) { page = index }
                        .padding(horizontal = 2.dp, vertical = 8.dp)
                ) {
                    Box(
                        modifier = Modifier
                            .height(8.dp)
                            .width(dotWidth)
                            .clip(CircleShape)
                            .background(
                                if (selected) scheme.primary else scheme.outline
                            )
                    )
                }
            }
        }
    }
}

@Composable
private fun ShowcaseBottomBar(
    items: List<Pair<String, ImageVector>>,
    selectedIndex: Int,
    onSelect: (Int) -> Unit,
    modifier: Modifier = Modifier
) {
    val scheme = MaterialTheme.colorScheme
    val barShape = RoundedCornerShape(28.dp)

    Row(
        modifier = modifier
            .fillMaxWidth()
            .clip(barShape)
            .background(scheme.surface)
            .border(1.dp, scheme.outline, barShape)
            .padding(6.dp)
            .selectableGroup(),
        horizontalArrangement = Arrangement.spacedBy(2.dp)
    ) {
        items.forEachIndexed { index, (label, icon) ->
            val selected = index == selectedIndex
            val tint by animateColorAsState(
                targetValue = if (selected) scheme.primary else scheme.onSurfaceVariant,
                label = "navTint"
            )
            Column(
                modifier = Modifier
                    .weight(1f)
                    .clip(RoundedCornerShape(20.dp))
                    .selectable(
                        selected = selected,
                        role = Role.Tab,
                        onClick = { onSelect(index) }
                    )
                    .padding(vertical = 6.dp),
                horizontalAlignment = Alignment.CenterHorizontally,
                verticalArrangement = Arrangement.spacedBy(3.dp)
            ) {
                Icon(
                    imageVector = icon,
                    contentDescription = null,
                    tint = tint,
                    modifier = Modifier.size(22.dp)
                )
                Text(
                    text = label,
                    style = MaterialTheme.typography.labelSmall,
                    fontWeight = if (selected) FontWeight.Bold else FontWeight.Normal,
                    color = tint,
                    maxLines = 1
                )
                Box(
                    modifier = Modifier
                        .width(if (selected) 20.dp else 0.dp)
                        .height(3.dp)
                        .clip(CircleShape)
                        .background(if (selected) scheme.primary else Color.Transparent)
                )
            }
        }
    }
}

@Composable
private fun ShowcaseLabel(text: String) {
    Text(
        text = text,
        style = MaterialTheme.typography.labelMedium,
        fontWeight = FontWeight.SemiBold,
        color = MaterialTheme.colorScheme.onSurfaceVariant
    )
}

@Composable
private fun ShowcaseDivider() {
    Box(
        modifier = Modifier
            .fillMaxWidth()
            .height(1.dp)
            .background(MaterialTheme.colorScheme.outline.copy(alpha = 0.55f))
    )
}
