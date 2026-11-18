package com.example.animaunity_android_rust.core.designsystem.components

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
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
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import coil.compose.AsyncImage
import com.example.animaunity_android_rust.core.designsystem.illustrations.drawIntroHeart
import com.example.animaunity_android_rust.core.designsystem.illustrations.drawIntroPaw
import com.example.animaunity_android_rust.core.designsystem.theme.AccentLavender
import com.example.animaunity_android_rust.core.designsystem.theme.AccentPink
import com.example.animaunity_android_rust.core.designsystem.theme.AccentYellow
import com.example.animaunity_android_rust.core.designsystem.theme.AnimaTheme
import com.example.animaunity_android_rust.core.designsystem.theme.AquaBottom
import com.example.animaunity_android_rust.core.designsystem.theme.AquaTop
import com.example.animaunity_android_rust.core.designsystem.theme.BubblegumBottom
import com.example.animaunity_android_rust.core.designsystem.theme.BubblegumTop
import com.example.animaunity_android_rust.core.designsystem.theme.CreamBottom
import com.example.animaunity_android_rust.core.designsystem.theme.CreamTop
import com.example.animaunity_android_rust.core.designsystem.theme.InkGreen
import com.example.animaunity_android_rust.core.designsystem.theme.InterFont
import com.example.animaunity_android_rust.core.designsystem.theme.SunnyBottom
import com.example.animaunity_android_rust.core.designsystem.theme.SunnyTop

/** Warna header per tab. [accent] dipakai untuk ikon aksen di samping judul. */
data class TabStyle(val top: Color, val bottom: Color, val accent: Color)

val HomeStyle = TabStyle(SunnyTop, SunnyBottom, AccentPink)
val PetsStyle = TabStyle(AquaTop, AquaBottom, InkGreen)
val VetCareStyle = TabStyle(AquaTop, AquaBottom, AccentPink)
val CommunityStyle = TabStyle(BubblegumTop, BubblegumBottom, AccentYellow)
val ProfileStyle = TabStyle(CreamTop, CreamBottom, AccentPink)

/** Header modern bersudut bawah membulat dengan tipografi Inter tegas. */
@Composable
fun TabHeader(
    title: String,
    style: TabStyle,
    modifier: Modifier = Modifier,
    subtitle: String? = null,
    trailing: (@Composable () -> Unit)? = null
) {
    Box(
        modifier = modifier
            .fillMaxWidth()
            .clip(RoundedCornerShape(bottomStart = 28.dp, bottomEnd = 28.dp))
            .background(Brush.verticalGradient(listOf(style.top, style.bottom)))
            .statusBarsPadding()
            .padding(start = 22.dp, end = 22.dp, top = 14.dp, bottom = 22.dp)
    ) {
        Row(verticalAlignment = Alignment.CenterVertically) {
            Column(modifier = Modifier.weight(1f)) {
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Text(
                        text = title,
                        fontFamily = InterFont,
                        fontWeight = FontWeight.ExtraBold,
                        fontSize = 26.sp,
                        lineHeight = 31.sp,
                        letterSpacing = (-0.5).sp,
                        color = InkGreen,
                        modifier = Modifier.weight(1f, fill = false)
                    )
                    Spacer(Modifier.width(8.dp))
                    Canvas(modifier = Modifier.size(19.dp)) {
                        drawIntroHeart(size.width / 2f, size.height / 2f, size.minDimension, style.accent)
                    }
                }

                if (subtitle != null) {
                    Spacer(Modifier.size(4.dp))
                    Text(
                        text = subtitle,
                        style = MaterialTheme.typography.bodyMedium,
                        color = InkGreen.copy(alpha = 0.82f)
                    )
                }
            }

            if (trailing != null) {
                Spacer(Modifier.width(12.dp))
                trailing()
            }
        }
    }
}

/** Tombol pill aksi header dengan gradien emerald modern. */
@Composable
fun HeaderPill(label: String, onClick: () -> Unit, modifier: Modifier = Modifier) {
    val extended = AnimaTheme.colors
    Box(
        modifier = modifier
            .heightIn(min = 42.dp)
            .clip(CircleShape)
            .background(
                Brush.horizontalGradient(
                    colors = listOf(
                        extended.primaryGradientStart,
                        extended.primaryGradientEnd
                    )
                )
            )
            .border(1.dp, Color.White.copy(alpha = 0.25f), CircleShape)
            .clickable(role = Role.Button, onClick = onClick)
            .padding(horizontal = 16.dp),
        contentAlignment = Alignment.Center
    ) {
        Text(
            text = label,
            style = MaterialTheme.typography.labelLarge,
            fontWeight = FontWeight.SemiBold,
            color = Color.White
        )
    }
}

