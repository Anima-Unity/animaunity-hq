package com.example.animaunity_android_rust.feature.auth.screens

import androidx.compose.runtime.Composable

@Composable
fun ForgotPasswordCodeScreen(
    email: String,
    onVerify: (code: String) -> Unit,
    onResend: () -> Unit,
    onChangeEmail: () -> Unit,
    isLoading: Boolean = false,
    errorMessage: String? = null,
    onCodeEdited: () -> Unit = {}
) {
    OtpVerificationScreen(
        title = "Enter Reset\nCode",
        subtitle = "If $email is registered, we've sent a 6-digit verification code to your inbox.",
        icon = OtpIcon.Mail,
        submitLabel = "Continue",
        onVerify = onVerify,
        secondaryLabel = "Wrong email? Change email",
        onSecondary = onChangeEmail,
        isLoading = isLoading,
        errorMessage = errorMessage,
        onCodeEdited = onCodeEdited,
        onResend = onResend
    )
}
