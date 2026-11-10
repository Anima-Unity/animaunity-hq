package com.example.animaunity_android_rust.ui.screens.auth

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.selection.toggleable
import androidx.compose.material3.Checkbox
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
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.unit.dp
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.text.input.KeyboardCapitalization
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.tooling.preview.Preview
import com.example.animaunity_android_rust.ui.components.AnimaGoogleButton
import com.example.animaunity_android_rust.ui.components.AnimaOrDivider
import com.example.animaunity_android_rust.ui.components.AnimaPrimaryButton
import com.example.animaunity_android_rust.ui.components.AnimaTextField
import com.example.animaunity_android_rust.ui.theme.AnimaUnityTheme

@Composable
fun RegisterScreen(
    onRegister: (name: String, email: String, password: String) -> Unit,
    onGoToLogin: () -> Unit,
    onGoogleSignIn: () -> Unit = {},
    isLoading: Boolean = false,
    errorMessage: String? = null
) {
    var name by rememberSaveable { mutableStateOf("") }
    var email by rememberSaveable { mutableStateOf("") }
    var password by rememberSaveable { mutableStateOf("") }
    var confirmation by rememberSaveable { mutableStateOf("") }
    var agreed by rememberSaveable { mutableStateOf(false) }
    var submitted by rememberSaveable { mutableStateOf(false) }

    val nameError = if (submitted) validateName(name) else null
    val emailError = if (submitted) validateEmail(email) else null
    val passwordError = if (submitted) validateNewPassword(password) else null
    val confirmError = if (submitted) validateConfirmation(password, confirmation) else null
    val termsError = submitted && !agreed

    fun submit() {
        submitted = true
        val valid = validateName(name) == null &&
            validateEmail(email) == null &&
            validateNewPassword(password) == null &&
            validateConfirmation(password, confirmation) == null &&
            agreed
        if (valid) onRegister(name.trim(), email.trim(), password)
    }

    AuthScaffold(
        title = "Buat Akun\nBaru",
        subtitle = "Gabung dengan komunitas pecinta hewan untuk berbagi, belajar, dan membuat dampak lebih besar.",
        style = BubblegumHeader
    ) {
        AnimaTextField(
            value = name,
            onValueChange = { name = it },
            label = "Nama lengkap",
            placeholder = "Nama kamu",
            error = nameError,
            capitalization = KeyboardCapitalization.Words,
            imeAction = ImeAction.Next
        )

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
            placeholder = "Buat kata sandi",
            hint = "Minimal 8 karakter.",
            error = passwordError,
            isPassword = true,
            imeAction = ImeAction.Next
        )

        AnimaTextField(
            value = confirmation,
            onValueChange = { confirmation = it },
            label = "Ulangi kata sandi",
            placeholder = "Ketik ulang kata sandi",
            error = confirmError,
            isPassword = true,
            imeAction = ImeAction.Done,
            onImeAction = { submit() }
        )

        Row(
            modifier = Modifier
                .fillMaxWidth()
                .clip(MaterialTheme.shapes.small)
                .toggleable(value = agreed, role = Role.Checkbox, onValueChange = { agreed = it }),
            verticalAlignment = Alignment.CenterVertically
        ) {
            Checkbox(checked = agreed, onCheckedChange = null)
            Text(
                text = "Saya menyetujui Ketentuan Layanan dan Kebijakan Privasi Anima Unity.",
                style = MaterialTheme.typography.bodyMedium,
                color = MaterialTheme.colorScheme.onSurface,
                modifier = Modifier.padding(end = 4.dp)
            )
        }

        if (termsError) {
            Text(
                text = "Setujui ketentuan untuk melanjutkan.",
                style = MaterialTheme.typography.bodySmall,
                color = MaterialTheme.colorScheme.error
            )
        }

        if (errorMessage != null) {
            Text(
                text = errorMessage,
                style = MaterialTheme.typography.bodyMedium,
                color = MaterialTheme.colorScheme.error
            )
        }

        AnimaPrimaryButton(
            label = "Buat Akun",
            onClick = { submit() },
            loading = isLoading
        )

        AnimaOrDivider()

        AnimaGoogleButton(
            label = "Daftar dengan Google",
            onClick = onGoogleSignIn,
            enabled = !isLoading
        )

        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.Center,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Text(
                text = "Sudah punya akun?",
                style = MaterialTheme.typography.bodyMedium,
                color = MaterialTheme.colorScheme.onSurfaceVariant
            )
            TextButton(onClick = onGoToLogin) {
                Text("Masuk", style = MaterialTheme.typography.labelLarge)
            }
        }
    }
}

@Preview(name = "Register · Light", showBackground = true, widthDp = 360, heightDp = 800)
@Composable
private fun RegisterPreviewLight() {
    AnimaUnityTheme(darkTheme = false) {
        RegisterScreen(onRegister = { _, _, _ -> }, onGoToLogin = {})
    }
}

@Preview(name = "Register · Dark", showBackground = true, widthDp = 360, heightDp = 800)
@Composable
private fun RegisterPreviewDark() {
    AnimaUnityTheme(darkTheme = true) {
        RegisterScreen(onRegister = { _, _, _ -> }, onGoToLogin = {})
    }
}
