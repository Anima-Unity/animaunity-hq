package com.example.animaunity_android_rust.ui.screens.auth

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxWidth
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
import com.example.animaunity_android_rust.ui.components.AnimaGoogleButton
import com.example.animaunity_android_rust.ui.components.AnimaOrDivider
import com.example.animaunity_android_rust.ui.components.AnimaPrimaryButton
import com.example.animaunity_android_rust.ui.components.AnimaTextField
import com.example.animaunity_android_rust.ui.theme.AnimaUnityTheme

@Composable
fun LoginScreen(
    onLogin: (email: String, password: String) -> Unit,
    onGoToRegister: () -> Unit,
    onForgotPassword: () -> Unit = {},
    onGoogleSignIn: () -> Unit = {},
    isLoading: Boolean = false,
    errorMessage: String? = null
) {
    var email by rememberSaveable { mutableStateOf("") }
    var password by rememberSaveable { mutableStateOf("") }
    var submitted by rememberSaveable { mutableStateOf(false) }

    val emailError = if (submitted) validateEmail(email) else null
    val passwordError = if (submitted) validateLoginPassword(password) else null

    fun submit() {
        submitted = true
        if (validateEmail(email) == null && validateLoginPassword(password) == null) {
            onLogin(email.trim(), password)
        }
    }

    AuthScaffold(
        title = "Selamat Datang\nKembali",
        subtitle = "Masuk untuk merawat dan menjaga hewan kesayanganmu bersama komunitas.",
        style = SunnyHeader
    ) {
        AnimaTextField(
            value = email,
            onValueChange = { email = it },
            label = "Email",
            placeholder = "nama@email.com",
            error = emailError,
            keyboardType = KeyboardType.Email,
            imeAction = ImeAction.Next
        )

        AnimaTextField(
            value = password,
            onValueChange = { password = it },
            label = "Kata sandi",
            placeholder = "Masukkan kata sandi",
            error = passwordError,
            isPassword = true,
            imeAction = ImeAction.Done,
            onImeAction = { submit() }
        )

        TextButton(
            onClick = onForgotPassword,
            modifier = Modifier.align(Alignment.End)
        ) {
            Text("Lupa kata sandi?", style = MaterialTheme.typography.labelLarge)
        }

        if (errorMessage != null) {
            Text(
                text = errorMessage,
                style = MaterialTheme.typography.bodyMedium,
                color = MaterialTheme.colorScheme.error
            )
        }

        AnimaPrimaryButton(
            label = "Masuk",
            onClick = { submit() },
            loading = isLoading
        )

        AnimaOrDivider()

        AnimaGoogleButton(
            label = "Masuk dengan Google",
            onClick = onGoogleSignIn,
            enabled = !isLoading
        )

        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.Center,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Text(
                text = "Belum punya akun?",
                style = MaterialTheme.typography.bodyMedium,
                color = MaterialTheme.colorScheme.onSurfaceVariant
            )
            TextButton(onClick = onGoToRegister) {
                Text("Daftar", style = MaterialTheme.typography.labelLarge)
            }
        }
    }
}

@Preview(name = "Login · Light", showBackground = true, widthDp = 360, heightDp = 800)
@Composable
private fun LoginPreviewLight() {
    AnimaUnityTheme(darkTheme = false) {
        LoginScreen(onLogin = { _, _ -> }, onGoToRegister = {})
    }
}

@Preview(name = "Login · Dark", showBackground = true, widthDp = 360, heightDp = 800)
@Composable
private fun LoginPreviewDark() {
    AnimaUnityTheme(darkTheme = true) {
        LoginScreen(onLogin = { _, _ -> }, onGoToRegister = {})
    }
}
