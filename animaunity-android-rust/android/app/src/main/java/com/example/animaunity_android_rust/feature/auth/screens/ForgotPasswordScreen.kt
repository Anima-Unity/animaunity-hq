package com.example.animaunity_android_rust.feature.auth.screens

import com.example.animaunity_android_rust.feature.auth.components.*
import com.example.animaunity_android_rust.feature.auth.validation.*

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
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.tooling.preview.Preview
import com.example.animaunity_android_rust.core.designsystem.components.AnimaPrimaryButton
import com.example.animaunity_android_rust.core.designsystem.components.AnimaTextField
import com.example.animaunity_android_rust.core.designsystem.theme.AnimaUnityTheme

/** Langkah 1: user memasukkan email akun untuk menerima kode reset. */
@Composable
fun ForgotPasswordScreen(
    onSendCode: (email: String) -> Unit,
    onBackToLogin: () -> Unit,
    isLoading: Boolean = false,
    errorMessage: String? = null
) {
    var email by rememberSaveable { mutableStateOf("") }
    var submitted by rememberSaveable { mutableStateOf(false) }

    val emailError = if (submitted) validateEmail(email) else null

    fun submit() {
        submitted = true
        if (validateEmail(email) == null) onSendCode(email.trim())
    }

    AuthScaffold(
        title = "Lupa Kata\nSandi?",
        subtitle = "Tenang, masukkan email akunmu. Kami akan mengirim kode 6 digit untuk mengatur ulang kata sandi.",
        style = AquaHeader
    ) {
        AnimaTextField(
            value = email,
            onValueChange = { email = it },
            label = "Email",
            placeholder = "nama@email.com",
            error = emailError,
            keyboardType = KeyboardType.Email,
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
            label = "Kirim Kode",
            onClick = { submit() },
            loading = isLoading
        )

        TextButton(
            onClick = onBackToLogin,
            modifier = Modifier.align(Alignment.CenterHorizontally)
        ) {
            Text("Kembali ke Masuk", style = MaterialTheme.typography.labelLarge)
        }
    }
}

@Preview(name = "ForgotPassword · Light", showBackground = true, widthDp = 360, heightDp = 800)
@Composable
private fun ForgotPasswordPreviewLight() {
    AnimaUnityTheme(darkTheme = false) {
        ForgotPasswordScreen(onSendCode = {}, onBackToLogin = {})
    }
}

@Preview(name = "ForgotPassword · Dark", showBackground = true, widthDp = 360, heightDp = 800)
@Composable
private fun ForgotPasswordPreviewDark() {
    AnimaUnityTheme(darkTheme = true) {
        ForgotPasswordScreen(onSendCode = {}, onBackToLogin = {})
    }
}
