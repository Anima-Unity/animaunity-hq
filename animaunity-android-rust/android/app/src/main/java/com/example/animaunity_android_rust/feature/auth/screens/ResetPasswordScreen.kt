package com.example.animaunity_android_rust.feature.auth.screens

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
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
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.animaunity_android_rust.core.designsystem.components.AnimaPrimaryButton
import com.example.animaunity_android_rust.core.designsystem.theme.RetroDarkBrown
import com.example.animaunity_android_rust.feature.auth.components.RetroAuthScaffold
import com.example.animaunity_android_rust.feature.auth.components.RetroBrandHeader
import com.example.animaunity_android_rust.feature.auth.components.RetroFieldIcon
import com.example.animaunity_android_rust.feature.auth.components.RetroPillInputField
import com.example.animaunity_android_rust.feature.auth.validation.checkPasswordRequirements
import com.example.animaunity_android_rust.feature.auth.validation.validateConfirmation
import com.example.animaunity_android_rust.feature.auth.validation.validateNewPassword

@Composable
fun ResetPasswordScreen(
    onSubmit: (newPassword: String) -> Unit,
    onBackToLogin: () -> Unit,
    isLoading: Boolean = false,
    errorMessage: String? = null
) {
    val scheme = MaterialTheme.colorScheme
    val isDark = scheme.background.red < 0.25f
    val inkColor = if (isDark) scheme.onBackground else RetroDarkBrown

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

    RetroAuthScaffold(
        showBackButton = true,
        onBack = onBackToLogin,
        showBottomCornerDecorations = true
    ) {
        Spacer(modifier = Modifier.height(18.dp))

        RetroBrandHeader(inkColor = inkColor, logoSize = 48.dp, titleSize = 20)

        Spacer(modifier = Modifier.height(20.dp))

        Text(
            text = "Create New\nPassword",
            fontSize = 27.sp,
            lineHeight = 31.sp,
            fontWeight = FontWeight.ExtraBold,
            letterSpacing = (-0.6).sp,
            color = inkColor,
            textAlign = TextAlign.Center
        )

        Spacer(modifier = Modifier.height(8.dp))

        Text(
            text = "Your new password must be different from\nyour previously used password.",
            style = MaterialTheme.typography.bodyMedium,
            color = inkColor.copy(alpha = 0.78f),
            textAlign = TextAlign.Center
        )

        Spacer(modifier = Modifier.height(20.dp))

        Column(
            modifier = Modifier.fillMaxWidth(),
            verticalArrangement = Arrangement.spacedBy(12.dp)
        ) {
            RetroPillInputField(
                value = password,
                onValueChange = { password = it },
                placeholder = "New Password",
                leadingIcon = RetroFieldIcon.Lock,
                error = passwordError,
                isPassword = true,
                imeAction = ImeAction.Next
            )

            if (password.isNotEmpty() && !passwordRequirements.isValid) {
                PasswordRequirementChecklist(
                    requirements = passwordRequirements,
                    modifier = Modifier.padding(horizontal = 12.dp)
                )
            }

            RetroPillInputField(
                value = confirmation,
                onValueChange = { confirmation = it },
                placeholder = "Confirm New Password",
                leadingIcon = RetroFieldIcon.Lock,
                error = confirmError,
                isPassword = true,
                imeAction = ImeAction.Done,
                onImeAction = { submit() }
            )
        }

        if (errorMessage != null) {
            Text(
                text = errorMessage,
                style = MaterialTheme.typography.bodySmall,
                color = scheme.error,
                textAlign = TextAlign.Center,
                modifier = Modifier.fillMaxWidth().padding(top = 8.dp)
            )
        }

        Spacer(modifier = Modifier.height(18.dp))

        AnimaPrimaryButton(
            label = "Save Password",
            onClick = { submit() },
            loading = isLoading,
            showArrow = false
        )

        Spacer(modifier = Modifier.height(8.dp))

        TextButton(onClick = onBackToLogin) {
            Text("Cancel and back to Login", style = MaterialTheme.typography.labelLarge, color = inkColor.copy(alpha = 0.8f))
        }
    }
}
