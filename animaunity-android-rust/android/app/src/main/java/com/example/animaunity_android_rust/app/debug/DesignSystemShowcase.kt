package com.example.animaunity_android_rust.app.debug

import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.animateColorAsState
import androidx.compose.animation.core.animateFloatAsState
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
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.selection.selectable
import androidx.compose.foundation.selection.selectableGroup
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.KeyboardArrowDown
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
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
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.PathOperation
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.graphics.painter.ColorPainter
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.heading
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.semantics.stateDescription
import androidx.compose.ui.text.SpanStyle
import androidx.compose.ui.text.buildAnnotatedString
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.withStyle
import androidx.compose.ui.unit.dp
import coil.compose.AsyncImage
import com.example.animaunity_android_rust.core.designsystem.components.AnimaCard
import com.example.animaunity_android_rust.core.designsystem.components.AnimaCardVariant
import com.example.animaunity_android_rust.core.designsystem.illustrations.AnimaBrandMark
import com.example.animaunity_android_rust.core.designsystem.theme.ErrorRed
import com.example.animaunity_android_rust.core.designsystem.theme.RetroYellow
import com.example.animaunity_android_rust.core.designsystem.theme.inkStrong
import kotlin.math.cos
import kotlin.math.sin

/**
 * Showcase design system Anima Unity.
 *
 * Urutan section mengikuti board referensi:
 * Hero → Color → Typography → Iconography → Foundations → Buttons & Controls → Input Fields →
 * Cards → Navigation → Badges & Chips → Alerts & Toast → Illustrations → Empty States →
 * Loading & Progress → Example App Bar → Theme Elements, lalu section debug (komponen eksisting, Rust).
 *
 * Struktur file:
 * - DesignSystemShowcase.kt     : entry, header, hero, primitif bersama
 * - ShowcaseFoundations.kt      : color, typography, iconography, foundations
 * - ShowcaseComponents.kt       : seluruh section komponen + debug
 * - ShowcaseRetroIcons.kt       : glyph retro (vector path)
 */
@Composable
fun DesignSystemShowcase(
    darkTheme: Boolean,
    onDarkThemeChange: (Boolean) -> Unit
) {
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
        ShowcaseHeader(darkTheme = darkTheme, onDarkThemeChange = onDarkThemeChange)
        ShowcaseHero()

        ShowcaseColorSection()
        ShowcaseTypographySection()
        ShowcaseIconographySection()
        ShowcaseFoundationsSection()

        ShowcaseButtonsSection()
        ShowcaseInputsSection()
        ShowcaseCardsSection()
        ShowcaseNavigationSection()
        ShowcaseBadgesSection()
        ShowcaseAlertsSection()
        ShowcaseIllustrationsSection()
        ShowcaseEmptyStatesSection()
        ShowcaseLoadingSection()
        ShowcaseAppBarSection()
        ShowcaseThemeElementsSection()

        ShowcaseLibrarySection()
        ShowcaseRustSection()

        Spacer(Modifier.navigationBarsPadding().height(8.dp))
    }
}

// ─────────────────────────────────────────────────────────────────────
// Assets
// ─────────────────────────────────────────────────────────────────────

internal object ShowcaseAssets {
    private const val BASE = "https://i.supaimg.com/bffacf42-0e07-4b00-af45-123648e402b8"

    const val MASCOT = "$BASE/4987030b-9dd0-4bdc-be10-b4050c7ef88c.png"
    const val CAT_PHOTO = "$BASE/493b117f-2141-4e50-aff4-b1df02617530.png"
    const val COMMUNITY = "$BASE/06c7dcad-8b61-4806-9fcc-a4e8194eda7a.png"
}

// ─────────────────────────────────────────────────────────────────────
// Header & Hero
// ─────────────────────────────────────────────────────────────────────

@Composable
private fun ShowcaseHeader(
    darkTheme: Boolean,
    onDarkThemeChange: (Boolean) -> Unit
) {
    Row(
        modifier = Modifier.fillMaxWidth(),
        horizontalArrangement = Arrangement.SpaceBetween,
        verticalAlignment = Alignment.CenterVertically
    ) {
        AnimaBrandMark(textColor = MaterialTheme.colorScheme.inkStrong)
        ThemeToggle(darkTheme = darkTheme, onDarkThemeChange = onDarkThemeChange)
    }
}

