package com.example.animaunity_android_rust.ui.screens.auth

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
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.tooling.preview.Preview
import com.example.animaunity_android_rust.ui.components.AnimaPrimaryButton
import com.example.animaunity_android_rust.ui.components.AnimaTextField
import com.example.animaunity_android_rust.ui.theme.AnimaUnityTheme

/** Langkah 3: kode sudah terverifikasi, user membuat kata sandi baru. */
@Composable
fun ResetPasswordScreen(
    onSubmit: (newPassword: String) -> Unit,
    onBackToLogin: () -> Unit,
    isLoading: Boolean = false,
    errorMessage: String? = null
) {
    var password by rememberSaveable { mutableStateOf("") }
    var confirmation by rememberSaveable { mutableStateOf("") }
    var submitted by rememberSaveable { mutableStateOf(false) }

    val passwordError = if (submitted) validateNewPassword(password) else null
    val confirmError = if (submitted) validateConfirmation(password, confirmation) else null

    fun submit() {
        submitted = true
        if (validateNewPassword(password) == null &&
            validateConfirmation(password, confirmation) == null
        ) {
            onSubmit(password)
        }
    }

    AuthScaffold(
        title = "Buat Sandi\nBaru",
        subtitle = "Kodenya cocok. Buat kata sandi baru yang kuat untuk akun Anima Unity kamu.",
        style = AquaHeader
    ) {
        AnimaTextField(
            value = password,
            onValueChange = { password = it },
            label = "Kata sandi baru",
            placeholder = "Buat kata sandi baru",
            hint = "Minimal 8 karakter.",
            error = passwordError,
            isPassword = true,
            imeAction = ImeAction.Next
        )

        AnimaTextField(
            value = confirmation,
            onValueChange = { confirmation = it },
            label = "Ulangi kata sandi baru",
            placeholder = "Ketik ulang kata sandi",
            error = confirmError,
            isPassword = true,
            imeAction = ImeAction.Done,
            onImeAction = { submit() }
        )

        if (errorMessage != null) {
            Text(
                text = errorMessage,
                style = MaterialTheme.typography.bodyMedium,
                color = MaterialTheme.colorScheme.error
            )
        }

        AnimaPrimaryButton(
            label = "Simpan Kata Sandi",
            onClick = { submit() },
            loading = isLoading
        )

        TextButton(
            onClick = onBackToLogin,
            modifier = Modifier.align(Alignment.CenterHorizontally)
        ) {
            Text("Batal, kembali ke Masuk", style = MaterialTheme.typography.labelLarge)
        }
    }
}

@Preview(name = "ResetPassword · Light", showBackground = true, widthDp = 360, heightDp = 800)
@Composable
private fun ResetPasswordPreviewLight() {
    AnimaUnityTheme(darkTheme = false) {
        ResetPasswordScreen(onSubmit = {}, onBackToLogin = {})
    }
}

@Preview(name = "ResetPassword · Dark", showBackground = true, widthDp = 360, heightDp = 800)
@Composable
private fun ResetPasswordPreviewDark() {
    AnimaUnityTheme(darkTheme = true) {
        ResetPasswordScreen(onSubmit = {}, onBackToLogin = {})
    }
}