@Composable
fun SectionHeader(
    title: String,
    modifier: Modifier = Modifier,
    actionLabel: String? = null,
    onAction: () -> Unit = {}
) {
    Row(
        modifier = modifier
            .fillMaxWidth()
            .heightIn(min = 40.dp),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.SpaceBetween
    ) {
        Text(
            text = title,
            style = MaterialTheme.typography.titleLarge,
            color = MaterialTheme.colorScheme.onBackground
        )
        if (actionLabel != null) {
            TextButton(onClick = onAction) {
                Text(actionLabel, style = MaterialTheme.typography.labelLarge)
            }
        }
    }
}

/** Avatar bulat berwarna dengan cap kaki dan hairline ring, untuk hewan. */
@Composable
fun PetAvatar(accent: Color, diameter: Dp, modifier: Modifier = Modifier) {
    Box(
        modifier = modifier
            .size(diameter)
            .clip(CircleShape)
            .background(accent)
            .border(1.5.dp, Color.White.copy(alpha = 0.7f), CircleShape),
        contentAlignment = Alignment.Center
    ) {
        Canvas(Modifier.size(diameter * 0.5f)) {
            drawIntroPaw(size.width / 2f, size.height / 2f, size.minDimension, InkGreen)
        }
    }
}

private val AvatarPalette = listOf(AccentYellow, AccentPink, AccentLavender)

/** Avatar bulat dengan huruf pertama nama; warnanya konsisten per nama. */
@Composable
fun InitialAvatar(name: String, diameter: Dp, modifier: Modifier = Modifier) {
    val color = AvatarPalette[(name.hashCode() and 0x7fffffff) % AvatarPalette.size]
    Box(
        modifier = modifier
            .size(diameter)
            .clip(CircleShape)
            .background(color)
            .border(1.dp, Color.White.copy(alpha = 0.65f), CircleShape),
        contentAlignment = Alignment.Center
    ) {
        Text(
            text = name.trim().firstOrNull()?.uppercase() ?: "?",
            style = if (diameter >= 56.dp) {
                MaterialTheme.typography.titleLarge
            } else {
                MaterialTheme.typography.titleMedium
            },
            fontWeight = FontWeight.Bold,
            color = InkGreen
        )
    }
}

/** Avatar pengguna berbasis URL dengan fallback inisial. */
@Composable
fun UserAvatar(
    name: String,
    avatarUrl: String?,
    diameter: Dp,
    modifier: Modifier = Modifier
) {
    val imageUrl = avatarUrl?.trim()?.takeIf { it.isNotEmpty() }

    if (imageUrl == null) {
        InitialAvatar(name = name, diameter = diameter, modifier = modifier)
    } else {
        Box(
            modifier = modifier
                .size(diameter)
                .clip(CircleShape)
                .border(1.dp, AnimaTheme.colors.borderGlow, CircleShape),
            contentAlignment = Alignment.Center
        ) {
            InitialAvatar(name = name, diameter = diameter)
            AsyncImage(
                model = imageUrl,
                contentDescription = "Foto profil $name",
                contentScale = ContentScale.Crop,
                modifier = Modifier
                    .fillMaxSize()
                    .clip(CircleShape)
            )
        }
    }
}

enum class UiSymbol {
    Search, Sliders, Bell, ArrowRight, ChevronRight, ChevronLeft, ChevronDown,
    Check, HeartOutline, HeartFilled, Pin, Calendar, Comment, Bookmark,
    Edit, Plus, Sort, Grid, Megaphone, Help
}

