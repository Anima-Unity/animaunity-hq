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
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Color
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
import com.example.animaunity_android_rust.core.designsystem.theme.RetroDarkBrown
import com.example.animaunity_android_rust.core.designsystem.theme.RetroOrange
import com.example.animaunity_android_rust.feature.auth.components.AuthAssets
import com.example.animaunity_android_rust.feature.auth.components.CoilHeroIllustration
import com.example.animaunity_android_rust.feature.auth.components.RetroAuthScaffold
import com.example.animaunity_android_rust.feature.auth.components.RetroFieldIcon
import com.example.animaunity_android_rust.feature.auth.components.RetroOutlinePillButton
import com.example.animaunity_android_rust.feature.auth.components.RetroPillInputField
import com.example.animaunity_android_rust.feature.auth.components.drawVerifyEnvelopeIllustration
import kotlinx.coroutines.delay

@Composable
fun VerifyEmailScreen(
    email: String,
    onCheckStatus: (targetEmail: String) -> Unit,
    onResend: (targetEmail: String) -> Unit,
    onChangeEmail: () -> Unit,
    isLoading: Boolean = false,
    errorMessage: String? = null,
    infoMessage: String? = null
) {
    val scheme = MaterialTheme.colorScheme
    val isDark = scheme.background.red < 0.25f
    val inkColor = if (isDark) scheme.onBackground else RetroDarkBrown

    var inputEmail by rememberSaveable(email) { mutableStateOf(email) }
    val currentEmail = inputEmail.trim()
    val isEmailValid = currentEmail.isNotBlank() && currentEmail.contains("@")

    var secondsLeft by rememberSaveable { mutableStateOf(45) }
    var resendRound by rememberSaveable { mutableStateOf(0) }

    LaunchedEffect(resendRound) {
        while (secondsLeft > 0) {
            delay(1_000)
            secondsLeft -= 1
        }
    }

    RetroAuthScaffold(
        showBackButton = true,
        onBack = onChangeEmail,
        showBottomCornerDecorations = true
    ) {
        Spacer(modifier = Modifier.height(18.dp))

        CoilHeroIllustration(
            imageUrl = AuthAssets.AUTH_VERIFY_MAIL_URL,
            contentDescription = "Verify Email Envelope",
            modifier = Modifier
                .fillMaxWidth()
                .height(175.dp)
        ) {
            Canvas(modifier = Modifier.fillMaxSize()) {
                drawVerifyEnvelopeIllustration(inkColor = inkColor)
            }
        }

        Spacer(modifier = Modifier.height(10.dp))

        Text(
            text = "Verify Your Email",
            fontSize = 27.sp,
            fontWeight = FontWeight.ExtraBold,
            letterSpacing = (-0.6).sp,
            color = inkColor,
            textAlign = TextAlign.Center
        )

        Spacer(modifier = Modifier.height(10.dp))

        if (email.isNotBlank()) {
            Text(
                text = "We've sent a verification link to",
                style = MaterialTheme.typography.bodyMedium,
                color = inkColor.copy(alpha = 0.78f),
                textAlign = TextAlign.Center
            )
            Text(
                text = email,
                style = MaterialTheme.typography.bodyLarge,
                fontWeight = FontWeight.Bold,
                color = inkColor,
                textAlign = TextAlign.Center,
                modifier = Modifier.padding(top = 2.dp)
            )
            Spacer(modifier = Modifier.height(14.dp))
            Text(
                text = "Please check your inbox and click the link\nto verify your account.",
                style = MaterialTheme.typography.bodyMedium,
                lineHeight = 20.sp,
                color = inkColor.copy(alpha = 0.78f),
                textAlign = TextAlign.Center
            )
        } else {
            Text(
                text = "Enter your registered email address to receive a new verification link.",
                style = MaterialTheme.typography.bodyMedium,
                color = inkColor.copy(alpha = 0.78f),
                textAlign = TextAlign.Center
            )
            Spacer(modifier = Modifier.height(12.dp))
            RetroPillInputField(
                value = inputEmail,
                onValueChange = { inputEmail = it },
                placeholder = "Email Address",
                leadingIcon = RetroFieldIcon.Mail,
                keyboardType = KeyboardType.Email,
                imeAction = ImeAction.Done
            )
        }

        Spacer(modifier = Modifier.height(22.dp))

        // Kartu timer "Didn't receive the email? Resend in 00:45" sesuai referensi
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .clip(RoundedCornerShape(18.dp))
                .background(if (isDark) scheme.surfaceVariant else Color(0xFFF3E4CA))
                .border(1.dp, inkColor.copy(alpha = 0.14f), RoundedCornerShape(18.dp))
                .clickable(
                    enabled = secondsLeft == 0 && !isLoading && isEmailValid,
                    role = Role.Button
                ) {
                    onResend(currentEmail)
                    secondsLeft = 45
                    resendRound += 1
                }
                .padding(horizontal = 18.dp, vertical = 14.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(14.dp)
        ) {
            Canvas(modifier = Modifier.size(28.dp)) {
                val stroke = Stroke(width = 1.8.dp.toPx(), cap = StrokeCap.Round)
                drawCircle(inkColor, radius = size.minDimension * 0.42f, style = stroke)
                drawLine(inkColor, center, Offset(center.x, center.y - size.minDimension * 0.22f), strokeWidth = 1.8.dp.toPx(), cap = StrokeCap.Round)
                drawLine(inkColor, center, Offset(center.x + size.minDimension * 0.18f, center.y + size.minDimension * 0.10f), strokeWidth = 1.8.dp.toPx(), cap = StrokeCap.Round)
            }

            Column {
                Text(
                    text = "Didn't receive the email?",
                    style = MaterialTheme.typography.bodyMedium,
                    color = inkColor.copy(alpha = 0.85f)
                )
                Text(
                    text = if (secondsLeft > 0) {
                        "Resend in 00:%02d".format(secondsLeft)
                    } else {
                        "Resend verification link"
                    },
                    style = MaterialTheme.typography.bodyMedium,
                    fontWeight = FontWeight.Bold,
                    color = RetroOrange
                )
            }
        }

        if (infoMessage != null) {
            Text(
                text = infoMessage,
                style = MaterialTheme.typography.bodySmall,
                fontWeight = FontWeight.SemiBold,
                color = Color(0xFF2E7D32),
                textAlign = TextAlign.Center,
                modifier = Modifier.fillMaxWidth().padding(top = 10.dp)
            )
        }

        if (errorMessage != null) {
            Text(
                text = errorMessage,
                style = MaterialTheme.typography.bodySmall,
                color = scheme.error,
                textAlign = TextAlign.Center,
                modifier = Modifier.fillMaxWidth().padding(top = 10.dp)
            )
        }

        Spacer(modifier = Modifier.height(18.dp))

        RetroOutlinePillButton(
            label = "Back to Login",
            onClick = onChangeEmail,
            enabled = !isLoading
        )

        Spacer(modifier = Modifier.height(10.dp))

        TextButton(
            onClick = { if (isEmailValid) onCheckStatus(currentEmail) },
            enabled = !isLoading && isEmailValid
        ) {
            Text(
                text = if (isLoading) "Checking status..." else "I've verified my email",
                style = MaterialTheme.typography.labelLarge,
                fontWeight = FontWeight.Bold,
                color = RetroOrange
            )
        }
    }
}
