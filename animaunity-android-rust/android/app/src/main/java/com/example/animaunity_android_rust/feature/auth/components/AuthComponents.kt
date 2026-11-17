package com.example.animaunity_android_rust.feature.auth.components

import androidx.compose.animation.AnimatedContent
import androidx.compose.animation.core.Spring
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.spring
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.interaction.collectIsPressedAsState
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxScope
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ColumnScope
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.imePadding
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.BasicTextField
import androidx.compose.foundation.text.KeyboardActions
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.alpha
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.scale
import androidx.compose.ui.focus.FocusDirection
import androidx.compose.ui.focus.onFocusChanged
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.SolidColor
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.StrokeJoin
import androidx.compose.ui.graphics.drawscope.DrawScope
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalFocusManager
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.text.input.KeyboardCapitalization
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.text.input.PasswordVisualTransformation
import androidx.compose.ui.text.input.VisualTransformation
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import coil.compose.SubcomposeAsyncImage
import com.example.animaunity_android_rust.R
import com.example.animaunity_android_rust.core.designsystem.illustrations.GroovyBackdropStyle
import com.example.animaunity_android_rust.core.designsystem.illustrations.RetroGroovyCompactBackground
import com.example.animaunity_android_rust.core.designsystem.illustrations.drawIntroHeart
import com.example.animaunity_android_rust.core.designsystem.illustrations.drawIntroPaw
import com.example.animaunity_android_rust.core.designsystem.illustrations.drawIntroSparkle
import com.example.animaunity_android_rust.core.designsystem.theme.CreamBottom
import com.example.animaunity_android_rust.core.designsystem.theme.CreamTop
import com.example.animaunity_android_rust.core.designsystem.theme.RetroCocoa
import com.example.animaunity_android_rust.core.designsystem.theme.RetroDarkBrown
import com.example.animaunity_android_rust.core.designsystem.theme.RetroLavender
import com.example.animaunity_android_rust.core.designsystem.theme.RetroMint
import com.example.animaunity_android_rust.core.designsystem.theme.RetroOrange
import com.example.animaunity_android_rust.core.designsystem.theme.RetroPink
import com.example.animaunity_android_rust.core.designsystem.theme.RetroYellow
import com.example.animaunity_android_rust.feature.onboarding.drawRetroDaisy

/**
 * Placeholder URL ilustrasi Auth (dimuat lewat Coil).
 * Ganti URL di sini sewaktu-waktu tanpa mengubah struktur UI.
 */
object AuthAssets {
    private const val PLACEHOLDER_BASE = "https://i.supaimg.com/bffacf42-0e07-4b00-af45-123648e402b8"

    const val AUTH_LANDING_HERO_URL = "$PLACEHOLDER_BASE/3f585d18-0cd6-43ee-a0ab-e0c9ed5d6f68.png"
    const val AUTH_VERIFY_MAIL_URL = "$PLACEHOLDER_BASE/493eeaed-8eef-4153-99ae-361c99576f9d.png"
    const val AUTH_MFA_SHIELD_URL = "$PLACEHOLDER_BASE/a7f0464f-131a-40d5-ad71-ba676c612222.png"
    const val AUTH_SUCCESS_CAT_URL = "$PLACEHOLDER_BASE/ef45b4af-0828-4d8d-a29e-016ab372405b.png"
    const val AUTH_LOGIN_PAW_URL = "$PLACEHOLDER_BASE/aad00eb9-5021-4964-ad2c-436f0109a196.png"
}

internal enum class RetroFieldIcon { User, Mail, Lock }

