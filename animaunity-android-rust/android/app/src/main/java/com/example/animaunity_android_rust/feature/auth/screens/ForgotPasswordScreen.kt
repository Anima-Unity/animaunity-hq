package com.example.animaunity_android_rust.feature.auth.screens

import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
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
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.animaunity_android_rust.core.designsystem.components.AnimaPrimaryButton
import com.example.animaunity_android_rust.core.designsystem.theme.RetroDarkBrown
import com.example.animaunity_android_rust.feature.auth.components.RetroAuthScaffold
import com.example.animaunity_android_rust.feature.auth.components.RetroBrandHeader
import com.example.animaunity_android_rust.feature.auth.components.RetroFieldIcon
import com.example.animaunity_android_rust.feature.auth.components.RetroPillInputField
import com.example.animaunity_android_rust.feature.auth.validation.validateEmail

@Composable
fun ForgotPasswordScreen(
    onSendCode: (email: String) -> Unit,
    onBackToLogin: () -> Unit,
    isLoading: Boolean = false,
    errorMessage: String? = null
) {
    val scheme = MaterialTheme.colorScheme
    val isDark = scheme.background.red < 0.25f
    val inkColor = if (isDark) scheme.onBackground else RetroDarkBrown

    var email by rememberSaveable { mutableStateOf("") }
    var submitted by rememberSaveable { mutableStateOf(false) }

    val emailError = if (submitted) validateEmail(email) else null

    fun submit() {
        submitted = true
        if (validateEmail(email) == null) onSendCode(email.trim())
    }

    RetroAuthScaffold(
        showBackButton = true,
        onBack = onBackToLogin,
        showBottomCornerDecorations = true
    ) {
        Spacer(modifier = Modifier.height(18.dp))

        RetroBrandHeader(inkColor = inkColor, logoSize = 48.dp, titleSize = 20)

        Spacer(modifier = Modifier.height(22.dp))

        Text(
            text = "Forgot Password?",
            fontSize = 27.sp,
            fontWeight = FontWeight.ExtraBold,
            letterSpacing = (-0.6).sp,
            color = inkColor,
            textAlign = TextAlign.Center
        )

        Spacer(modifier = Modifier.height(8.dp))

        Text(
            text = "Enter your account email and we'll send\na 6-digit code to reset your password.",
            style = MaterialTheme.typography.bodyMedium,
            color = inkColor.copy(alpha = 0.78f),
            textAlign = TextAlign.Center
        )

        Spacer(modifier = Modifier.height(24.dp))

        RetroPillInputField(
            value = email,
            onValueChange = { email = it },
            placeholder = "Email Address",
            leadingIcon = RetroFieldIcon.Mail,
            error = emailError,
            keyboardType = KeyboardType.Email,
            imeAction = ImeAction.Done,
            onImeAction = { submit() }
        )

        if (errorMessage != null) {
            Text(
                text = errorMessage,
                style = MaterialTheme.typography.bodySmall,
                color = scheme.error,
                textAlign = TextAlign.Center,
                modifier = Modifier.fillMaxWidth()
            )
        }

        Spacer(modifier = Modifier.height(18.dp))

        AnimaPrimaryButton(
            label = "Send Code",
            onClick = { submit() },
            loading = isLoading,
            showArrow = false
        )

        Spacer(modifier = Modifier.height(8.dp))

        TextButton(onClick = onBackToLogin) {
            Text("Back to Login", style = MaterialTheme.typography.labelLarge, color = inkColor.copy(alpha = 0.8f))
        }
    }
}
