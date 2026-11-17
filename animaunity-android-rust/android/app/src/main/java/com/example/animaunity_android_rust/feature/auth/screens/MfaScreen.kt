package com.example.animaunity_android_rust.feature.auth.screens

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Spacer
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
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.animaunity_android_rust.core.designsystem.components.AnimaOtpField
import com.example.animaunity_android_rust.core.designsystem.components.AnimaPrimaryButton
import com.example.animaunity_android_rust.core.designsystem.components.OTP_LENGTH
import com.example.animaunity_android_rust.core.designsystem.theme.RetroDarkBrown
import com.example.animaunity_android_rust.core.designsystem.theme.RetroOrange
import com.example.animaunity_android_rust.feature.auth.components.RetroAuthScaffold
import com.example.animaunity_android_rust.feature.auth.components.RetroFieldIcon
import com.example.animaunity_android_rust.feature.auth.components.RetroPillInputField
import com.example.animaunity_android_rust.feature.auth.validation.validateEmail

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
            title = "Two-Factor\nAuthentication",
            subtitle = "Enter the 6-digit code from your\nauthenticator app.",
            icon = OtpIcon.Shield,
            submitLabel = "Verify",
            onVerify = onVerify,
            secondaryLabel = "Back to Login",
            onSecondary = onBackToLogin,
            isLoading = isLoading,
            errorMessage = errorMessage,
            onCodeEdited = onCodeEdited,
            onResend = if (onRequestEmergencyReset != null && targetEmail.isNotBlank()) {
                { onRequestEmergencyReset(targetEmail.trim()) }
            } else {
                null
            },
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
                            text = "Lost authenticator access? Reset 2FA",
                            style = MaterialTheme.typography.bodySmall,
                            fontWeight = FontWeight.SemiBold,
                            color = RetroOrange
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
        val isDark = scheme.background.red < 0.25f
        val inkColor = if (isDark) scheme.onBackground else RetroDarkBrown

        RetroAuthScaffold(
            showBackButton = true,
            onBack = {
                onCodeEdited()
                onResetEmergencyFlow()
                emergencyOtp = ""
                emergencyMode = false
            },
            showBottomCornerDecorations = true
        ) {
            Spacer(modifier = Modifier.height(34.dp))

            Text(
                text = "Reset Two-Factor\nAuthentication",
                fontSize = 26.sp,
                lineHeight = 30.sp,
                fontWeight = FontWeight.ExtraBold,
                color = inkColor,
                textAlign = TextAlign.Center
            )

            Spacer(modifier = Modifier.height(10.dp))

            Text(
                text = if (!emergencyOtpSent) {
                    "Enter your account email to receive an emergency 6-digit OTP code."
                } else {
                    "Enter the 6-digit OTP sent to ${targetEmail.trim()} to disable 2FA."
                },
                style = MaterialTheme.typography.bodyMedium,
                color = inkColor.copy(alpha = 0.78f),
                textAlign = TextAlign.Center
            )

            Spacer(modifier = Modifier.height(22.dp))

            if (!emergencyOtpSent) {
                RetroPillInputField(
                    value = targetEmail,
                    onValueChange = {
                        targetEmail = it
                        onCodeEdited()
                    },
                    placeholder = "Email Address",
                    leadingIcon = RetroFieldIcon.Mail,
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
                        style = MaterialTheme.typography.bodySmall,
                        color = scheme.error,
                        modifier = Modifier.fillMaxWidth()
                    )
                }

                Spacer(modifier = Modifier.height(16.dp))

                AnimaPrimaryButton(
                    label = "Send Reset OTP",
                    onClick = {
                        submittedEmail = true
                        if (validateEmail(targetEmail) == null) {
                            onRequestEmergencyReset?.invoke(targetEmail.trim())
                        }
                    },
                    loading = isLoading,
                    showArrow = false
                )
            } else {
                if (infoMessage != null) {
                    Text(
                        text = infoMessage,
                        style = MaterialTheme.typography.bodySmall,
                        fontWeight = FontWeight.SemiBold,
                        color = Color(0xFF2E7D32),
                        textAlign = TextAlign.Center
                    )
                }

                Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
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
                            color = scheme.error,
                            textAlign = TextAlign.Center,
                            modifier = Modifier.fillMaxWidth()
                        )
                    }
                }

                Spacer(modifier = Modifier.height(16.dp))

                AnimaPrimaryButton(
                    label = "Disable 2FA & Continue",
                    onClick = {
                        if (emergencyOtp.length == OTP_LENGTH) {
                            onVerifyEmergencyReset?.invoke(targetEmail.trim(), emergencyOtp)
                        }
                    },
                    enabled = emergencyOtp.length == OTP_LENGTH,
                    loading = isLoading,
                    showArrow = false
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
                    Text("Resend OTP", style = MaterialTheme.typography.labelLarge, color = RetroOrange)
                }
            }
        }
    }
}
