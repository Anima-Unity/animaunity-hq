package com.example.animaunity_android_rust.feature.auth.screens

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.MaterialTheme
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
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.animaunity_android_rust.core.designsystem.components.AnimaPrimaryButton
import com.example.animaunity_android_rust.core.designsystem.components.PerformanceConfetti
import com.example.animaunity_android_rust.core.designsystem.illustrations.drawIntroPaw
import com.example.animaunity_android_rust.core.designsystem.illustrations.drawIntroSparkle
import com.example.animaunity_android_rust.core.designsystem.theme.RetroDarkBrown
import com.example.animaunity_android_rust.core.designsystem.theme.RetroLavender
import com.example.animaunity_android_rust.core.designsystem.theme.RetroMint
import com.example.animaunity_android_rust.core.designsystem.theme.RetroOrange
import com.example.animaunity_android_rust.core.designsystem.theme.RetroPink
import com.example.animaunity_android_rust.core.designsystem.theme.RetroYellow
import com.example.animaunity_android_rust.feature.auth.components.AuthAssets
import com.example.animaunity_android_rust.feature.auth.components.CoilHeroIllustration
import com.example.animaunity_android_rust.feature.auth.components.RetroAuthScaffold
import com.example.animaunity_android_rust.feature.auth.components.RetroBrandHeader
import com.example.animaunity_android_rust.feature.auth.components.RetroFieldIcon
import com.example.animaunity_android_rust.feature.auth.components.RetroGooglePillButton
import com.example.animaunity_android_rust.feature.auth.components.RetroOrContinueWithDivider
import com.example.animaunity_android_rust.feature.auth.components.RetroPillInputField
import com.example.animaunity_android_rust.feature.auth.validation.validateEmail
import com.example.animaunity_android_rust.feature.auth.validation.validateLoginPassword

