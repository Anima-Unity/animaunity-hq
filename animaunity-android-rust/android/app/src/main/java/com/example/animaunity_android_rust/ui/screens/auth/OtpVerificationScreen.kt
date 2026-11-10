package com.example.animaunity_android_rust.ui.screens.auth

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.CircleShape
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
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.StrokeJoin
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.unit.dp
import com.example.animaunity_android_rust.ui.components.AnimaOtpField
import com.example.animaunity_android_rust.ui.components.AnimaPrimaryButton
import com.example.animaunity_android_rust.ui.components.OTP_LENGTH
import kotlinx.coroutines.delay

private const val RESEND_COOLDOWN_SECONDS = 60

internal enum class OtpIcon { Mail, Shield }

/**
 * Kerangka layar input kode 6 digit, dipakai Verifikasi Email dan MFA.
 * - [onResend] null berarti tombol kirim ulang disembunyikan (mis. MFA authenticator).
 * - [errorMessage] dari luar; kode otomatis dikosongkan saat error muncul, dan [onCodeEdited]
 *   dipanggil saat user mengetik lagi supaya pemanggil bisa menghapus errornya.
 */
@Composable
internal fun OtpVerificationScreen(
    title: String,
    subtitle: String,
    style: AuthHeaderStyle,
    icon: OtpIcon,
    submitLabel: String,
    onVerify: (String) -> Unit,
    secondaryLabel: String,
    onSecondary: () -> Unit,
    isLoading: Boolean,
    errorMessage: String?,
    onCodeEdited: () -> Unit,
    onResend: (() -> Unit)?
) {
    var code by rememberSaveable { mutableStateOf("") }
    val scheme = MaterialTheme.colorScheme

    LaunchedEffect(errorMessage) {
        if (errorMessage != null) code = ""
    }

    AuthScaffold(title = title, subtitle = subtitle, style = style) {
        OtpBadge(icon)

        Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
            Text(
                text = "Kode verifikasi",
                style = MaterialTheme.typography.labelLarge,
                color = scheme.onSurface
            )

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
                    color = scheme.error
                )
            }
        }

        AnimaPrimaryButton(
            label = submitLabel,
            onClick = { onVerify(code) },
            enabled = code.length == OTP_LENGTH,
            loading = isLoading
        )

        if (onResend != null) {
            ResendButton(onResend = onResend)
        }

        TextButton(
            onClick = onSecondary,
            modifier = Modifier.align(Alignment.CenterHorizontally)
        ) {
            Text(secondaryLabel, style = MaterialTheme.typography.labelLarge)
        }
    }
}

@Composable
private fun ResendButton(onResend: () -> Unit) {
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
                    "Kirim ulang kode"
                } else {
                    "Kirim ulang kode dalam %d:%02d".format(secondsLeft / 60, secondsLeft % 60)
                },
                style = MaterialTheme.typography.labelLarge
            )
        }
    }
}

@Composable
private fun OtpBadge(icon: OtpIcon) {
    val scheme = MaterialTheme.colorScheme
    val tint = scheme.onPrimaryContainer

    Box(
        modifier = Modifier
            .size(56.dp)
            .clip(CircleShape)
            .background(scheme.primaryContainer),
        contentAlignment = Alignment.Center
    ) {
        Canvas(Modifier.size(28.dp)) {
            val w = size.width
            val h = size.height
            val stroke = Stroke(width = 2.dp.toPx(), cap = StrokeCap.Round, join = StrokeJoin.Round)

            when (icon) {
                OtpIcon.Mail -> {
                    drawRoundRect(
                        color = tint,
                        topLeft = Offset(w * 0.08f, h * 0.20f),
                        size = Size(w * 0.84f, h * 0.60f),
                        cornerRadius = CornerRadius(4.dp.toPx()),
                        style = stroke
                    )
                    val flap = Path().apply {
                        moveTo(w * 0.12f, h * 0.28f)
                        lineTo(w * 0.50f, h * 0.56f)
                        lineTo(w * 0.88f, h * 0.28f)
                    }
                    drawPath(flap, tint, style = stroke)
                }

                OtpIcon.Shield -> {
                    val shield = Path().apply {
                        moveTo(w * 0.50f, h * 0.10f)
                        lineTo(w * 0.82f, h * 0.22f)
                        lineTo(w * 0.82f, h * 0.50f)
                        cubicTo(w * 0.82f, h * 0.70f, w * 0.66f, h * 0.84f, w * 0.50f, h * 0.92f)
                        cubicTo(w * 0.34f, h * 0.84f, w * 0.18f, h * 0.70f, w * 0.18f, h * 0.50f)
                        lineTo(w * 0.18f, h * 0.22f)
                        close()
                    }
                    drawPath(shield, tint, style = stroke)
                    val check = Path().apply {
                        moveTo(w * 0.36f, h * 0.50f)
                        lineTo(w * 0.46f, h * 0.61f)
                        lineTo(w * 0.65f, h * 0.38f)
                    }
                    drawPath(check, tint, style = stroke)
                }
            }
        }
    }
}