@Composable
internal fun RetroAuthScaffold(
    showBackButton: Boolean = false,
    onBack: () -> Unit = {},
    showBottomCornerDecorations: Boolean = true,
    topRightOverlay: (@Composable BoxScope.() -> Unit)? = null,
    scrollable: Boolean = true,
    content: @Composable ColumnScope.() -> Unit
) {
    val scheme = MaterialTheme.colorScheme
    val isDark = scheme.background.red < 0.25f
    val bgTop = if (isDark) scheme.background else CreamTop
    val bgBottom = if (isDark) scheme.surface else CreamBottom
    val inkColor = if (isDark) scheme.onBackground else RetroDarkBrown

    RetroGroovyCompactBackground(
        style = GroovyBackdropStyle.CompactFull
    ) {
        if (showBottomCornerDecorations) {
            Canvas(modifier = Modifier.fillMaxSize()) {
                drawRetroBottomCornerDecorations(inkColor = inkColor)
            }
        }

        val columnModifier = Modifier
            .fillMaxSize()
            .statusBarsPadding()
            .navigationBarsPadding()
            .imePadding()
            .let { mod -> if (scrollable) mod.verticalScroll(rememberScrollState()) else mod }
            .padding(horizontal = 24.dp, vertical = 14.dp)

        Column(
            modifier = columnModifier,
            horizontalAlignment = Alignment.CenterHorizontally,
            content = content
        )

        if (showBackButton) {
            Box(
                modifier = Modifier
                    .statusBarsPadding()
                    .padding(start = 14.dp, top = 10.dp)
                    .size(40.dp)
                    .clip(CircleShape)
                    .clickable(role = Role.Button, onClick = onBack),
                contentAlignment = Alignment.Center
            ) {
                Canvas(modifier = Modifier.size(18.dp)) {
                    val path = Path().apply {
                        moveTo(size.width * 0.68f, size.height * 0.16f)
                        lineTo(size.width * 0.28f, size.height * 0.50f)
                        lineTo(size.width * 0.68f, size.height * 0.84f)
                    }
                    drawPath(
                        path = path,
                        color = inkColor,
                        style = Stroke(width = 2.2.dp.toPx(), cap = StrokeCap.Round, join = StrokeJoin.Round)
                    )
                }
            }
        }

        if (topRightOverlay != null) {
            Box(
                modifier = Modifier
                    .align(Alignment.TopEnd)
                    .statusBarsPadding()
                    .padding(end = 20.dp, top = 14.dp),
                content = topRightOverlay
            )
        }
    }
}

@Composable
internal fun RetroBrandHeader(
    inkColor: Color = RetroDarkBrown,
    logoSize: Dp = 54.dp,
    titleSize: Int = 22
) {
    Row(
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.spacedBy(10.dp)
    ) {
        Icon(
            painter = painterResource(R.drawable.ic_logo_mark),
            contentDescription = "Anima Unity",
            tint = inkColor,
            modifier = Modifier.size(width = logoSize * 0.98f, height = logoSize)
        )
        Column {
            Text(
                text = "Anima",
                fontSize = titleSize.sp,
                lineHeight = (titleSize + 1).sp,
                fontWeight = FontWeight.ExtraBold,
                letterSpacing = (-0.5).sp,
                color = inkColor
            )
            Text(
                text = "Unity",
                fontSize = titleSize.sp,
                lineHeight = (titleSize + 1).sp,
                fontWeight = FontWeight.ExtraBold,
                letterSpacing = (-0.5).sp,
                color = inkColor
            )
        }
    }
}

