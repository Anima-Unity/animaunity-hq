package com.example.animaunity_android_rust.feature.auth.screens

import com.example.animaunity_android_rust.feature.auth.components.*
import com.example.animaunity_android_rust.feature.auth.validation.*

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxWidth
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
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.tooling.preview.Preview
import androidx.compose.ui.unit.dp
import com.example.animaunity_android_rust.core.designsystem.components.AnimaOtpField
import com.example.animaunity_android_rust.core.designsystem.components.AnimaPrimaryButton
import com.example.animaunity_android_rust.core.designsystem.components.AnimaTextField
import com.example.animaunity_android_rust.core.designsystem.components.OTP_LENGTH
import com.example.animaunity_android_rust.core.designsystem.theme.AnimaUnityTheme

/**
 * Layar Verifikasi Dua Langkah (MFA) saat login + jalur darurat reset 2FA via Email OTP.
 */
@Composable
fun MfaScreen(
    onVerify: (code: String) -> Unit,
    onBackToLogin: () -> Unit,
    initialEmail: String = "",
    onRequestEmergencyReset: ((email: String) -> Unit)? = null,
    onVerifyEmergencyReset: ((email: String, otpCode: String) -> Unit)? = null,
    emergencyOtpSent: Boolean = false,
    onResetEmergencyFlow: () -> Unit = {},
    isLoading: Boolean = false,
    errorMessage: String? = null,
    infoMessage: String? = null,
    onCodeEdited: () -> Unit = {}
) {
    var emergencyMode by rememberSaveable { mutableStateOf(false) }
    var targetEmail by rememberSaveable(initialEmail) { mutableStateOf(initialEmail) }
    var emergencyOtp by rememberSaveable { mutableStateOf("") }
    var submittedEmail by rememberSaveable { mutableStateOf(false) }

    LaunchedEffect(errorMessage) {
        if (errorMessage != null) emergencyOtp = ""
    }

    if (!emergencyMode) {
        OtpVerificationScreen(
            title = "Verifikasi\nDua Langkah",
            subtitle = "Buka aplikasi autentikator kamu, lalu masukkan kode 6 digit untuk masuk.",
            style = SunnyHeader,
            icon = OtpIcon.Shield,
            submitLabel = "Verifikasi",
            onVerify = onVerify,
            secondaryLabel = "Kembali ke Masuk",
            onSecondary = onBackToLogin,
            isLoading = isLoading,
            errorMessage = errorMessage,
            onCodeEdited = onCodeEdited,
            onResend = null,
            footerContent = if (onRequestEmergencyReset != null && onVerifyEmergencyReset != null) {
                {
                    TextButton(
                        onClick = {
                            onCodeEdited()
                            onResetEmergencyFlow()
                            emergencyMode = true
                        },
                        enabled = !isLoading,
                        modifier = Modifier.fillMaxWidth()
                    ) {
                        Text(
                            text = "Kehilangan akses autentikator? Reset 2FA",
                            style = MaterialTheme.typography.labelLarge
                        )
                    }
                }
            } else {
                null
            }
        )
    } else {
        val emailError = if (submittedEmail) validateEmail(targetEmail) else null
        val scheme = MaterialTheme.colorScheme

        AuthScaffold(
            title = "Reset\nDua Langkah",
            subtitle = if (!emergencyOtpSent) {
                "Masukkan email akunmu untuk menerima kode OTP darurat 6 digit penghapus perlindungan 2FA."
            } else {
                "Masukkan kode OTP 6 digit yang dikirim ke ${targetEmail.trim()} untuk menonaktifkan 2FA."
            },
            style = SunnyHeader
        ) {
            if (!emergencyOtpSent) {
                AnimaTextField(
                    value = targetEmail,
                    onValueChange = {
                        targetEmail = it
                        onCodeEdited()
                    },
                    label = "Email Akun",
                    placeholder = "nama@email.com",
                    error = emailError,
                    keyboardType = KeyboardType.Email,
                    imeAction = ImeAction.Done,
                    onImeAction = {
                        submittedEmail = true
                        if (validateEmail(targetEmail) == null) {
                            onRequestEmergencyReset?.invoke(targetEmail.trim())
                        }
                    }
                )

                if (errorMessage != null) {
                    Text(
                        text = errorMessage,
                        style = MaterialTheme.typography.bodyMedium,
                        color = scheme.error
                    )
                }

                AnimaPrimaryButton(
                    label = "Kirim Kode OTP Reset",
                    onClick = {
                        submittedEmail = true
                        if (validateEmail(targetEmail) == null) {
                            onRequestEmergencyReset?.invoke(targetEmail.trim())
                        }
                    },
                    loading = isLoading
                )
            } else {
                if (infoMessage != null) {
                    Text(
                        text = infoMessage,
                        style = MaterialTheme.typography.bodyMedium,
                        fontWeight = FontWeight.SemiBold,
                        color = scheme.primary
                    )
                }

                Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                    Text(
                        text = "Kode OTP Reset (Email)",
                        style = MaterialTheme.typography.labelLarge,
                        color = scheme.onSurface
                    )

                    AnimaOtpField(
                        value = emergencyOtp,
                        onValueChange = {
                            if (!isLoading) {
                                emergencyOtp = it
                                onCodeEdited()
                            }
                        },
                        isError = errorMessage != null,
                        onComplete = { code ->
                            if (!isLoading) {
                                onVerifyEmergencyReset?.invoke(targetEmail.trim(), code)
                            }
                        }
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
                    label = "Nonaktifkan 2FA & Lanjut",
                    onClick = {
                        if (emergencyOtp.length == OTP_LENGTH) {
                            onVerifyEmergencyReset?.invoke(targetEmail.trim(), emergencyOtp)
                        }
                    },
                    enabled = emergencyOtp.length == OTP_LENGTH,
                    loading = isLoading
                )

                TextButton(
                    onClick = {
                        emergencyOtp = ""
                        onCodeEdited()
                        onRequestEmergencyReset?.invoke(targetEmail.trim())
                    },
                    enabled = !isLoading,
                    modifier = Modifier.align(Alignment.CenterHorizontally)
                ) {
                    Text("Kirim ulang kode OTP", style = MaterialTheme.typography.labelLarge)
                }
            }

            TextButton(
                onClick = {
                    onCodeEdited()
                    onResetEmergencyFlow()
                    emergencyOtp = ""
                    emergencyMode = false
                },
                enabled = !isLoading,
                modifier = Modifier.align(Alignment.CenterHorizontally)
            ) {
                Text("Kembali ke kode autentikator", style = MaterialTheme.typography.labelLarge)
            }
        }
    }
}

@Preview(name = "MFA · Light", showBackground = true, widthDp = 360, heightDp = 800)
@Composable
private fun MfaPreviewLight() {
    AnimaUnityTheme(darkTheme = false) {
        MfaScreen(onVerify = {}, onBackToLogin = {})
    }
}

@Preview(name = "MFA · Dark", showBackground = true, widthDp = 360, heightDp = 800)
@Composable
private fun MfaPreviewDark() {
    AnimaUnityTheme(darkTheme = true) {
        MfaScreen(onVerify = {}, onBackToLogin = {})
    }
}
