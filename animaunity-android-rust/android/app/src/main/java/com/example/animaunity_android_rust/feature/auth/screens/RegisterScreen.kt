package com.example.animaunity_android_rust.feature.auth.screens

import com.example.animaunity_android_rust.feature.auth.components.*
import com.example.animaunity_android_rust.feature.auth.validation.*

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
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
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.text.input.KeyboardCapitalization
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.tooling.preview.Preview
import androidx.compose.ui.unit.dp
import com.example.animaunity_android_rust.core.designsystem.components.AnimaGoogleButton
import com.example.animaunity_android_rust.core.designsystem.components.AnimaOrDivider
import com.example.animaunity_android_rust.core.designsystem.components.AnimaPrimaryButton
import com.example.animaunity_android_rust.core.designsystem.components.AnimaTextField
import com.example.animaunity_android_rust.core.designsystem.theme.AnimaUnityTheme

@Composable
fun RegisterScreen(
    onRegister: (name: String, email: String, password: String) -> Unit,
    onGoToLogin: () -> Unit,
    onResendVerification: (email: String) -> Unit = {},
    onGoogleSignIn: () -> Unit = {},
    isLoading: Boolean = false,
    errorMessage: String? = null
) {
    var name by rememberSaveable { mutableStateOf("") }
    var email by rememberSaveable { mutableStateOf("") }
    var password by rememberSaveable { mutableStateOf("") }
    var confirmation by rememberSaveable { mutableStateOf("") }
    var agreed by rememberSaveable { mutableStateOf(false) }
    var submitted by rememberSaveable { mutableStateOf("false") }

    val passwordRequirements = checkPasswordRequirements(password)

    val isSubmitted = submitted == "true"
    val nameError = if (isSubmitted) validateName(name) else null
    val emailError = if (isSubmitted) validateEmail(email) else null
    val passwordError = if (isSubmitted) validateNewPassword(password) else null
    val confirmError = if (isSubmitted) validateConfirmation(password, confirmation) else null
    val termsError = isSubmitted && !agreed

    fun submit() {
        submitted = "true"
        val valid = validateName(name) == null &&
            validateEmail(email) == null &&
            passwordRequirements.isValid &&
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
            Column(
                modifier = Modifier.fillMaxWidth(),
                horizontalAlignment = Alignment.CenterHorizontally
            ) {
                Text(
                    text = errorMessage,
                    style = MaterialTheme.typography.bodyMedium,
                    color = MaterialTheme.colorScheme.error,
                    textAlign = TextAlign.Center
                )
                if (errorMessage.contains("terdaftar", ignoreCase = true) || errorMessage.contains("registered", ignoreCase = true) || errorMessage.contains("exists", ignoreCase = true)) {
                    TextButton(onClick = { onResendVerification(email.trim()) }) {
                        Text("Kirim Ulang Email Verifikasi", style = MaterialTheme.typography.labelLarge)
                    }
                }
            }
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

@Composable
fun PasswordRequirementChecklist(
    requirements: PasswordRequirements,
    modifier: Modifier = Modifier
) {
    Column(
        modifier = modifier.fillMaxWidth(),
        verticalArrangement = Arrangement.spacedBy(4.dp)
    ) {
        RequirementItem(text = "Minimal 8 karakter", satisfied = requirements.hasMinLength)
        RequirementItem(text = "Minimal 1 huruf besar (A-Z)", satisfied = requirements.hasUppercase)
        RequirementItem(text = "Minimal 1 angka (0-9)", satisfied = requirements.hasDigit)
        RequirementItem(text = "Minimal 1 karakter spesial (!@#$%^&*)", satisfied = requirements.hasSpecialChar)
    }
}

@Composable
private fun RequirementItem(text: String, satisfied: Boolean) {
    val activeColor = Color(0xFF2E7D32)
    val inactiveColor = MaterialTheme.colorScheme.onSurfaceVariant.copy(alpha = 0.6f)

    Row(
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.spacedBy(6.dp)
    ) {
        Text(
            text = if (satisfied) "✓" else "•",
            style = MaterialTheme.typography.bodyMedium,
            fontWeight = FontWeight.Bold,
            color = if (satisfied) activeColor else inactiveColor
        )
        Text(
            text = text,
            style = MaterialTheme.typography.bodySmall,
            color = if (satisfied) activeColor else inactiveColor
        )
    }
}

@Preview(name = "Register · Light", showBackground = true, widthDp = 360, heightDp = 800)
@Composable
private fun RegisterPreviewLight() {
    AnimaUnityTheme(darkTheme = false) {
        RegisterScreen(onRegister = { _, _, _ -> }, onGoToLogin = {})
    }
}
