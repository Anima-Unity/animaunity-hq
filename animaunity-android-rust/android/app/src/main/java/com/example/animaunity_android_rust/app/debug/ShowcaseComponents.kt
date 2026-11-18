package com.example.animaunity_android_rust.app.debug

import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.animateColorAsState
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ExperimentalLayoutApi
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.selection.selectable
import androidx.compose.foundation.selection.selectableGroup
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.ArrowBack
import androidx.compose.material.icons.automirrored.filled.ArrowForward
import androidx.compose.material.icons.filled.CheckCircle
import androidx.compose.material.icons.filled.Close
import androidx.compose.material.icons.filled.Email
import androidx.compose.material.icons.filled.KeyboardArrowDown
import androidx.compose.material.icons.filled.Lock
import androidx.compose.material.icons.filled.Notifications
import androidx.compose.material.icons.filled.PlayArrow
import androidx.compose.material.icons.filled.Settings
import androidx.compose.material.icons.filled.Share
import androidx.compose.material.icons.filled.Warning
import androidx.compose.material3.Badge
import androidx.compose.material3.BadgedBox
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.LinearProgressIndicator
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.OutlinedTextFieldDefaults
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
import androidx.compose.ui.draw.rotate
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.text.input.PasswordVisualTransformation
import androidx.compose.ui.text.input.VisualTransformation
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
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
import com.example.animaunity_android_rust.core.designsystem.theme.AnimaTheme
import com.example.animaunity_android_rust.core.designsystem.theme.ErrorRed
import com.example.animaunity_android_rust.core.designsystem.theme.InfoBlue
import com.example.animaunity_android_rust.core.designsystem.theme.RetroCocoa
import com.example.animaunity_android_rust.core.designsystem.theme.RetroLavender
import com.example.animaunity_android_rust.core.designsystem.theme.RetroYellow
import com.example.animaunity_android_rust.core.designsystem.theme.SuccessGreen
import com.example.animaunity_android_rust.core.designsystem.theme.WarningAmber
import com.example.animaunity_android_rust.core.designsystem.theme.inkStrong

// ─────────────────────────────────────────────────────────────────────
// Buttons & Controls
// ─────────────────────────────────────────────────────────────────────

internal enum class ShowcaseButtonStyle { Primary, Secondary, Ghost, Tonal }

@Composable
internal fun ShowcaseButton(
    label: String,
    onClick: () -> Unit,
    modifier: Modifier = Modifier,
    style: ShowcaseButtonStyle = ShowcaseButtonStyle.Primary,
    trailingArrow: Boolean = false,
    leading: (@Composable () -> Unit)? = null
) {
    val scheme = MaterialTheme.colorScheme
    val shape = RoundedCornerShape(28.dp)
    val (container, content, borderColor) = when (style) {
        ShowcaseButtonStyle.Primary -> Triple(scheme.primary, scheme.onPrimary, Color.Transparent)
        ShowcaseButtonStyle.Secondary -> Triple(Color.Transparent, scheme.inkStrong, scheme.inkStrong)
        ShowcaseButtonStyle.Ghost -> Triple(scheme.surface.copy(alpha = 0.5f), scheme.inkStrong, scheme.outline)
        ShowcaseButtonStyle.Tonal -> Triple(
            RetroYellow.copy(alpha = 0.35f),
            scheme.inkStrong,
            RetroYellow.copy(alpha = 0.6f)
        )
    }

    Row(
        modifier = modifier
            .heightIn(min = 52.dp)
            .clip(shape)
            .background(container)
            .border(1.5.dp, borderColor, shape)
            .clickable(onClickLabel = label, role = Role.Button, onClick = onClick)
            .padding(horizontal = 22.dp),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.spacedBy(10.dp, Alignment.CenterHorizontally)
    ) {
        leading?.invoke()
        Text(
            text = label,
            style = MaterialTheme.typography.labelLarge,
            fontWeight = FontWeight.SemiBold,
            color = content
        )
        if (trailingArrow) {
            Icon(
                imageVector = Icons.AutoMirrored.Filled.ArrowForward,
                contentDescription = null,
                tint = content,
                modifier = Modifier.size(18.dp)
            )
        }
    }
}

