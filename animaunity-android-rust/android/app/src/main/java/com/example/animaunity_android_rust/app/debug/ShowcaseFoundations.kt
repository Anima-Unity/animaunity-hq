package com.example.animaunity_android_rust.app.debug

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Info
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.shadow
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.toArgb
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.animaunity_android_rust.core.designsystem.theme.ErrorRed
import com.example.animaunity_android_rust.core.designsystem.theme.InfoBlue
import com.example.animaunity_android_rust.core.designsystem.theme.RetroCocoa
import com.example.animaunity_android_rust.core.designsystem.theme.RetroLavender
import com.example.animaunity_android_rust.core.designsystem.theme.RetroMint
import com.example.animaunity_android_rust.core.designsystem.theme.RetroOrange
import com.example.animaunity_android_rust.core.designsystem.theme.RetroYellow
import com.example.animaunity_android_rust.core.designsystem.theme.SuccessGreen
import com.example.animaunity_android_rust.core.designsystem.theme.WarningAmber
import com.example.animaunity_android_rust.core.designsystem.theme.inkStrong
import java.util.Locale

/** Warna board yang belum punya token di theme (Neutral, Pastel, Surface). */
internal object BoardColors {
    val Neutral = Color(0xFFF8F6EB)
    val Pastel = Color(0xFFD9C6F7)
    val White = Color(0xFFFFFFFF)
}

// ─────────────────────────────────────────────────────────────────────
// Color System
// ─────────────────────────────────────────────────────────────────────

private data class Swatch(val name: String, val color: Color)

@Composable
internal fun ShowcaseColorSection() {
    val brand = listOf(
        Swatch("Primary", RetroOrange),
        Swatch("Secondary", RetroMint),
        Swatch("Accent", RetroYellow),
        Swatch("Tertiary", RetroLavender),
        Swatch("Neutral", BoardColors.Neutral),
        Swatch("Dark", RetroCocoa)
    )
    val support = listOf(
        Swatch("Success", SuccessGreen),
        Swatch("Warning", WarningAmber),
        Swatch("Error", ErrorRed),
        Swatch("Info", InfoBlue),
        Swatch("Pastel", BoardColors.Pastel),
        Swatch("Surface", BoardColors.White)
    )

    ShowcaseSection(title = "Color System") {
        listOf(brand, support).forEach { row ->
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(4.dp)
            ) {
                row.forEach { ColorSwatch(it, Modifier.weight(1f)) }
            }
        }
    }
}

@Composable
private fun ColorSwatch(swatch: Swatch, modifier: Modifier = Modifier) {
    val scheme = MaterialTheme.colorScheme
    val hex = "#%06X".format(Locale.ROOT, swatch.color.toArgb() and 0xFFFFFF)

    Column(
        modifier = modifier,
        horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.spacedBy(4.dp)
    ) {
        Box(
            modifier = Modifier
                .size(42.dp)
                .clip(CircleShape)
                .background(swatch.color)
                .border(1.dp, scheme.onBackground.copy(alpha = 0.18f), CircleShape)
        )
        Text(
            text = swatch.name,
            fontSize = 10.sp,
            lineHeight = 12.sp,
            fontWeight = FontWeight.SemiBold,
            color = scheme.onSurface,
            maxLines = 1
        )
        Text(
            text = hex,
            fontSize = 9.sp,
            lineHeight = 11.sp,
            color = scheme.onSurfaceVariant,
            maxLines = 1
        )
    }
}

// ─────────────────────────────────────────────────────────────────────
// Typography — Plus Jakarta Sans (font mengikuti theme)
// ─────────────────────────────────────────────────────────────────────

private data class TypeSpec(
    val tag: String,
    val weightName: String,
    val weight: FontWeight,
    val size: Int,
    val line: Int
)

private val typeScale = listOf(
    TypeSpec("H1", "Bold", FontWeight.Bold, 32, 40),
    TypeSpec("H2", "Semibold", FontWeight.SemiBold, 24, 32),
    TypeSpec("H3", "Medium", FontWeight.Medium, 20, 28),
    TypeSpec("Body", "Regular", FontWeight.Normal, 16, 24),
    TypeSpec("Caption", "Regular", FontWeight.Normal, 14, 20),
    TypeSpec("Overline", "Medium", FontWeight.Medium, 12, 16)
)

@Composable
internal fun ShowcaseTypographySection() {
    val scheme = MaterialTheme.colorScheme
    val family = MaterialTheme.typography.bodyLarge.fontFamily

    ShowcaseSection(title = "Typography") {
        Text(
            text = "Plus Jakarta Sans",
            fontFamily = family,
            fontSize = 28.sp,
            lineHeight = 36.sp,
            fontWeight = FontWeight.ExtraBold,
            color = scheme.inkStrong
        )
        Column(verticalArrangement = Arrangement.spacedBy(6.dp)) {
            typeScale.forEach { t ->
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    SpecText(t, t.tag, Modifier.width(76.dp))
                    SpecText(t, t.weightName, Modifier.weight(1f))
                    SpecText(t, "${t.size}/${t.line}")
                }
            }
        }
    }
}

@Composable
private fun SpecText(spec: TypeSpec, text: String, modifier: Modifier = Modifier) {
    Text(
        text = text,
        modifier = modifier,
        fontFamily = MaterialTheme.typography.bodyLarge.fontFamily,
        fontSize = spec.size.sp,
        lineHeight = spec.line.sp,
        fontWeight = spec.weight,
        color = MaterialTheme.colorScheme.inkStrong,
        maxLines = 1
    )
}