@Composable
internal fun RetroPillInputField(
    value: String,
    onValueChange: (String) -> Unit,
    placeholder: String,
    leadingIcon: RetroFieldIcon,
    modifier: Modifier = Modifier,
    error: String? = null,
    keyboardType: KeyboardType = KeyboardType.Text,
    capitalization: KeyboardCapitalization = KeyboardCapitalization.None,
    imeAction: ImeAction = ImeAction.Next,
    onImeAction: () -> Unit = {},
    isPassword: Boolean = false,
    enabled: Boolean = true
) {
    val scheme = MaterialTheme.colorScheme
    val isDark = scheme.background.red < 0.25f
    val inkColor = if (isDark) scheme.onSurface else RetroDarkBrown
    val fillColor = if (isDark) scheme.surfaceVariant else Color(0xFFF7ECD9)
    val focusManager = LocalFocusManager.current
    var revealed by rememberSaveable { mutableStateOf(false) }
    var focused by rememberSaveable { mutableStateOf(false) }
    val masked = isPassword && !revealed

    val borderColor = when {
        error != null -> scheme.error
        focused -> RetroOrange
        else -> inkColor.copy(alpha = 0.22f)
    }

    Column(
        modifier = modifier.fillMaxWidth(),
        verticalArrangement = Arrangement.spacedBy(4.dp)
    ) {
        BasicTextField(
            value = value,
            onValueChange = onValueChange,
            enabled = enabled,
            singleLine = true,
            textStyle = MaterialTheme.typography.bodyLarge.copy(
                color = inkColor,
                fontWeight = FontWeight.Medium
            ),
            cursorBrush = SolidColor(RetroOrange),
            visualTransformation = if (masked) PasswordVisualTransformation() else VisualTransformation.None,
            keyboardOptions = KeyboardOptions(
                capitalization = capitalization,
                keyboardType = if (isPassword) KeyboardType.Password else keyboardType,
                imeAction = imeAction
            ),
            keyboardActions = KeyboardActions(
                onNext = { focusManager.moveFocus(FocusDirection.Down) },
                onDone = {
                    focusManager.clearFocus()
                    onImeAction()
                }
            ),
            modifier = Modifier
                .fillMaxWidth()
                .onFocusChanged { focused = it.isFocused },
            decorationBox = { innerTextField ->
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .height(50.dp)
                        .clip(CircleShape)
                        .background(fillColor)
                        .border(
                            width = if (focused || error != null) 1.6.dp else 1.dp,
                            color = borderColor,
                            shape = CircleShape
                        )
                        .padding(horizontal = 16.dp),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(12.dp)
                ) {
                    Canvas(modifier = Modifier.size(18.dp)) {
                        drawFieldLeadingGlyph(
                            icon = leadingIcon,
                            tint = if (focused) RetroOrange else inkColor.copy(alpha = 0.72f)
                        )
                    }

                    Box(
                        modifier = Modifier.weight(1f),
                        contentAlignment = Alignment.CenterStart
                    ) {
                        if (value.isEmpty()) {
                            Text(
                                text = placeholder,
                                style = MaterialTheme.typography.bodyMedium,
                                color = inkColor.copy(alpha = 0.48f)
                            )
                        }
                        innerTextField()
                    }

                    if (isPassword) {
                        IconButton(
                            onClick = { revealed = !revealed },
                            modifier = Modifier
                                .size(28.dp)
                                .semantics {
                                    contentDescription =
                                        if (revealed) "Sembunyikan kata sandi" else "Tampilkan kata sandi"
                                }
                        ) {
                            Canvas(modifier = Modifier.size(18.dp)) {
                                val w = size.width
                                val h = size.height
                                val sw = 1.6.dp.toPx()
                                val tint = inkColor.copy(alpha = 0.65f)
                                val eye = Path().apply {
                                    moveTo(w * 0.06f, h * 0.5f)
                                    quadraticTo(w * 0.5f, h * -0.05f, w * 0.94f, h * 0.5f)
                                    quadraticTo(w * 0.5f, h * 1.05f, w * 0.06f, h * 0.5f)
                                    close()
                                }
                                drawPath(eye, tint, style = Stroke(width = sw, cap = StrokeCap.Round))
                                drawCircle(tint, radius = w * 0.13f, center = center)
                                if (!revealed) {
                                    drawLine(
                                        tint,
                                        Offset(w * 0.16f, h * 0.86f),
                                        Offset(w * 0.84f, h * 0.14f),
                                        strokeWidth = sw,
                                        cap = StrokeCap.Round
                                    )
                                }
                            }
                        }
                    }
                }
            }
        )

        if (error != null) {
            AnimatedContent(targetState = error, label = "retro_field_error") { msg ->
                Text(
                    text = msg,
                    style = MaterialTheme.typography.bodySmall,
                    color = scheme.error,
                    modifier = Modifier.padding(start = 16.dp)
                )
            }
        }
    }
}

@Composable
internal fun RetroOutlinePillButton(
    label: String,
    onClick: () -> Unit,
    modifier: Modifier = Modifier,
    enabled: Boolean = true
) {
    val scheme = MaterialTheme.colorScheme
    val isDark = scheme.background.red < 0.25f
    val inkColor = if (isDark) scheme.onSurface else RetroDarkBrown
    val bgColor = if (isDark) scheme.surfaceVariant.copy(alpha = 0.5f) else Color(0xFFFFFBF2)

    val interactionSource = remember { MutableInteractionSource() }
    val isPressed by interactionSource.collectIsPressedAsState()
    val scale by animateFloatAsState(
        targetValue = if (enabled && isPressed) 0.98f else 1f,
        animationSpec = spring(stiffness = Spring.StiffnessMedium),
        label = "retro_outline_scale"
    )

    Box(
        modifier = modifier
            .fillMaxWidth()
            .height(50.dp)
            .scale(scale)
            .alpha(if (enabled) 1f else 0.5f)
            .clip(CircleShape)
            .background(bgColor)
            .border(width = 1.2.dp, color = inkColor.copy(alpha = 0.45f), shape = CircleShape)
            .clickable(
                interactionSource = interactionSource,
                indication = null,
                enabled = enabled,
                role = Role.Button,
                onClick = onClick
            )
            .padding(horizontal = 20.dp),
        contentAlignment = Alignment.Center
    ) {
        Text(
            text = label,
            style = MaterialTheme.typography.titleSmall,
            fontWeight = FontWeight.Bold,
            color = inkColor
        )
    }
}