@Composable
internal fun ShowcaseButtonsSection() {
    val scheme = MaterialTheme.colorScheme
    var notifications by rememberSaveable { mutableStateOf(true) }
    var autoAdopt by rememberSaveable { mutableStateOf(true) }
    var segment by rememberSaveable { mutableStateOf(0) }

    ShowcaseSection(title = "Buttons & Controls") {
        ShowcaseButton(
            label = "Primary Button",
            onClick = {},
            modifier = Modifier.fillMaxWidth(),
            style = ShowcaseButtonStyle.Primary,
            trailingArrow = true
        )
        ShowcaseButton(
            label = "Secondary Button",
            onClick = {},
            modifier = Modifier.fillMaxWidth(),
            style = ShowcaseButtonStyle.Secondary,
            trailingArrow = true
        )
        ShowcaseButton(
            label = "Ghost Button",
            onClick = {},
            modifier = Modifier.fillMaxWidth(),
            style = ShowcaseButtonStyle.Ghost
        )

        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                CircleAction(label = "Favorit") {
                    RetroIcon(glyph = RetroGlyph.Heart, size = 20.dp)
                }
                CircleAction(label = "Simpan") {
                    RetroIcon(glyph = RetroGlyph.Bookmark, size = 20.dp, tint = scheme.inkStrong)
                }
                CircleAction(label = "Bagikan") {
                    Icon(
                        imageVector = Icons.Default.Share,
                        contentDescription = null,
                        tint = scheme.inkStrong,
                        modifier = Modifier.size(18.dp)
                    )
                }
            }
            Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                Switch(
                    checked = notifications,
                    onCheckedChange = { notifications = it },
                    colors = SwitchDefaults.colors(
                        checkedTrackColor = scheme.primary,
                        checkedThumbColor = Color.White,
                        uncheckedTrackColor = scheme.surfaceVariant,
                        uncheckedThumbColor = scheme.outline,
                        uncheckedBorderColor = scheme.outline
                    )
                )
                Switch(
                    checked = autoAdopt,
                    onCheckedChange = { autoAdopt = it },
                    colors = SwitchDefaults.colors(
                        checkedTrackColor = SuccessGreen,
                        checkedThumbColor = Color.White,
                        uncheckedTrackColor = scheme.surfaceVariant,
                        uncheckedThumbColor = scheme.outline,
                        uncheckedBorderColor = scheme.outline
                    )
                )
            }
        }

        ShowcaseSegmented(
            options = listOf("All", "Adopt", "Donate"),
            selectedIndex = segment,
            onSelect = { segment = it }
        )

        ShowcaseButton(
            label = "Button with Icon",
            onClick = {},
            style = ShowcaseButtonStyle.Tonal,
            leading = { RetroIcon(glyph = RetroGlyph.Paw, size = 20.dp) }
        )
    }
}

