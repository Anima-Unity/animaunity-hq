package com.example.animaunity_android_rust.feature.auth.screens

import com.example.animaunity_android_rust.feature.auth.components.*
import com.example.animaunity_android_rust.feature.auth.validation.*

import androidx.compose.runtime.Composable
import androidx.compose.ui.tooling.preview.Preview
import com.example.animaunity_android_rust.core.designsystem.theme.AnimaUnityTheme

/**
 * Langkah 2: user memasukkan kode 6 digit dari email.
 * Teks sengaja berbunyi "jika terdaftar" supaya layar ini tidak membocorkan apakah sebuah email punya akun.
 */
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
        title = "Masukkan\nKode",
        subtitle = "Jika $email terdaftar, kami sudah mengirim kode 6 digit ke sana. Masukkan kodenya untuk lanjut.",
        style = AquaHeader,
        icon = OtpIcon.Mail,
        submitLabel = "Lanjut",
        onVerify = onVerify,
        secondaryLabel = "Salah email? Ubah email",
        onSecondary = onChangeEmail,
        isLoading = isLoading,
        errorMessage = errorMessage,
        onCodeEdited = onCodeEdited,
        onResend = onResend
    )
}

@Preview(name = "ForgotCode · Light", showBackground = true, widthDp = 360, heightDp = 800)
@Composable
private fun ForgotCodePreviewLight() {
    AnimaUnityTheme(darkTheme = false) {
        ForgotPasswordCodeScreen(email = "nama@email.com", onVerify = {}, onResend = {}, onChangeEmail = {})
    }
}

@Preview(name = "ForgotCode · Dark", showBackground = true, widthDp = 360, heightDp = 800)
@Composable
private fun ForgotCodePreviewDark() {
    AnimaUnityTheme(darkTheme = true) {
        ForgotPasswordCodeScreen(
            email = "nama@email.com",
            onVerify = {},
            onResend = {},
            onChangeEmail = {},
            errorMessage = "Kode salah atau sudah kedaluwarsa."
        )
    }
}