@Composable
internal fun RetroGooglePillButton(
    label: String = "Continue with Google",
    onClick: () -> Unit,
    modifier: Modifier = Modifier,
    enabled: Boolean = true
) {
    val scheme = MaterialTheme.colorScheme
    val isDark = scheme.background.red < 0.25f
    val inkColor = if (isDark) scheme.onSurface else RetroDarkBrown
    val bgColor = if (isDark) scheme.surfaceVariant else Color(0xFFFFFDF8)

    Box(
        modifier = modifier
            .fillMaxWidth()
            .height(50.dp)
            .alpha(if (enabled) 1f else 0.5f)
            .clip(CircleShape)
            .background(bgColor)
            .border(width = 1.dp, color = inkColor.copy(alpha = 0.22f), shape = CircleShape)
            .clickable(enabled = enabled, role = Role.Button, onClick = onClick)
            .padding(horizontal = 20.dp),
        contentAlignment = Alignment.Center
    ) {
        Row(
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(10.dp)
        ) {
            Icon(
                painter = painterResource(R.drawable.ic_google),
                contentDescription = null,
                tint = Color.Unspecified,
                modifier = Modifier.size(20.dp)
            )
            Text(
                text = label,
                style = MaterialTheme.typography.titleSmall,
                fontWeight = FontWeight.SemiBold,
                color = inkColor
            )
        }
    }
}

@Composable
internal fun RetroOrContinueWithDivider(
    text: String = "or continue with"
) {
    val scheme = MaterialTheme.colorScheme
    val isDark = scheme.background.red < 0.25f
    val inkColor = if (isDark) scheme.onSurfaceVariant else RetroDarkBrown.copy(alpha = 0.65f)

    Row(
        modifier = Modifier
            .fillMaxWidth()
            .padding(vertical = 2.dp),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        Box(
            modifier = Modifier
                .weight(1f)
                .height(1.dp)
                .background(inkColor.copy(alpha = 0.22f))
        )
        Text(
            text = text,
            style = MaterialTheme.typography.bodySmall,
            color = inkColor
        )
        Box(
            modifier = Modifier
                .weight(1f)
                .height(1.dp)
                .background(inkColor.copy(alpha = 0.22f))
        )
    }
}

@Composable
internal fun CoilHeroIllustration(
    imageUrl: String,
    contentDescription: String,
    modifier: Modifier = Modifier,
    decorativeBackdrop: (@Composable () -> Unit)? = null,
    fallback: @Composable () -> Unit
) {
    Box(modifier = modifier, contentAlignment = Alignment.Center) {
        decorativeBackdrop?.invoke()
        SubcomposeAsyncImage(
            model = imageUrl,
            contentDescription = contentDescription,
            modifier = Modifier.fillMaxSize(),
            contentScale = ContentScale.Fit,
            loading = { fallback() },
            error = { fallback() }
        )
    }
}

private fun DrawScope.drawFieldLeadingGlyph(icon: RetroFieldIcon, tint: Color) {
    val w = size.width
    val h = size.height
    val stroke = Stroke(width = 1.6.dp.toPx(), cap = StrokeCap.Round, join = StrokeJoin.Round)
    when (icon) {
        RetroFieldIcon.User -> {
            drawCircle(tint, radius = w * 0.20f, center = Offset(w * 0.50f, h * 0.34f), style = stroke)
            val shoulders = Path().apply {
                moveTo(w * 0.20f, h * 0.84f)
                cubicTo(w * 0.22f, h * 0.60f, w * 0.78f, h * 0.60f, w * 0.80f, h * 0.84f)
            }
            drawPath(shoulders, tint, style = stroke)
        }
        RetroFieldIcon.Mail -> {
            drawRoundRect(
                color = tint,
                topLeft = Offset(w * 0.10f, h * 0.22f),
                size = Size(w * 0.80f, h * 0.56f),
                cornerRadius = CornerRadius(3.dp.toPx()),
                style = stroke
            )
            val flap = Path().apply {
                moveTo(w * 0.14f, h * 0.28f)
                lineTo(w * 0.50f, h * 0.54f)
                lineTo(w * 0.86f, h * 0.28f)
            }
            drawPath(flap, tint, style = stroke)
        }
        RetroFieldIcon.Lock -> {
            drawRoundRect(
                color = tint,
                topLeft = Offset(w * 0.20f, h * 0.44f),
                size = Size(w * 0.60f, h * 0.44f),
                cornerRadius = CornerRadius(3.dp.toPx()),
                style = stroke
            )
            val shackle = Path().apply {
                moveTo(w * 0.32f, h * 0.44f)
                lineTo(w * 0.32f, h * 0.30f)
                cubicTo(w * 0.32f, h * 0.14f, w * 0.68f, h * 0.14f, w * 0.68f, h * 0.30f)
                lineTo(w * 0.68f, h * 0.44f)
            }
            drawPath(shackle, tint, style = stroke)
        }
    }
}

