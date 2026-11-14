package com.example.animaunity_android_rust.feature.auth.screens

import com.example.animaunity_android_rust.feature.auth.components.*
import com.example.animaunity_android_rust.feature.auth.validation.*

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.shape.RoundedCornerShape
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
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.tooling.preview.Preview
import androidx.compose.ui.unit.dp
import com.example.animaunity_android_rust.core.designsystem.components.AnimaGoogleButton
import com.example.animaunity_android_rust.core.designsystem.components.AnimaOrDivider
import com.example.animaunity_android_rust.core.designsystem.components.AnimaPrimaryButton
import com.example.animaunity_android_rust.core.designsystem.components.AnimaTextField
import com.example.animaunity_android_rust.core.designsystem.components.PerformanceConfetti
import com.example.animaunity_android_rust.core.designsystem.theme.AnimaUnityTheme

@Composable
fun LoginScreen(
    onLogin: (email: String, password: String) -> Unit,
    onGoToRegister: () -> Unit,
    onForgotPassword: () -> Unit,
    onResendVerification: (email: String) -> Unit = {},
    onGoogleSignIn: () -> Unit = {},
    initialEmail: String = "",
    infoMessage: String? = null,
    isLoading: Boolean = false,
    errorMessage: String? = null
) {
    var email by rememberSaveable(initialEmail) { mutableStateOf(initialEmail) }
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

    Box(modifier = Modifier.fillMaxSize()) {
        AuthScaffold(
            title = "Selamat Datang\nKembali!",
            subtitle = "Masuk ke akun kamu untuk melanjutkan perjalanan bersama Anima Unity.",
            style = BubblegumHeader
        ) {
            if (infoMessage != null) {
                Box(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(vertical = 4.dp)
                        .background(
                            color = Color(0xFFFEF9C3), // Soft pastel yellow
                            shape = RoundedCornerShape(16.dp)
                        )
                        .border(
                            width = 1.dp,
                            color = Color(0xFFFDE047), // Gentle border
                            shape = RoundedCornerShape(16.dp)
                        )
                        .padding(horizontal = 16.dp, vertical = 12.dp)
                ) {
                    Row(
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.Center,
                        modifier = Modifier.fillMaxWidth()
                    ) {
                        Text(
                            text = "✨ $infoMessage",
                            style = MaterialTheme.typography.bodyMedium.copy(
                                fontWeight = FontWeight.Bold,
                                color = Color(0xFF064E3B) // Dark Green accent text
                            ),
                            textAlign = TextAlign.Center
                        )
                    }
                }
            }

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

            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                TextButton(onClick = { onResendVerification(email.trim()) }) {
                    Text("Belum verifikasi email?", style = MaterialTheme.typography.bodySmall)
                }
                TextButton(onClick = onForgotPassword) {
                    Text("Lupa kata sandi?", style = MaterialTheme.typography.bodySmall)
                }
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

        // One-shot confetti overlay (stops automatically after ~2.8s)
        if (infoMessage != null) {
            PerformanceConfetti(
                modifier = Modifier.fillMaxSize(),
                particleCount = 75,
                durationMs = 2800L
            )
        }
    }
}

@Preview(name = "Login · Light", showBackground = true, widthDp = 360, heightDp = 800)
@Composable
private fun LoginPreviewLight() {
    AnimaUnityTheme(darkTheme = false) {
        LoginScreen(
            onLogin = { _, _ -> },
            onGoToRegister = {},
            onForgotPassword = {},
            infoMessage = "Email berhasil diverifikasi! Silakan masuk."
        )
    }
}
