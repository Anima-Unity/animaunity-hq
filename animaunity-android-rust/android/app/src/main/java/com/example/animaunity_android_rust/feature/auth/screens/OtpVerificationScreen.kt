package com.example.animaunity_android_rust.feature.auth.screens

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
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
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.animaunity_android_rust.core.designsystem.components.AnimaOtpField
import com.example.animaunity_android_rust.core.designsystem.components.AnimaPrimaryButton
import com.example.animaunity_android_rust.core.designsystem.components.OTP_LENGTH
import com.example.animaunity_android_rust.core.designsystem.theme.RetroDarkBrown
import com.example.animaunity_android_rust.feature.auth.components.AuthAssets
import com.example.animaunity_android_rust.feature.auth.components.CoilHeroIllustration
import com.example.animaunity_android_rust.feature.auth.components.RetroAuthScaffold
import com.example.animaunity_android_rust.feature.auth.components.drawMfaPhoneShieldIllustration
import com.example.animaunity_android_rust.feature.auth.components.drawVerifyEnvelopeIllustration
import kotlinx.coroutines.delay

private const val RESEND_COOLDOWN_SECONDS = 45

internal enum class OtpIcon { Mail, Shield }

@Composable
internal fun OtpVerificationScreen(
    title: String,
    subtitle: String,
    icon: OtpIcon,
    submitLabel: String,
    onVerify: (String) -> Unit,
    secondaryLabel: String,
    onSecondary: () -> Unit,
    isLoading: Boolean,
    errorMessage: String?,
    onCodeEdited: () -> Unit,
    onResend: (() -> Unit)?,
    footerContent: (@Composable () -> Unit)? = null
) {
    val scheme = MaterialTheme.colorScheme
    val isDark = scheme.background.red < 0.25f
    val inkColor = if (isDark) scheme.onBackground else RetroDarkBrown
    var code by rememberSaveable { mutableStateOf("") }

    LaunchedEffect(errorMessage) {
        if (errorMessage != null) code = ""
    }

    RetroAuthScaffold(
        showBackButton = true,
        onBack = onSecondary,
        showBottomCornerDecorations = true
    ) {
        Spacer(modifier = Modifier.height(14.dp))

        CoilHeroIllustration(
            imageUrl = if (icon == OtpIcon.Shield) AuthAssets.AUTH_MFA_SHIELD_URL else AuthAssets.AUTH_VERIFY_MAIL_URL,
            contentDescription = title,
            modifier = Modifier
                .fillMaxWidth()
                .height(175.dp)
        ) {
            Canvas(modifier = Modifier.fillMaxSize()) {
                if (icon == OtpIcon.Shield) {
                    drawMfaPhoneShieldIllustration(inkColor = inkColor)
                } else {
                    drawVerifyEnvelopeIllustration(inkColor = inkColor)
                }
            }
        }

        Spacer(modifier = Modifier.height(8.dp))

        Text(
            text = title,
            fontSize = 26.sp,
            lineHeight = 30.sp,
            fontWeight = FontWeight.ExtraBold,
            letterSpacing = (-0.6).sp,
            color = inkColor,
            textAlign = TextAlign.Center
        )

        Spacer(modifier = Modifier.height(8.dp))

        Text(
            text = subtitle,
            style = MaterialTheme.typography.bodyMedium,
            lineHeight = 20.sp,
            color = inkColor.copy(alpha = 0.78f),
            textAlign = TextAlign.Center
        )

        Spacer(modifier = Modifier.height(20.dp))

        Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
            AnimaOtpField(
                value = code,
                onValueChange = {
                    if (!isLoading) {
                        code = it
                        onCodeEdited()
                    }
                },
                isError = errorMessage != null,
                onComplete = { if (!isLoading) onVerify(it) }
            )

            if (errorMessage != null) {
                Text(
                    text = errorMessage,
                    style = MaterialTheme.typography.bodySmall,
                    color = scheme.error,
                    textAlign = TextAlign.Center,
                    modifier = Modifier.fillMaxWidth()
                )
            }
        }

        Spacer(modifier = Modifier.height(20.dp))

        AnimaPrimaryButton(
            label = submitLabel,
            onClick = { onVerify(code) },
            enabled = code.length == OTP_LENGTH,
            loading = isLoading,
            showArrow = false
        )

        Spacer(modifier = Modifier.height(6.dp))

        if (onResend != null) {
            ResendButton(onResend = onResend, inkColor = inkColor)
        }

        footerContent?.invoke()

        TextButton(
            onClick = onSecondary,
            modifier = Modifier.align(Alignment.CenterHorizontally)
        ) {
            Text(
                text = secondaryLabel,
                style = MaterialTheme.typography.labelLarge,
                color = inkColor.copy(alpha = 0.78f)
            )
        }
    }
}

@Composable
private fun ResendButton(onResend: () -> Unit, inkColor: Color) {
    var secondsLeft by rememberSaveable { mutableStateOf(RESEND_COOLDOWN_SECONDS) }
    var round by rememberSaveable { mutableStateOf(0) }

    LaunchedEffect(round) {
        while (secondsLeft > 0) {
            delay(1_000)
            secondsLeft -= 1
        }
    }

    Box(modifier = Modifier.fillMaxWidth(), contentAlignment = Alignment.Center) {
        TextButton(
            onClick = {
                onResend()
                secondsLeft = RESEND_COOLDOWN_SECONDS
                round += 1
            },
            enabled = secondsLeft == 0
        ) {
            Text(
                text = if (secondsLeft == 0) {
                    "Resend Code"
                } else {
                    "Resend Code (00:%02d)".format(secondsLeft)
                },
                style = MaterialTheme.typography.bodySmall,
                fontWeight = FontWeight.SemiBold,
                color = inkColor.copy(alpha = 0.78f)
            )
        }
    }
}