internal fun DrawScope.drawRetroBottomCornerDecorations(inkColor: Color = RetroCocoa) {
    val w = size.width
    val h = size.height

    // Pelangi kecil di sudut kanan bawah (sesuai seluruh kartu Auth di referensi)
    val arcCenter = Offset(w * 0.94f, h * 0.99f)
    listOf(RetroOrange, RetroYellow, RetroMint, RetroLavender).forEachIndexed { idx, color ->
        val r = (74 - idx * 10).dp.toPx()
        drawArc(
            color = color,
            startAngle = 180f,
            sweepAngle = 110f,
            useCenter = false,
            topLeft = Offset(arcCenter.x - r, arcCenter.y - r),
            size = Size(r * 2f, r * 2f),
            style = Stroke(width = 8.dp.toPx(), cap = StrokeCap.Butt)
        )
    }
    drawCircle(Color(0xFFFFFDF7), radius = 26.dp.toPx(), center = Offset(w * 0.94f, h * 0.99f))

    // Bunga daisy di sudut kiri bawah
    drawRetroDaisy(Offset(w * 0.08f, h * 0.94f), 11.dp.toPx(), RetroOrange, RetroYellow, inkColor)
    drawRetroDaisy(Offset(w * 0.16f, h * 0.97f), 9.dp.toPx(), RetroMint, RetroYellow, inkColor)
    drawIntroSparkle(w * 0.22f, h * 0.93f, 11.dp.toPx(), RetroYellow)
}

internal fun DrawScope.drawVerifyEnvelopeIllustration(inkColor: Color) {
    val w = size.width
    val h = size.height
    val stroke = Stroke(width = 1.8.dp.toPx(), cap = StrokeCap.Round, join = StrokeJoin.Round)

    drawIntroSparkle(w * 0.22f, h * 0.26f, 16.dp.toPx(), RetroYellow)
    drawIntroSparkle(w * 0.80f, h * 0.30f, 18.dp.toPx(), RetroYellow)
    drawRetroDaisy(Offset(w * 0.22f, h * 0.72f), 13.dp.toPx(), RetroOrange, RetroYellow, inkColor)
    drawRetroDaisy(Offset(w * 0.78f, h * 0.72f), 13.dp.toPx(), RetroMint, RetroYellow, inkColor)

    // Kartu paw ungu keluar dari amplop
    val cardLeft = w * 0.33f
    val cardTop = h * 0.22f
    val cardW = w * 0.34f
    val cardH = h * 0.34f
    drawRoundRect(
        color = RetroLavender,
        topLeft = Offset(cardLeft, cardTop),
        size = Size(cardW, cardH),
        cornerRadius = CornerRadius(12.dp.toPx())
    )
    drawRoundRect(
        color = inkColor,
        topLeft = Offset(cardLeft, cardTop),
        size = Size(cardW, cardH),
        cornerRadius = CornerRadius(12.dp.toPx()),
        style = stroke
    )
    drawIntroPaw(w * 0.50f, cardTop + cardH * 0.42f, 22.dp.toPx(), RetroYellow)

    // Amplop kuning hangat
    val envLeft = w * 0.28f
    val envTop = h * 0.42f
    val envW = w * 0.44f
    val envH = h * 0.34f
    drawRoundRect(
        color = RetroYellow,
        topLeft = Offset(envLeft, envTop),
        size = Size(envW, envH),
        cornerRadius = CornerRadius(12.dp.toPx())
    )
    drawRoundRect(
        color = inkColor,
        topLeft = Offset(envLeft, envTop),
        size = Size(envW, envH),
        cornerRadius = CornerRadius(12.dp.toPx()),
        style = stroke
    )
    val flap = Path().apply {
        moveTo(envLeft, envTop + 4.dp.toPx())
        lineTo(w * 0.50f, envTop + envH * 0.56f)
        lineTo(envLeft + envW, envTop + 4.dp.toPx())
    }
    drawPath(flap, inkColor, style = stroke)
}