@Composable
private fun CircleAction(label: String, content: @Composable () -> Unit) {
    val scheme = MaterialTheme.colorScheme
    Box(
        modifier = Modifier
            .size(42.dp)
            .clip(CircleShape)
            .background(scheme.surface)
            .border(1.3.dp, scheme.inkStrong.copy(alpha = 0.75f), CircleShape)
            .clickable(onClickLabel = label, role = Role.Button, onClick = {}),
        contentAlignment = Alignment.Center
    ) { content() }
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
// Input Fields
// ─────────────────────────────────────────────────────────────────────

@Composable
internal fun ShowcaseInputsSection() {
    val scheme = MaterialTheme.colorScheme
    var email by rememberSaveable { mutableStateOf("") }
    var password by rememberSaveable { mutableStateOf("") }
    var passwordVisible by rememberSaveable { mutableStateOf(false) }

    ShowcaseSection(title = "Input Fields") {
        ShowcaseField(
            label = "Email Address",
            value = email,
            onValueChange = { email = it },
            placeholder = "you@example.com",
            keyboardType = KeyboardType.Email,
            leading = {
                Icon(
                    imageVector = Icons.Default.Email,
                    contentDescription = null,
                    tint = scheme.onSurfaceVariant
                )
            }
        )
        ShowcaseField(
            label = "Password",
            value = password,
            onValueChange = { password = it },
            placeholder = "Enter your password",
            keyboardType = KeyboardType.Password,
            visualTransformation = if (passwordVisible) {
                VisualTransformation.None
            } else {
                PasswordVisualTransformation()
            },
            leading = {
                Icon(
                    imageVector = Icons.Default.Lock,
                    contentDescription = null,
                    tint = scheme.onSurfaceVariant
                )
            },
            trailing = {
                IconButton(onClick = { passwordVisible = !passwordVisible }) {
                    RetroIcon(
                        glyph = if (passwordVisible) RetroGlyph.Eye else RetroGlyph.EyeOff,
                        size = 22.dp,
                        tint = scheme.onSurfaceVariant,
                        description = if (passwordVisible) "Sembunyikan kata sandi" else "Tampilkan kata sandi"
                    )
                }
            }
        )
        StatePill(message = "Looks good!", accent = SuccessGreen, icon = Icons.Default.CheckCircle)
        StatePill(message = "Invalid email address", accent = ErrorRed, icon = Icons.Default.Warning)
    }
}

@Composable
private fun ShowcaseField(
    label: String,
    value: String,
    onValueChange: (String) -> Unit,
    placeholder: String,
    leading: @Composable () -> Unit,
    modifier: Modifier = Modifier,
    trailing: (@Composable () -> Unit)? = null,
    visualTransformation: VisualTransformation = VisualTransformation.None,
    keyboardType: KeyboardType = KeyboardType.Text
) {
    val scheme = MaterialTheme.colorScheme

    Column(modifier = modifier, verticalArrangement = Arrangement.spacedBy(6.dp)) {
        Text(
            text = label,
            style = MaterialTheme.typography.labelLarge,
            fontWeight = FontWeight.SemiBold,
            color = scheme.inkStrong
        )
        OutlinedTextField(
            value = value,
            onValueChange = onValueChange,
            modifier = Modifier.fillMaxWidth(),
            singleLine = true,
            shape = RoundedCornerShape(20.dp),
            placeholder = { Text(placeholder) },
            leadingIcon = leading,
            trailingIcon = trailing,
            visualTransformation = visualTransformation,
            keyboardOptions = KeyboardOptions(keyboardType = keyboardType),
            colors = OutlinedTextFieldDefaults.colors(
                focusedBorderColor = scheme.primary,
                unfocusedBorderColor = scheme.outline,
                focusedContainerColor = scheme.surface,
                unfocusedContainerColor = scheme.surface
            )
        )
    }
}

@Composable
private fun StatePill(message: String, accent: Color, icon: ImageVector) {
    val scheme = MaterialTheme.colorScheme
    val shape = RoundedCornerShape(20.dp)

    Row(
        modifier = Modifier
            .fillMaxWidth()
            .clip(shape)
            .background(scheme.surface)
            .border(1.5.dp, accent, shape)
            .padding(horizontal = 14.dp, vertical = 12.dp),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.spacedBy(10.dp)
    ) {
        Icon(
            imageVector = icon,
            contentDescription = null,
            tint = accent,
            modifier = Modifier.size(22.dp)
        )
        Text(
            text = message,
            style = MaterialTheme.typography.bodyMedium,
            color = scheme.onSurface
        )
    }
}

// ─────────────────────────────────────────────────────────────────────
// Cards
// ─────────────────────────────────────────────────────────────────────

@Composable
internal fun ShowcaseCardsSection() {
    val scheme = MaterialTheme.colorScheme

    ShowcaseSection(title = "Cards") {
        AnimaCard(
            modifier = Modifier.fillMaxWidth(),
            variant = AnimaCardVariant.Elevated,
            onClick = {}
        ) {
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(10.dp),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(12.dp)
            ) {
                ShowcaseImage(
                    url = ShowcaseAssets.CAT_PHOTO,
                    contentDescription = "Milo kucing",
                    modifier = Modifier
                        .size(88.dp)
                        .clip(RoundedCornerShape(18.dp))
                )
                Column(
                    modifier = Modifier.weight(1f),
                    verticalArrangement = Arrangement.spacedBy(2.dp)
                ) {
                    Row(verticalAlignment = Alignment.CenterVertically) {
                        Text(
                            text = "Milo ",
                            style = MaterialTheme.typography.titleMedium,
                            fontWeight = FontWeight.Bold,
                            color = scheme.inkStrong
                        )
                        Text(
                            text = "♂",
                            style = MaterialTheme.typography.titleMedium,
                            fontWeight = FontWeight.Bold,
                            color = InfoBlue
                        )
                    }
                    Text(
                        text = "2 tahun • Kucing",
                        style = MaterialTheme.typography.bodySmall,
                        color = scheme.onSurfaceVariant
                    )
                }
                Column(
                    modifier = Modifier.height(88.dp),
                    verticalArrangement = Arrangement.SpaceBetween,
                    horizontalAlignment = Alignment.End
                ) {
                    RetroIcon(glyph = RetroGlyph.Heart, size = 20.dp, description = "Favorit")
                    Icon(
                        imageVector = Icons.Default.KeyboardArrowDown,
                        contentDescription = "Lihat detail",
                        tint = scheme.onSurfaceVariant,
                        modifier = Modifier
                            .size(22.dp)
                            .rotate(-90f)
                    )
                }
            }
        }

        AnimaCard(
            modifier = Modifier.fillMaxWidth(),
            variant = AnimaCardVariant.Elevated
        ) {
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(12.dp),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(12.dp)
            ) {
                ShowcaseImage(
                    url = ShowcaseAssets.COMMUNITY,
                    contentDescription = null,
                    modifier = Modifier
                        .size(84.dp)
                        .clip(RoundedCornerShape(16.dp))
                )
                Column(
                    modifier = Modifier.weight(1f),
                    verticalArrangement = Arrangement.spacedBy(6.dp)
                ) {
                    Text(
                        text = "Bantu Hewan yang Membutuhkan!",
                        style = MaterialTheme.typography.titleSmall,
                        fontWeight = FontWeight.Bold,
                        color = scheme.inkStrong,
                        maxLines = 2,
                        overflow = TextOverflow.Ellipsis
                    )
                    Row(
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.spacedBy(8.dp)
                    ) {
                        LinearProgressIndicator(
                            progress = { 0.68f },
                            modifier = Modifier
                                .weight(1f)
                                .height(10.dp)
                                .clip(CircleShape),
                            color = scheme.primary,
                            trackColor = scheme.primaryContainer
                        )
                        Text(
                            text = "68%",
                            style = MaterialTheme.typography.labelLarge,
                            fontWeight = FontWeight.Bold,
                            color = scheme.inkStrong
                        )
                    }
                    Text(
                        text = "Rp 12.500.000 dari Rp 18.000.000",
                        style = MaterialTheme.typography.labelSmall,
                        color = scheme.onSurfaceVariant,
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis
                    )
                }
            }
        }
    }
}

