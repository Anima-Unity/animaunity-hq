package com.example.animaunity_android_rust.ui.screens.auth

import androidx.compose.runtime.Composable
import androidx.compose.ui.tooling.preview.Preview
import com.example.animaunity_android_rust.ui.theme.AnimaUnityTheme

/** Dipakai setelah Login untuk akun yang mengaktifkan MFA (kode 6 digit dari aplikasi autentikator). */
@Composable
fun MfaScreen(
    onVerify: (code: String) -> Unit,
    onBackToLogin: () -> Unit,
    isLoading: Boolean = false,
    errorMessage: String? = null,
    onCodeEdited: () -> Unit = {}
) {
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
        onResend = null
    )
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