internal fun DrawScope.drawMfaPhoneShieldIllustration(inkColor: Color) {
    val w = size.width
    val h = size.height
    val stroke = Stroke(width = 1.8.dp.toPx(), cap = StrokeCap.Round, join = StrokeJoin.Round)

    drawIntroSparkle(w * 0.24f, h * 0.24f, 18.dp.toPx(), RetroYellow)
    drawIntroSparkle(w * 0.78f, h * 0.28f, 16.dp.toPx(), RetroYellow)
    drawRetroDaisy(Offset(w * 0.24f, h * 0.68f), 13.dp.toPx(), RetroOrange, RetroYellow, inkColor)
    drawRetroDaisy(Offset(w * 0.76f, h * 0.70f), 13.dp.toPx(), RetroPink, RetroYellow, inkColor)

    // Badan ponsel lavender retro
    val phoneLeft = w * 0.36f
    val phoneTop = h * 0.16f
    val phoneW = w * 0.28f
    val phoneH = h * 0.68f
    drawRoundRect(
        color = RetroLavender.copy(alpha = 0.75f),
        topLeft = Offset(phoneLeft, phoneTop),
        size = Size(phoneW, phoneH),
        cornerRadius = CornerRadius(16.dp.toPx())
    )
    drawRoundRect(
        color = inkColor,
        topLeft = Offset(phoneLeft, phoneTop),
        size = Size(phoneW, phoneH),
        cornerRadius = CornerRadius(16.dp.toPx()),
        style = stroke
    )

    // Perisai hijau mint di tengah layar ponsel
    val shield = Path().apply {
        moveTo(w * 0.50f, h * 0.28f)
        lineTo(w * 0.60f, h * 0.33f)
        lineTo(w * 0.60f, h * 0.48f)
        cubicTo(w * 0.60f, h * 0.58f, w * 0.54f, h * 0.64f, w * 0.50f, h * 0.67f)
        cubicTo(w * 0.46f, h * 0.64f, w * 0.40f, h * 0.58f, w * 0.40f, h * 0.48f)
        lineTo(w * 0.40f, h * 0.33f)
        close()
    }
    drawPath(shield, RetroMint)
    drawPath(shield, inkColor, style = stroke)

    val check = Path().apply {
        moveTo(w * 0.455f, h * 0.47f)
        lineTo(w * 0.49f, h * 0.51f)
        lineTo(w * 0.55f, h * 0.42f)
    }
    drawPath(check, inkColor, style = stroke)
}

internal fun DrawScope.drawAuthSuccessIllustration(inkColor: Color) {
    val w = size.width
    val h = size.height
    val stroke = Stroke(width = 2.dp.toPx(), cap = StrokeCap.Round, join = StrokeJoin.Round)

    drawIntroSparkle(w * 0.22f, h * 0.24f, 18.dp.toPx(), RetroYellow)
    drawIntroSparkle(w * 0.78f, h * 0.24f, 20.dp.toPx(), RetroYellow)
    drawIntroSparkle(w * 0.76f, h * 0.68f, 15.dp.toPx(), RetroYellow)
    drawRetroDaisy(Offset(w * 0.25f, h * 0.54f), 14.dp.toPx(), RetroOrange, RetroYellow, inkColor)
    drawRetroDaisy(Offset(w * 0.75f, h * 0.52f), 14.dp.toPx(), RetroPink, RetroYellow, inkColor)

    // Lingkaran latar hangat
    drawCircle(
        color = RetroYellow.copy(alpha = 0.26f),
        radius = w * 0.26f,
        center = Offset(w * 0.50f, h * 0.46f)
    )

    // Lencana centang hijau di bagian bawah
    val badgeCenter = Offset(w * 0.50f, h * 0.68f)
    drawCircle(color = Color(0xFF4CAF6E), radius = 24.dp.toPx(), center = badgeCenter)
    drawCircle(color = inkColor, radius = 24.dp.toPx(), center = badgeCenter, style = stroke)
    val check = Path().apply {
        moveTo(badgeCenter.x - 10.dp.toPx(), badgeCenter.y)
        lineTo(badgeCenter.x - 3.dp.toPx(), badgeCenter.y + 8.dp.toPx())
        lineTo(badgeCenter.x + 11.dp.toPx(), badgeCenter.y - 7.dp.toPx())
    }
    drawPath(check, Color.White, style = Stroke(width = 3.dp.toPx(), cap = StrokeCap.Round, join = StrokeJoin.Round))
}
