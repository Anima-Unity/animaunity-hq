package com.example.animaunity_android_rust.feature.auth.screens

import com.example.animaunity_android_rust.feature.auth.components.*
import com.example.animaunity_android_rust.feature.auth.validation.*

import androidx.compose.foundation.layout.padding
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.tooling.preview.Preview
import androidx.compose.ui.unit.dp
import com.example.animaunity_android_rust.core.designsystem.components.AnimaPrimaryButton
import com.example.animaunity_android_rust.core.designsystem.components.AnimaTextField
import com.example.animaunity_android_rust.core.designsystem.theme.AnimaUnityTheme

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

    val passwordRequirements = checkPasswordRequirements(password)
    val passwordError = if (submitted) validateNewPassword(password) else null
    val confirmError = if (submitted) validateConfirmation(password, confirmation) else null

    fun submit() {
        submitted = true
        if (passwordRequirements.isValid && validateConfirmation(password, confirmation) == null) {
            onSubmit(password)
        }
    }

    AuthScaffold(
        title = "Buat Kata\nSandi Baru",
        subtitle = "Kata sandi baru kamu harus berbeda dari kata sandi yang digunakan sebelumnya.",
        style = BubblegumHeader
    ) {
        AnimaTextField(
            value = password,
            onValueChange = { password = it },
            label = "Kata sandi baru",
            placeholder = "Buat kata sandi baru",
            error = passwordError,
            isPassword = true,
            imeAction = ImeAction.Next
        )

        PasswordRequirementChecklist(
            requirements = passwordRequirements,
            modifier = Modifier.padding(vertical = 4.dp)
        )

        AnimaTextField(
            value = confirmation,
            onValueChange = { confirmation = it },
            label = "Ulangi kata sandi baru",
            placeholder = "Ketik ulang kata sandi baru",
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

        TextButton(onClick = onBackToLogin) {
            Text("Batal dan kembali ke Masuk")
        }
    }
}

@Preview(name = "Reset Password · Light", showBackground = true, widthDp = 360, heightDp = 800)
@Composable
private fun ResetPasswordPreviewLight() {
    AnimaUnityTheme(darkTheme = false) {
        ResetPasswordScreen(onSubmit = {}, onBackToLogin = {})
    }
}