@Composable
fun VectorSymbol(
    symbol: UiSymbol,
    tint: Color,
    modifier: Modifier = Modifier,
    size: Dp = 16.dp
) {
    Canvas(modifier = modifier.size(size)) {
        val w = this.size.width
        val h = this.size.height
        val sw = (w / 16f) * 1.55f
        val stroke = Stroke(width = sw, cap = StrokeCap.Round, join = StrokeJoin.Round)

        when (symbol) {
            UiSymbol.Search -> {
                val r = w * 0.34f
                drawCircle(tint, r, Offset(r + sw, r + sw), style = stroke)
                drawLine(tint, Offset(r * 1.72f, r * 1.72f), Offset(w - sw, h - sw), sw, StrokeCap.Round)
            }
            UiSymbol.Sliders -> {
                listOf(0.24f to 0.35f, 0.50f to 0.70f, 0.76f to 0.42f).forEach { (yf, kf) ->
                    val y = h * yf
                    drawLine(tint, Offset(sw, y), Offset(w - sw, y), sw * 0.9f, StrokeCap.Round)
                    drawCircle(tint, w * 0.11f, Offset(w * kf, y))
                }
            }
            UiSymbol.Bell -> {
                val p = Path().apply {
                    moveTo(w * 0.22f, h * 0.72f)
                    lineTo(w * 0.78f, h * 0.72f)
                    lineTo(w * 0.68f, h * 0.58f)
                    lineTo(w * 0.68f, h * 0.38f)
                    cubicTo(w * 0.68f, h * 0.20f, w * 0.32f, h * 0.20f, w * 0.32f, h * 0.38f)
                    lineTo(w * 0.32f, h * 0.58f)
                    close()
                }
                drawPath(p, tint, style = stroke)
                drawLine(tint, Offset(w * 0.42f, h * 0.84f), Offset(w * 0.58f, h * 0.84f), sw, StrokeCap.Round)
            }
            UiSymbol.ArrowRight -> {
                drawLine(tint, Offset(w * 0.20f, h * 0.50f), Offset(w * 0.80f, h * 0.50f), sw, StrokeCap.Round)
                val head = Path().apply {
                    moveTo(w * 0.55f, h * 0.26f)
                    lineTo(w * 0.80f, h * 0.50f)
                    lineTo(w * 0.55f, h * 0.74f)
                }
                drawPath(head, tint, style = stroke)
            }
            UiSymbol.ChevronRight -> {
                val p = Path().apply {
                    moveTo(w * 0.36f, h * 0.22f)
                    lineTo(w * 0.68f, h * 0.50f)
                    lineTo(w * 0.36f, h * 0.78f)
                }
                drawPath(p, tint, style = stroke)
            }
            UiSymbol.ChevronLeft -> {
                val p = Path().apply {
                    moveTo(w * 0.64f, h * 0.22f)
                    lineTo(w * 0.32f, h * 0.50f)
                    lineTo(w * 0.64f, h * 0.78f)
                }
                drawPath(p, tint, style = stroke)
            }
            UiSymbol.ChevronDown -> {
                val p = Path().apply {
                    moveTo(w * 0.24f, h * 0.36f)
                    lineTo(w * 0.50f, h * 0.64f)
                    lineTo(w * 0.76f, h * 0.36f)
                }
                drawPath(p, tint, style = stroke)
            }
            UiSymbol.Check -> {
                val p = Path().apply {
                    moveTo(w * 0.22f, h * 0.52f)
                    lineTo(w * 0.42f, h * 0.72f)
                    lineTo(w * 0.78f, h * 0.30f)
                }
                drawPath(p, tint, style = stroke)
            }
            UiSymbol.HeartOutline, UiSymbol.HeartFilled -> {
                val p = Path().apply {
                    moveTo(w * 0.50f, h * 0.82f)
                    cubicTo(w * 0.14f, h * 0.58f, w * 0.14f, h * 0.24f, w * 0.36f, h * 0.24f)
                    cubicTo(w * 0.44f, h * 0.24f, w * 0.50f, h * 0.31f, w * 0.50f, h * 0.36f)
                    cubicTo(w * 0.50f, h * 0.31f, w * 0.56f, h * 0.24f, w * 0.64f, h * 0.24f)
                    cubicTo(w * 0.86f, h * 0.24f, w * 0.86f, h * 0.58f, w * 0.50f, h * 0.82f)
                    close()
                }
                if (symbol == UiSymbol.HeartFilled) drawPath(p, tint)
                drawPath(p, tint, style = stroke)
            }
            UiSymbol.Pin -> {
                val p = Path().apply {
                    moveTo(w * 0.50f, h * 0.88f)
                    cubicTo(w * 0.22f, h * 0.58f, w * 0.22f, h * 0.20f, w * 0.50f, h * 0.20f)
                    cubicTo(w * 0.78f, h * 0.20f, w * 0.78f, h * 0.58f, w * 0.50f, h * 0.88f)
                    close()
                }
                drawPath(p, tint, style = stroke)
                drawCircle(tint, w * 0.10f, Offset(w * 0.50f, h * 0.42f))
            }
            UiSymbol.Calendar -> {
                drawRoundRect(
                    tint,
                    topLeft = Offset(w * 0.16f, h * 0.22f),
                    size = Size(w * 0.68f, h * 0.62f),
                    cornerRadius = CornerRadius(w * 0.12f),
                    style = stroke
                )
                drawLine(tint, Offset(w * 0.16f, h * 0.42f), Offset(w * 0.84f, h * 0.42f), sw * 0.9f)
                drawLine(tint, Offset(w * 0.34f, h * 0.14f), Offset(w * 0.34f, h * 0.28f), sw, StrokeCap.Round)
                drawLine(tint, Offset(w * 0.66f, h * 0.14f), Offset(w * 0.66f, h * 0.28f), sw, StrokeCap.Round)
            }
            UiSymbol.Comment -> {
                val p = Path().apply {
                    moveTo(w * 0.20f, h * 0.24f)
                    lineTo(w * 0.80f, h * 0.24f)
                    lineTo(w * 0.80f, h * 0.66f)
                    lineTo(w * 0.44f, h * 0.66f)
                    lineTo(w * 0.26f, h * 0.82f)
                    lineTo(w * 0.26f, h * 0.66f)
                    lineTo(w * 0.20f, h * 0.66f)
                    close()
                }
                drawPath(p, tint, style = stroke)
            }
            UiSymbol.Bookmark -> {
                val p = Path().apply {
                    moveTo(w * 0.28f, h * 0.18f)
                    lineTo(w * 0.72f, h * 0.18f)
                    lineTo(w * 0.72f, h * 0.84f)
                    lineTo(w * 0.50f, h * 0.68f)
                    lineTo(w * 0.28f, h * 0.84f)
                    close()
                }
                drawPath(p, tint, style = stroke)
            }
            UiSymbol.Edit -> {
                val p = Path().apply {
                    moveTo(w * 0.22f, h * 0.78f)
                    lineTo(w * 0.34f, h * 0.76f)
                    lineTo(w * 0.78f, h * 0.32f)
                    lineTo(w * 0.68f, h * 0.22f)
                    lineTo(w * 0.24f, h * 0.66f)
                    close()
                }
                drawPath(p, tint, style = stroke)
            }
            UiSymbol.Plus -> {
                drawLine(tint, Offset(w * 0.50f, h * 0.22f), Offset(w * 0.50f, h * 0.78f), sw * 1.15f, StrokeCap.Round)
                drawLine(tint, Offset(w * 0.22f, h * 0.50f), Offset(w * 0.78f, h * 0.50f), sw * 1.15f, StrokeCap.Round)
            }
            UiSymbol.Sort -> {
                drawLine(tint, Offset(w * 0.34f, h * 0.22f), Offset(w * 0.34f, h * 0.78f), sw, StrokeCap.Round)
                drawLine(tint, Offset(w * 0.20f, h * 0.36f), Offset(w * 0.34f, h * 0.22f), sw, StrokeCap.Round)
                drawLine(tint, Offset(w * 0.48f, h * 0.36f), Offset(w * 0.34f, h * 0.22f), sw, StrokeCap.Round)
                drawLine(tint, Offset(w * 0.66f, h * 0.22f), Offset(w * 0.66f, h * 0.78f), sw, StrokeCap.Round)
                drawLine(tint, Offset(w * 0.52f, h * 0.64f), Offset(w * 0.66f, h * 0.78f), sw, StrokeCap.Round)
                drawLine(tint, Offset(w * 0.80f, h * 0.64f), Offset(w * 0.66f, h * 0.78f), sw, StrokeCap.Round)
            }
            UiSymbol.Grid -> {
                val g = w * 0.12f
                val cell = (w - g * 3f) / 2f
                listOf(g to g, (g * 2f + cell) to g, g to (g * 2f + cell), (g * 2f + cell) to (g * 2f + cell)).forEach { (x, y) ->
                    drawRoundRect(tint, Offset(x, y), Size(cell, cell), CornerRadius(w * 0.10f))
                }
            }
            UiSymbol.Megaphone -> {
                val p = Path().apply {
                    moveTo(w * 0.18f, h * 0.44f)
                    lineTo(w * 0.78f, h * 0.22f)
                    lineTo(w * 0.78f, h * 0.74f)
                    lineTo(w * 0.18f, h * 0.58f)
                    close()
                }
                drawPath(p, tint)
                drawLine(tint, Offset(w * 0.30f, h * 0.60f), Offset(w * 0.36f, h * 0.82f), sw * 1.1f, StrokeCap.Round)
            }
            UiSymbol.Help -> {
                val p = Path().apply {
                    moveTo(w * 0.36f, h * 0.34f)
                    cubicTo(w * 0.36f, h * 0.18f, w * 0.66f, h * 0.18f, w * 0.66f, h * 0.36f)
                    cubicTo(w * 0.66f, h * 0.48f, w * 0.50f, h * 0.50f, w * 0.50f, h * 0.60f)
                }
                drawPath(p, tint, style = stroke)
                drawCircle(tint, w * 0.07f, Offset(w * 0.50f, h * 0.78f))
            }
        }
    }
}