// ─────────────────────────────────────────────────────────────────────
// Navigation (bottom bar)
// ─────────────────────────────────────────────────────────────────────

private val navItems = listOf(
    "Home" to RetroGlyph.Home,
    "Rescue" to RetroGlyph.Paw,
    "Pets" to RetroGlyph.Bone,
    "Community" to RetroGlyph.Chat,
    "Profile" to RetroGlyph.Person
)

@Composable
internal fun ShowcaseNavigationSection() {
    var tab by rememberSaveable { mutableStateOf(0) }

    ShowcaseSection(title = "Navigation") {
        val scheme = MaterialTheme.colorScheme
        val barShape = RoundedCornerShape(28.dp)

        Row(
            modifier = Modifier
                .fillMaxWidth()
                .clip(barShape)
                .background(scheme.surface)
                .border(1.dp, scheme.outline, barShape)
                .padding(6.dp)
                .selectableGroup(),
            horizontalArrangement = Arrangement.spacedBy(2.dp)
        ) {
            navItems.forEachIndexed { index, (label, glyph) ->
                val selected = index == tab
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
                            onClick = { tab = index }
                        )
                        .padding(vertical = 6.dp),
                    horizontalAlignment = Alignment.CenterHorizontally,
                    verticalArrangement = Arrangement.spacedBy(3.dp)
                ) {
                    RetroIcon(glyph = glyph, size = 24.dp, tint = tint)
                    Text(
                        text = label,
                        style = MaterialTheme.typography.labelSmall,
                        fontWeight = if (selected) FontWeight.Bold else FontWeight.Normal,
                        color = tint,
                        maxLines = 1
                    )
                    Box(
                        modifier = Modifier
                            .width(if (selected) 22.dp else 0.dp)
                            .height(3.dp)
                            .clip(CircleShape)
                            .background(if (selected) scheme.primary else Color.Transparent)
                    )
                }
            }
        }
    }
}