// ─────────────────────────────────────────────────────────────────────
// Iconography
// ─────────────────────────────────────────────────────────────────────

private val iconRows = listOf(
    listOf(
        RetroGlyph.Paw, RetroGlyph.Home, RetroGlyph.Heart, RetroGlyph.Cross,
        RetroGlyph.Bone, RetroGlyph.Gift, RetroGlyph.Bell, RetroGlyph.Leaf
    ),
    listOf(
        RetroGlyph.Fish, RetroGlyph.Bowl, RetroGlyph.Stethoscope, RetroGlyph.Camera,
        RetroGlyph.Star, RetroGlyph.Bolt, RetroGlyph.Globe
    ),
    listOf(
        RetroGlyph.Flower, RetroGlyph.Rainbow, RetroGlyph.Rocket, RetroGlyph.Planet,
        RetroGlyph.Cassette, RetroGlyph.Crown
    )
)

@Composable
internal fun ShowcaseIconographySection() {
    val scheme = MaterialTheme.colorScheme

    ShowcaseSection(title = "Iconography") {
        Column(verticalArrangement = Arrangement.spacedBy(14.dp)) {
            iconRows.forEach { row ->
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.spacedBy(4.dp)
                ) {
                    row.forEach { glyph ->
                        Box(
                            modifier = Modifier.weight(1f),
                            contentAlignment = Alignment.Center
                        ) {
                            RetroIcon(glyph = glyph, size = 32.dp, description = glyph.name)
                        }
                    }
                    repeat(8 - row.size) { Spacer(Modifier.weight(1f)) }
                }
            }
        }

        Row(
            modifier = Modifier
                .fillMaxWidth()
                .clip(RoundedCornerShape(16.dp))
                .background(scheme.surfaceVariant.copy(alpha = 0.6f))
                .padding(horizontal = 12.dp, vertical = 10.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(8.dp)
        ) {
            Icon(
                imageVector = Icons.Default.Info,
                contentDescription = null,
                tint = scheme.onSurfaceVariant,
                modifier = Modifier.size(16.dp)
            )
            Text(
                text = "Use retro icon style for a friendly & consistent look.",
                style = MaterialTheme.typography.labelMedium,
                color = scheme.onSurface
            )
        }
    }
}

// ─────────────────────────────────────────────────────────────────────
// Foundations: radius, spacing, shadows, grid
// ─────────────────────────────────────────────────────────────────────

@Composable
internal fun ShowcaseFoundationsSection() {
    val scheme = MaterialTheme.colorScheme

    ShowcaseSection(title = "Foundations") {
        ShowcaseLabel("Radius")
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.spacedBy(12.dp),
            verticalAlignment = Alignment.Bottom
        ) {
            listOf(2, 4, 8, 12, 16).forEach { radius ->
                TokenCell(label = "$radius", boxHeight = 40.dp) {
                    Box(
                        modifier = Modifier
                            .size(40.dp)
                            .clip(RoundedCornerShape(radius.dp))
                            .background(scheme.surface)
                            .border(1.2.dp, scheme.outline, RoundedCornerShape(radius.dp))
                    )
                }
            }
        }

        ShowcaseLabel("Spacing")
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.spacedBy(12.dp),
            verticalAlignment = Alignment.Bottom
        ) {
            listOf(2, 4, 8, 12, 16, 24).forEach { space ->
                TokenCell(label = "$space", boxHeight = 24.dp) {
                    Box(
                        modifier = Modifier
                            .size(space.dp)
                            .background(scheme.primary.copy(alpha = 0.35f), RoundedCornerShape(2.dp))
                    )
                }
            }
        }

        ShowcaseLabel("Shadows")
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .padding(vertical = 6.dp),
            horizontalArrangement = Arrangement.spacedBy(20.dp)
        ) {
            listOf(1, 3, 6, 12).forEach { elevation ->
                Box(
                    modifier = Modifier
                        .size(40.dp)
                        .shadow(
                            elevation = elevation.dp,
                            shape = RoundedCornerShape(12.dp),
                            ambientColor = RetroOrange,
                            spotColor = RetroOrange
                        )
                        .background(scheme.surface, RoundedCornerShape(12.dp))
                )
            }
        }

        ShowcaseLabel("Grid")
        Column(verticalArrangement = Arrangement.spacedBy(10.dp)) {
            repeat(2) {
                Row(horizontalArrangement = Arrangement.spacedBy(22.dp)) {
                    repeat(4) {
                        Box(
                            modifier = Modifier
                                .size(14.dp)
                                .clip(CircleShape)
                                .background(scheme.outline.copy(alpha = 0.5f))
                        )
                    }
                }
            }
        }
    }
}

@Composable
private fun TokenCell(
    label: String,
    boxHeight: Dp,
    content: @Composable () -> Unit
) {
    Column(
        horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.spacedBy(4.dp)
    ) {
        Box(
            modifier = Modifier.height(boxHeight),
            contentAlignment = Alignment.BottomCenter
        ) { content() }
        Text(
            text = label,
            style = MaterialTheme.typography.labelSmall,
            color = MaterialTheme.colorScheme.onSurfaceVariant
        )
    }
}
