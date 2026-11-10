package com.example.animaunity_android_rust.ui.screens.auth

import androidx.compose.runtime.Composable
import androidx.compose.ui.tooling.preview.Preview
import com.example.animaunity_android_rust.ui.theme.AnimaUnityTheme

/** Dipakai setelah Register: user memasukkan kode 6 digit yang dikirim ke emailnya. */
@Composable
fun VerifyEmailScreen(
    email: String,
    onVerify: (code: String) -> Unit,
    onResend: () -> Unit,
    onChangeEmail: () -> Unit,
    isLoading: Boolean = false,
    errorMessage: String? = null,
    onCodeEdited: () -> Unit = {}
) {
    OtpVerificationScreen(
        title = "Cek Email\nKamu",
        subtitle = "Kami mengirim kode 6 digit ke $email. Masukkan kode itu untuk mengaktifkan akunmu.",
        style = BubblegumHeader,
        icon = OtpIcon.Mail,
        submitLabel = "Verifikasi",
        onVerify = onVerify,
        secondaryLabel = "Salah email? Ubah email",
        onSecondary = onChangeEmail,
        isLoading = isLoading,
        errorMessage = errorMessage,
        onCodeEdited = onCodeEdited,
        onResend = onResend
    )
}

@Preview(name = "VerifyEmail · Light", showBackground = true, widthDp = 360, heightDp = 800)
@Composable
private fun VerifyEmailPreviewLight() {
    AnimaUnityTheme(darkTheme = false) {
        VerifyEmailScreen(email = "nama@email.com", onVerify = {}, onResend = {}, onChangeEmail = {})
    }
}

@Preview(name = "VerifyEmail · Dark", showBackground = true, widthDp = 360, heightDp = 800)
@Composable
private fun VerifyEmailPreviewDark() {
    AnimaUnityTheme(darkTheme = true) {
        VerifyEmailScreen(
            email = "nama@email.com",
            onVerify = {},
            onResend = {},
            onChangeEmail = {},
            errorMessage = "Kode salah atau sudah kedaluwarsa."
        )
    }
}