// ─────────────────────────────────────────────────────────────────────
// Badges & Chips
// ─────────────────────────────────────────────────────────────────────

@OptIn(ExperimentalLayoutApi::class)
@Composable
internal fun ShowcaseBadgesSection() {
    val scheme = MaterialTheme.colorScheme

    ShowcaseSection(title = "Badges & Chips") {
        FlowRow(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.spacedBy(8.dp),
            verticalArrangement = Arrangement.spacedBy(8.dp)
        ) {
            ShowcaseChip(
                label = "Adopted",
                container = scheme.surface,
                border = scheme.outline,
                content = scheme.inkStrong
            ) { RetroIcon(glyph = RetroGlyph.Heart, size = 14.dp) }
            ShowcaseChip(
                label = "Available",
                container = scheme.surface,
                border = scheme.outline,
                content = scheme.inkStrong
            ) {
                Box(
                    modifier = Modifier
                        .size(9.dp)
                        .clip(CircleShape)
                        .background(SuccessGreen)
                )
            }
            ShowcaseChip(
                label = "Featured",
                container = RetroYellow.copy(alpha = 0.25f),
                border = RetroYellow,
                content = scheme.inkStrong
            ) { RetroIcon(glyph = RetroGlyph.Star, size = 14.dp) }
            ShowcaseChip(
                label = "New",
                container = RetroLavender.copy(alpha = 0.3f),
                border = RetroLavender,
                content = scheme.inkStrong
            ) { RetroIcon(glyph = RetroGlyph.Star, size = 14.dp, tint = RetroLavender) }
        }

        FlowRow(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.spacedBy(8.dp),
            verticalArrangement = Arrangement.spacedBy(8.dp)
        ) {
            listOf(
                Triple("Success", SuccessGreen, "✓"),
                Triple("Warning", WarningAmber, "!"),
                Triple("Error", ErrorRed, "!"),
                Triple("Info", InfoBlue, "i")
            ).forEach { (label, accent, mark) ->
                ShowcaseChip(
                    label = label,
                    container = scheme.surface,
                    border = accent.copy(alpha = 0.7f),
                    content = scheme.inkStrong
                ) { MarkDot(symbol = mark, color = accent) }
            }
        }
    }
}

@Composable
private fun MarkDot(symbol: String, color: Color) {
    Box(
        modifier = Modifier
            .size(16.dp)
            .clip(CircleShape)
            .background(color),
        contentAlignment = Alignment.Center
    ) {
        Text(
            text = symbol,
            fontSize = 10.sp,
            lineHeight = 10.sp,
            fontWeight = FontWeight.Bold,
            color = Color.White
        )
    }
}

// ─────────────────────────────────────────────────────────────────────
// Alerts & Toast
// ─────────────────────────────────────────────────────────────────────

private data class AlertSpec(
    val title: String,
    val message: String,
    val container: Color,
    val accent: Color,
    val icon: ImageVector
)

@Composable
internal fun ShowcaseAlertsSection() {
    val scheme = MaterialTheme.colorScheme
    val extended = AnimaTheme.colors
    var hiddenMask by rememberSaveable { mutableStateOf(0) }

    val alerts = listOf(
        AlertSpec(
            "Success!", "Your action was successful.",
            extended.successContainer, SuccessGreen, Icons.Default.CheckCircle
        ),
        AlertSpec(
            "Almost there!", "Please complete your profile.",
            extended.warningContainer, WarningAmber, Icons.Default.Warning
        ),
        AlertSpec(
            "Oops!", "Something went wrong.",
            scheme.errorContainer, ErrorRed, Icons.Default.Warning
        )
    )

    ShowcaseSection(title = "Alerts & Toast") {
        alerts.forEachIndexed { index, spec ->
            AnimatedVisibility(visible = (hiddenMask and (1 shl index)) == 0) {
                AlertBanner(spec = spec, onDismiss = { hiddenMask = hiddenMask or (1 shl index) })
            }
        }
        if (hiddenMask == (1 shl alerts.size) - 1) {
            ShowcaseButton(
                label = "Tampilkan alert lagi",
                onClick = { hiddenMask = 0 },
                modifier = Modifier.fillMaxWidth(),
                style = ShowcaseButtonStyle.Ghost
            )
        }
    }
}

