package com.example.animaunity_android_rust.feature.auth.screens

import com.example.animaunity_android_rust.feature.auth.components.*
import com.example.animaunity_android_rust.feature.auth.validation.*

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.CircleShape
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
import androidx.compose.ui.draw.clip
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.tooling.preview.Preview
import androidx.compose.ui.unit.dp
import com.example.animaunity_android_rust.core.designsystem.components.AnimaPrimaryButton
import com.example.animaunity_android_rust.core.designsystem.components.AnimaTextField
import com.example.animaunity_android_rust.core.designsystem.theme.AnimaUnityTheme

@Composable
fun VerifyEmailScreen(
    email: String,
    onCheckStatus: (targetEmail: String) -> Unit,
    onResend: (targetEmail: String) -> Unit,
    onChangeEmail: () -> Unit,
    isLoading: Boolean = false,
    errorMessage: String? = null,
    infoMessage: String? = null
) {
    var inputEmail by rememberSaveable(email) { mutableStateOf(email) }
    val currentEmail = inputEmail.trim()
    val isEmailValid = currentEmail.isNotBlank() && currentEmail.contains("@")

    AuthScaffold(
        title = "Verifikasi\nEmail",
        subtitle = if (email.isNotBlank()) "Tautan verifikasi telah dikirim ke $email." else "Masukkan email terdaftar kamu untuk menerima tautan verifikasi baru.",
        style = BubblegumHeader
    ) {
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .padding(vertical = 12.dp),
            horizontalAlignment = Alignment.CenterHorizontally,
            verticalArrangement = Arrangement.spacedBy(16.dp)
        ) {
            Box(
                modifier = Modifier
                    .size(80.dp)
                    .clip(CircleShape)
                    .background(MaterialTheme.colorScheme.primaryContainer),
                contentAlignment = Alignment.Center
            ) {
                Text(
                    text = "✉️",
                    style = MaterialTheme.typography.headlineLarge
                )
            }

            if (email.isBlank()) {
                AnimaTextField(
                    value = inputEmail,
                    onValueChange = { inputEmail = it },
                    label = "Email Terdaftar",
                    placeholder = "nama@email.com",
                    keyboardType = KeyboardType.Email,
                    imeAction = ImeAction.Done
                )
            } else {
                Text(
                    text = "Buka aplikasi email kamu dan klik tautan verifikasi yang kami kirimkan.",
                    style = MaterialTheme.typography.bodyMedium,
                    color = MaterialTheme.colorScheme.onSurfaceVariant,
                    textAlign = TextAlign.Center
                )
            }
        }

        if (infoMessage != null) {
            Text(
                text = infoMessage,
                style = MaterialTheme.typography.bodyMedium,
                fontWeight = FontWeight.SemiBold,
                color = MaterialTheme.colorScheme.primary,
                textAlign = TextAlign.Center,
                modifier = Modifier.fillMaxWidth()
            )
        }

        if (errorMessage != null) {
            Text(
                text = errorMessage,
                style = MaterialTheme.typography.bodyMedium,
                color = MaterialTheme.colorScheme.error,
                textAlign = TextAlign.Center,
                modifier = Modifier.fillMaxWidth()
            )
        }

        AnimaPrimaryButton(
            label = "Saya Sudah Verifikasi",
            onClick = { if (isEmailValid) onCheckStatus(currentEmail) },
            loading = isLoading,
            enabled = isEmailValid
        )

        Column(
            modifier = Modifier.fillMaxWidth(),
            horizontalAlignment = Alignment.CenterHorizontally,
            verticalArrangement = Arrangement.spacedBy(4.dp)
        ) {
            TextButton(
                onClick = { if (isEmailValid) onResend(currentEmail) },
                enabled = !isLoading && isEmailValid
            ) {
                Text(
                    text = "Kirim ulang email verifikasi",
                    style = MaterialTheme.typography.labelLarge
                )
            }

            TextButton(
                onClick = onChangeEmail,
                enabled = !isLoading
            ) {
                Text(
                    text = if (email.isNotBlank()) "Ubah email" else "Kembali ke Masuk",
                    style = MaterialTheme.typography.labelMedium,
                    color = MaterialTheme.colorScheme.onSurfaceVariant
                )
            }
        }
    }
}

@Preview(name = "Verify Email · Light", showBackground = true, widthDp = 360, heightDp = 800)
@Composable
private fun VerifyEmailPreviewLight() {
    AnimaUnityTheme(darkTheme = false) {
        VerifyEmailScreen(
            email = "user@animaunity.com",
            onCheckStatus = {},
            onResend = {},
            onChangeEmail = {}
        )
    }
}