@Composable
fun LoginScreen(
    onLogin: (email: String, password: String) -> Unit,
    onGoToRegister: () -> Unit,
    onForgotPassword: () -> Unit,
    onResendVerification: (email: String) -> Unit = {},
    onGoogleSignIn: () -> Unit = {},
    initialEmail: String = "",
    infoMessage: String? = null,
    isLoading: Boolean = false,
    errorMessage: String? = null
) {
    val scheme = MaterialTheme.colorScheme
    val isDark = scheme.background.red < 0.25f
    val inkColor = if (isDark) scheme.onBackground else RetroDarkBrown

    var email by rememberSaveable(initialEmail) { mutableStateOf(initialEmail) }
    var password by rememberSaveable { mutableStateOf("") }
    var submitted by rememberSaveable { mutableStateOf(false) }
    var langCode by rememberSaveable { mutableStateOf("ID") }

    val emailError = if (submitted) validateEmail(email) else null
    val passwordError = if (submitted) validateLoginPassword(password) else null

    fun submit() {
        submitted = true
        if (validateEmail(email) == null && validateLoginPassword(password) == null) {
            onLogin(email.trim(), password)
        }
    }

    Box(modifier = Modifier.fillMaxSize()) {
        RetroAuthScaffold(
            showBackButton = false,
            showBottomCornerDecorations = true,
            topRightOverlay = {
                // Pill bahasa "ID v" di pojok kanan atas sesuai referensi
                Row(
                    modifier = Modifier
                        .clip(CircleShape)
                        .background(if (isDark) scheme.surfaceVariant else Color(0xFFFFFDF8))
                        .border(1.dp, inkColor.copy(alpha = 0.25f), CircleShape)
                        .clickable(role = Role.Button) {
                            langCode = if (langCode == "ID") "EN" else "ID"
                        }
                        .padding(horizontal = 12.dp, vertical = 6.dp),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(4.dp)
                ) {
                    Text(
                        text = langCode,
                        fontSize = 12.sp,
                        fontWeight = FontWeight.Bold,
                        color = inkColor
                    )
                    Canvas(modifier = Modifier.size(10.dp)) {
                        val chevron = Path().apply {
                            moveTo(size.width * 0.2f, size.height * 0.35f)
                            lineTo(size.width * 0.5f, size.height * 0.68f)
                            lineTo(size.width * 0.8f, size.height * 0.35f)
                        }
                        drawPath(chevron, inkColor, style = Stroke(1.6.dp.toPx(), cap = StrokeCap.Round))
                    }
                }
            }
        ) {
            Spacer(modifier = Modifier.height(6.dp))

            // Header kiri: Logo + Welcome Back! | Kanan: ilustrasi paw & pelangi
            Row(
                modifier = Modifier.fillMaxWidth(),
                verticalAlignment = Alignment.CenterVertically
            ) {
                Column(modifier = Modifier.weight(1f)) {
                    RetroBrandHeader(
                        inkColor = inkColor,
                        logoSize = 48.dp,
                        titleSize = 20
                    )
                    Spacer(modifier = Modifier.height(18.dp))
                    Text(
                        text = "Welcome Back!",
                        fontSize = 27.sp,
                        lineHeight = 31.sp,
                        fontWeight = FontWeight.ExtraBold,
                        letterSpacing = (-0.6).sp,
                        color = inkColor
                    )
                    Spacer(modifier = Modifier.height(4.dp))
                    Text(
                        text = "Sign in to continue",
                        style = MaterialTheme.typography.bodyMedium,
                        color = inkColor.copy(alpha = 0.78f)
                    )
                }

                CoilHeroIllustration(
                    imageUrl = AuthAssets.AUTH_LOGIN_PAW_URL,
                    contentDescription = "Paw Rainbow",
                    modifier = Modifier.size(width = 112.dp, height = 116.dp)
                ) {
                    Canvas(modifier = Modifier.fillMaxSize()) {
                        val w = size.width
                        val h = size.height
                        val arcCenter = Offset(w * 0.95f, h * 0.85f)
                        listOf(RetroOrange, RetroYellow, RetroMint, RetroLavender).forEachIndexed { idx, c ->
                            val r = w * (0.76f - idx * 0.11f)
                            drawArc(
                                color = c,
                                startAngle = 180f,
                                sweepAngle = 115f,
                                useCenter = false,
                                topLeft = Offset(arcCenter.x - r, arcCenter.y - r),
                                size = Size(r * 2f, r * 2f),
                                style = Stroke(width = 7.dp.toPx(), cap = StrokeCap.Round)
                            )
                        }
                        drawIntroSparkle(w * 0.25f, h * 0.78f, 14.dp.toPx(), RetroYellow)
                        drawCircle(Color(0xFFFFD8A8), radius = 24.dp.toPx(), center = Offset(w * 0.56f, h * 0.44f))
                        drawCircle(inkColor, radius = 24.dp.toPx(), center = Offset(w * 0.56f, h * 0.44f), style = Stroke(1.6.dp.toPx()))
                        drawIntroPaw(w * 0.56f, h * 0.44f, 24.dp.toPx(), RetroPink)
                    }
                }
            }

            Spacer(modifier = Modifier.height(14.dp))

            if (infoMessage != null) {
                Box(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(bottom = 10.dp)
                        .clip(RoundedCornerShape(14.dp))
                        .background(RetroYellow.copy(alpha = 0.28f))
                        .border(1.dp, RetroYellow, RoundedCornerShape(14.dp))
                        .padding(horizontal = 14.dp, vertical = 10.dp)
                ) {
                    Text(
                        text = infoMessage,
                        style = MaterialTheme.typography.bodySmall,
                        fontWeight = FontWeight.SemiBold,
                        color = inkColor,
                        textAlign = TextAlign.Center,
                        modifier = Modifier.fillMaxWidth()
                    )
                }
            }

            Column(
                modifier = Modifier.fillMaxWidth(),
                verticalArrangement = Arrangement.spacedBy(12.dp)
            ) {
                RetroPillInputField(
                    value = email,
                    onValueChange = { email = it },
                    placeholder = "Email Address",
                    leadingIcon = RetroFieldIcon.Mail,
                    error = emailError,
                    keyboardType = KeyboardType.Email,
                    imeAction = ImeAction.Next
                )

                RetroPillInputField(
                    value = password,
                    onValueChange = { password = it },
                    placeholder = "Password",
                    leadingIcon = RetroFieldIcon.Lock,
                    error = passwordError,
                    isPassword = true,
                    imeAction = ImeAction.Done,
                    onImeAction = { submit() }
                )
            }

            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(top = 2.dp),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                TextButton(onClick = { onResendVerification(email.trim()) }) {
                    Text(
                        text = "Verify email?",
                        style = MaterialTheme.typography.labelMedium,
                        color = inkColor.copy(alpha = 0.72f)
                    )
                }
                TextButton(onClick = onForgotPassword) {
                    Text(
                        text = "Forgot Password?",
                        style = MaterialTheme.typography.labelMedium,
                        fontWeight = FontWeight.Bold,
                        color = RetroOrange
                    )
                }
            }

            if (errorMessage != null) {
                Text(
                    text = errorMessage,
                    style = MaterialTheme.typography.bodySmall,
                    color = scheme.error,
                    textAlign = TextAlign.Center,
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(bottom = 8.dp)
                )
            }

            AnimaPrimaryButton(
                label = "Login",
                onClick = { submit() },
                loading = isLoading,
                showArrow = false
            )

            Spacer(modifier = Modifier.height(10.dp))

            RetroOrContinueWithDivider()

            Spacer(modifier = Modifier.height(10.dp))

            RetroGooglePillButton(
                label = "Continue with Google",
                onClick = onGoogleSignIn,
                enabled = !isLoading
            )

            Spacer(modifier = Modifier.height(10.dp))

            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.Center,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Text(
                    text = "Don't have an account?",
                    style = MaterialTheme.typography.bodySmall,
                    color = inkColor.copy(alpha = 0.78f)
                )
                TextButton(onClick = onGoToRegister) {
                    Text(
                        text = "Register",
                        style = MaterialTheme.typography.labelLarge,
                        fontWeight = FontWeight.Bold,
                        color = RetroOrange
                    )
                }
            }
        }

        if (infoMessage != null) {
            PerformanceConfetti(
                modifier = Modifier.fillMaxSize(),
                particleCount = 70,
                durationMs = 2600L
            )
        }
    }
}