@Composable
private fun AlertBanner(spec: AlertSpec, onDismiss: () -> Unit) {
    val scheme = MaterialTheme.colorScheme
    val shape = RoundedCornerShape(16.dp)

    Row(
        modifier = Modifier
            .fillMaxWidth()
            .clip(shape)
            .background(spec.container)
            .border(1.dp, spec.accent.copy(alpha = 0.35f), shape)
            .padding(start = 12.dp, top = 8.dp, bottom = 8.dp, end = 4.dp),
        horizontalArrangement = Arrangement.spacedBy(10.dp),
        verticalAlignment = Alignment.CenterVertically
    ) {
        Icon(
            imageVector = spec.icon,
            contentDescription = null,
            tint = spec.accent,
            modifier = Modifier.size(22.dp)
        )
        Column(
            modifier = Modifier.weight(1f),
            verticalArrangement = Arrangement.spacedBy(2.dp)
        ) {
            Text(
                text = spec.title,
                style = MaterialTheme.typography.titleSmall,
                fontWeight = FontWeight.Bold,
                color = scheme.onSurface
            )
            Text(
                text = spec.message,
                style = MaterialTheme.typography.bodySmall,
                color = scheme.onSurfaceVariant
            )
        }
        IconButton(onClick = onDismiss, modifier = Modifier.size(36.dp)) {
            Icon(
                imageVector = Icons.Default.Close,
                contentDescription = "Tutup ${spec.title}",
                tint = scheme.onSurfaceVariant,
                modifier = Modifier.size(16.dp)
            )
        }
    }
}

// ─────────────────────────────────────────────────────────────────────
// Illustrations (gambar dari URL, bukan canvas)
// ─────────────────────────────────────────────────────────────────────

@Composable
internal fun ShowcaseIllustrationsSection() {
    val scheme = MaterialTheme.colorScheme

    ShowcaseSection(title = "Illustrations") {
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.spacedBy(10.dp)
        ) {
            listOf(ShowcaseAssets.MASCOT, ShowcaseAssets.COMMUNITY).forEach { url ->
                Box(
                    modifier = Modifier
                        .weight(1f)
                        .height(160.dp)
                        .clip(RoundedCornerShape(20.dp))
                        .background(scheme.tertiaryContainer.copy(alpha = 0.35f))
                        .border(1.dp, scheme.outline.copy(alpha = 0.6f), RoundedCornerShape(20.dp))
                        .padding(8.dp)
                ) {
                    ShowcaseImage(
                        url = url,
                        contentDescription = null,
                        modifier = Modifier.fillMaxSize(),
                        contentScale = ContentScale.Fit
                    )
                }
            }
        }
    }
}

// ─────────────────────────────────────────────────────────────────────
// Empty States
// ─────────────────────────────────────────────────────────────────────

@Composable
internal fun ShowcaseEmptyStatesSection() {
    ShowcaseSection(title = "Empty States") {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .horizontalScroll(rememberScrollState()),
            horizontalArrangement = Arrangement.spacedBy(10.dp)
        ) {
            EmptyStateCard(
                glyph = RetroGlyph.Paw,
                title = "No data yet",
                message = "Try again later or explore other features.",
                cta = "Explore"
            )
            EmptyStateCard(
                glyph = RetroGlyph.Search,
                title = "No results found",
                message = "Try a different keyword.",
                cta = "Try again"
            )
            EmptyStateCard(
                glyph = RetroGlyph.Heart,
                title = "You're all caught up!",
                message = "Check back later for more updates.",
                cta = "Back to Home"
            )
        }
    }
}