@OptIn(ExperimentalLayoutApi::class)
@Composable
private fun ShowcaseHero() {
    val scheme = MaterialTheme.colorScheme

    AnimaCard(
        modifier = Modifier.fillMaxWidth(),
        variant = AnimaCardVariant.Accent,
        highlighted = true
    ) {
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .padding(16.dp),
            horizontalAlignment = Alignment.CenterHorizontally,
            verticalArrangement = Arrangement.spacedBy(12.dp)
        ) {
            Text(
                text = buildAnnotatedString {
                    append("Together for a kinder tomorrow ")
                    withStyle(SpanStyle(color = ErrorRed)) { append("♥") }
                },
                style = MaterialTheme.typography.headlineSmall,
                fontWeight = FontWeight.ExtraBold,
                color = scheme.inkStrong,
                textAlign = TextAlign.Center,
                modifier = Modifier.semantics { heading() }
            )

            ShowcaseImage(
                url = ShowcaseAssets.MASCOT,
                contentDescription = null,
                modifier = Modifier
                    .fillMaxWidth()
                    .height(220.dp),
                contentScale = ContentScale.Fit
            )

            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .clip(RoundedCornerShape(20.dp))
                    .background(scheme.surface.copy(alpha = 0.7f))
                    .border(1.dp, scheme.outline.copy(alpha = 0.6f), RoundedCornerShape(20.dp))
                    .padding(16.dp),
                verticalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                Text(
                    text = "Design Philosophy",
                    style = MaterialTheme.typography.titleMedium,
                    fontWeight = FontWeight.Bold,
                    color = scheme.inkStrong
                )
                Text(
                    text = "A modern superapp for animal welfare, with a retro touch that brings warmth, hope, and kindness.",
                    style = MaterialTheme.typography.bodyMedium,
                    color = scheme.onSurface
                )
                FlowRow(
                    horizontalArrangement = Arrangement.spacedBy(8.dp),
                    verticalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    listOf("Compassion", "Transparency", "Community").forEach { tag ->
                        ShowcaseChip(
                            label = tag,
                            container = RetroYellow.copy(alpha = 0.35f),
                            border = RetroYellow.copy(alpha = 0.7f),
                            content = scheme.inkStrong
                        )
                    }
                }
            }
        }
    }
}

// ─────────────────────────────────────────────────────────────────────
// Section container (accordion) — judul diawali sparkle seperti di board
// ─────────────────────────────────────────────────────────────────────

@Composable
internal fun ShowcaseSection(
    title: String,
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
                    .padding(horizontal = 16.dp, vertical = 14.dp),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                RetroIcon(glyph = RetroGlyph.Sparkle, size = 18.dp)
                Text(
                    text = title,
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
                    modifier = Modifier.padding(start = 16.dp, end = 16.dp, bottom = 16.dp),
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
// Primitif bersama
// ─────────────────────────────────────────────────────────────────────

@Composable
internal fun ShowcaseLabel(text: String) {
    Text(
        text = text,
        style = MaterialTheme.typography.labelMedium,
        fontWeight = FontWeight.SemiBold,
        color = MaterialTheme.colorScheme.onSurfaceVariant
    )
}

@Composable
internal fun ShowcaseImage(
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

/** Chip pill generik: dipakai oleh Hero, Badges & Chips, dan status. */
@Composable
internal fun ShowcaseChip(
    label: String,
    container: Color,
    border: Color,
    content: Color,
    modifier: Modifier = Modifier,
    leading: (@Composable () -> Unit)? = null
) {
    Row(
        modifier = modifier
            .clip(CircleShape)
            .background(container)
            .border(1.dp, border, CircleShape)
            .padding(horizontal = 12.dp, vertical = 7.dp),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.spacedBy(6.dp)
    ) {
        leading?.invoke()
        Text(
            text = label,
            style = MaterialTheme.typography.labelLarge,
            fontWeight = FontWeight.SemiBold,
            color = content
        )
    }
}