@Composable
private fun EmptyStateCard(
    glyph: RetroGlyph,
    title: String,
    message: String,
    cta: String
) {
    val scheme = MaterialTheme.colorScheme

    AnimaCard(
        modifier = Modifier.width(210.dp),
        variant = AnimaCardVariant.Tonal
    ) {
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .padding(16.dp),
            horizontalAlignment = Alignment.CenterHorizontally,
            verticalArrangement = Arrangement.spacedBy(8.dp)
        ) {
            Box(
                modifier = Modifier
                    .size(88.dp)
                    .clip(CircleShape)
                    .background(scheme.surface.copy(alpha = 0.7f))
                    .border(1.dp, scheme.outline.copy(alpha = 0.6f), CircleShape),
                contentAlignment = Alignment.Center
            ) {
                RetroIcon(glyph = glyph, size = 48.dp)
            }
            Text(
                text = title,
                style = MaterialTheme.typography.titleSmall,
                fontWeight = FontWeight.Bold,
                color = scheme.inkStrong,
                textAlign = TextAlign.Center
            )
            Text(
                text = message,
                style = MaterialTheme.typography.bodySmall,
                color = scheme.onSurfaceVariant,
                textAlign = TextAlign.Center,
                minLines = 2
            )
            ShowcaseButton(
                label = cta,
                onClick = {},
                modifier = Modifier.fillMaxWidth(),
                style = ShowcaseButtonStyle.Primary
            )
        }
    }
}

// ─────────────────────────────────────────────────────────────────────
// Loading & Progress
// ─────────────────────────────────────────────────────────────────────

@Composable
internal fun ShowcaseLoadingSection() {
    val scheme = MaterialTheme.colorScheme

    ShowcaseSection(title = "Loading & Progress") {
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceEvenly,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Box(modifier = Modifier.size(76.dp), contentAlignment = Alignment.Center) {
                CircularProgressIndicator(
                    progress = { 0.82f },
                    modifier = Modifier.fillMaxSize(),
                    color = scheme.primary,
                    trackColor = scheme.primaryContainer,
                    strokeWidth = 6.dp
                )
                RetroIcon(glyph = RetroGlyph.Paw, size = 30.dp)
            }
            CircularProgressIndicator(
                modifier = Modifier.size(36.dp),
                color = scheme.primary,
                strokeWidth = 3.dp
            )
            Box(modifier = Modifier.size(88.dp), contentAlignment = Alignment.Center) {
                CircularProgressIndicator(
                    progress = { 0.75f },
                    modifier = Modifier.fillMaxSize(),
                    color = scheme.primary,
                    trackColor = scheme.primaryContainer,
                    strokeWidth = 8.dp
                )
                Text(
                    text = "75%",
                    style = MaterialTheme.typography.titleLarge,
                    fontWeight = FontWeight.ExtraBold,
                    color = scheme.inkStrong
                )
            }
        }
        LinearProgressIndicator(
            progress = { 0.3f },
            modifier = Modifier
                .fillMaxWidth()
                .height(10.dp)
                .clip(CircleShape),
            color = scheme.primary,
            trackColor = scheme.primaryContainer
        )
    }
}

// ─────────────────────────────────────────────────────────────────────
// Example App Bar (frame ponsel)
// ─────────────────────────────────────────────────────────────────────

@Composable
internal fun ShowcaseAppBarSection() {
    val scheme = MaterialTheme.colorScheme
    val frame = RoundedCornerShape(28.dp)

    ShowcaseSection(title = "Example App Bar") {
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .clip(frame)
                .background(scheme.surface)
                .border(1.5.dp, scheme.outline, frame)
                .padding(horizontal = 14.dp, vertical = 12.dp),
            verticalArrangement = Arrangement.spacedBy(8.dp)
        ) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Text(
                    text = "9:41",
                    style = MaterialTheme.typography.labelMedium,
                    fontWeight = FontWeight.Bold,
                    color = scheme.inkStrong
                )
                Row(
                    horizontalArrangement = Arrangement.spacedBy(3.dp),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    repeat(3) {
                        Box(
                            modifier = Modifier
                                .size(5.dp)
                                .clip(CircleShape)
                                .background(scheme.inkStrong)
                        )
                    }
                    Box(
                        modifier = Modifier
                            .width(18.dp)
                            .height(9.dp)
                            .clip(RoundedCornerShape(3.dp))
                            .background(scheme.inkStrong)
                    )
                }
            }

            Row(
                modifier = Modifier.fillMaxWidth(),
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
                    modifier = Modifier.weight(1f),
                    style = MaterialTheme.typography.titleMedium,
                    fontWeight = FontWeight.Bold,
                    color = scheme.inkStrong,
                    textAlign = TextAlign.Center
                )
                IconButton(onClick = {}) {
                    BadgedBox(
                        badge = {
                            Badge(containerColor = scheme.primary) {
                                Text("3", color = Color.White)
                            }
                        }
                    ) {
                        Icon(
                            imageVector = Icons.Default.Notifications,
                            contentDescription = "3 notifikasi baru",
                            tint = scheme.inkStrong
                        )
                    }
                }
                IconButton(onClick = {}) {
                    Icon(
                        imageVector = Icons.Default.Settings,
                        contentDescription = "Pengaturan",
                        tint = scheme.primary
                    )
                }
            }

            listOf(0.7f, 0.45f).forEach { fraction ->
                Box(
                    modifier = Modifier
                        .fillMaxWidth(fraction)
                        .height(10.dp)
                        .clip(CircleShape)
                        .background(scheme.surfaceVariant)
                )
            }
        }
    }
}

// ─────────────────────────────────────────────────────────────────────
// Theme Elements
// ─────────────────────────────────────────────────────────────────────

@Composable
internal fun ShowcaseThemeElementsSection() {
    ShowcaseSection(title = "Theme Elements") {
        Column(
            modifier = Modifier.fillMaxWidth(),
            horizontalAlignment = Alignment.CenterHorizontally,
            verticalArrangement = Arrangement.spacedBy(14.dp)
        ) {
            Row(
                verticalAlignment = Alignment.Bottom,
                horizontalArrangement = Arrangement.spacedBy(10.dp)
            ) {
                RetroIcon(glyph = RetroGlyph.Flower, size = 44.dp)
                RetroIcon(glyph = RetroGlyph.Rainbow, size = 110.dp)
                RetroIcon(glyph = RetroGlyph.Flower, size = 32.dp)
            }
            Row(
                modifier = Modifier
                    .graphicsLayer { rotationZ = -6f }
                    .clip(RoundedCornerShape(12.dp))
                    .background(RetroYellow)
                    .border(1.5.dp, RetroCocoa, RoundedCornerShape(12.dp))
                    .padding(horizontal = 16.dp, vertical = 10.dp),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                Text(
                    text = "For a kinder world",
                    style = MaterialTheme.typography.titleMedium,
                    fontWeight = FontWeight.ExtraBold,
                    color = RetroCocoa
                )
                RetroIcon(glyph = RetroGlyph.Heart, size = 18.dp)
            }
        }
    }
}

// ─────────────────────────────────────────────────────────────────────
// Debug: komponen Anima eksisting (untuk dibandingkan dengan look baru)
// ─────────────────────────────────────────────────────────────────────

@Composable
internal fun ShowcaseLibrarySection() {
    var petName by rememberSaveable { mutableStateOf("") }
    var passwordText by rememberSaveable { mutableStateOf("anima2026") }
    var otpCode by rememberSaveable { mutableStateOf("482") }

    ShowcaseSection(title = "Komponen Anima (Eksisting)", initiallyExpanded = false) {
        ShowcaseLabel("Tombol")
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
        AnimaTertiaryButton(label = "Ghost Button", onClick = {})

        ShowcaseLabel("Input")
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
}

// ─────────────────────────────────────────────────────────────────────
// Debug: integrasi Rust
// ─────────────────────────────────────────────────────────────────────

@Composable
internal fun ShowcaseRustSection() {
    val scheme = MaterialTheme.colorScheme
    var rustResult by rememberSaveable { mutableStateOf("Rust belum dipanggil") }

    ShowcaseSection(title = "Rust Integration") {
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
            ShowcaseButton(
                label = "Call Rust",
                onClick = {
                    rustResult = runCatching {
                        AnimaRustBridge.ensureInitialized()
                        AnimaRustBridge.greet("Anima Unity")
                    }.fold(
                        onSuccess = { it },
                        onFailure = { "Rust error: ${it.message ?: it.javaClass.simpleName}" }
                    )
                },
                leading = {
                    Icon(
                        imageVector = Icons.Default.PlayArrow,
                        contentDescription = null,
                        tint = scheme.onPrimary,
                        modifier = Modifier.size(18.dp)
                    )
                }
            )
        }
    }
}
