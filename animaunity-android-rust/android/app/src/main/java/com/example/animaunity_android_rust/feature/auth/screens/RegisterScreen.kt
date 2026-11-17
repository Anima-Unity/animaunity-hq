package com.example.animaunity_android_rust.feature.auth.screens

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.selection.toggleable
import androidx.compose.material3.Checkbox
import androidx.compose.material3.CheckboxDefaults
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
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.SpanStyle
import androidx.compose.ui.text.buildAnnotatedString
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.text.input.KeyboardCapitalization
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextDecoration
import androidx.compose.ui.text.withStyle
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.animaunity_android_rust.core.designsystem.components.AnimaPrimaryButton
import com.example.animaunity_android_rust.core.designsystem.theme.RetroDarkBrown
import com.example.animaunity_android_rust.core.designsystem.theme.RetroOrange
import com.example.animaunity_android_rust.core.designsystem.theme.RetroYellow
import com.example.animaunity_android_rust.feature.auth.components.RetroAuthScaffold
import com.example.animaunity_android_rust.feature.auth.components.RetroBrandHeader
import com.example.animaunity_android_rust.feature.auth.components.RetroFieldIcon
import com.example.animaunity_android_rust.feature.auth.components.RetroGooglePillButton
import com.example.animaunity_android_rust.feature.auth.components.RetroOrContinueWithDivider
import com.example.animaunity_android_rust.feature.auth.components.RetroPillInputField
import com.example.animaunity_android_rust.feature.auth.validation.PasswordRequirements
import com.example.animaunity_android_rust.feature.auth.validation.checkPasswordRequirements
import com.example.animaunity_android_rust.feature.auth.validation.validateConfirmation
import com.example.animaunity_android_rust.feature.auth.validation.validateEmail
import com.example.animaunity_android_rust.feature.auth.validation.validateName
import com.example.animaunity_android_rust.feature.auth.validation.validateNewPassword
import com.example.animaunity_android_rust.feature.onboarding.drawRetroDaisy

@Composable
fun RegisterScreen(
    onRegister: (name: String, email: String, password: String) -> Unit,
    onGoToLogin: () -> Unit,
    onResendVerification: (email: String) -> Unit = {},
    onGoogleSignIn: () -> Unit = {},
    isLoading: Boolean = false,
    errorMessage: String? = null
) {
    val scheme = MaterialTheme.colorScheme
    val isDark = scheme.background.red < 0.25f
    val inkColor = if (isDark) scheme.onBackground else RetroDarkBrown

    var name by rememberSaveable { mutableStateOf("") }
    var email by rememberSaveable { mutableStateOf("") }
    var password by rememberSaveable { mutableStateOf("") }
    var confirmation by rememberSaveable { mutableStateOf("") }
    var agreed by rememberSaveable { mutableStateOf(false) }
    var submitted by rememberSaveable { mutableStateOf(false) }

    val passwordRequirements = checkPasswordRequirements(password)
    val nameError = if (submitted) validateName(name) else null
    val emailError = if (submitted) validateEmail(email) else null
    val passwordError = if (submitted) validateNewPassword(password) else null
    val confirmError = if (submitted) validateConfirmation(password, confirmation) else null
    val termsError = submitted && !agreed

    fun submit() {
        submitted = true
        val valid = validateName(name) == null &&
            validateEmail(email) == null &&
            passwordRequirements.isValid &&
            validateConfirmation(password, confirmation) == null &&
            agreed
        if (valid) onRegister(name.trim(), email.trim(), password)
    }

    RetroAuthScaffold(
        showBackButton = true,
        onBack = onGoToLogin,
        showBottomCornerDecorations = true,
        topRightOverlay = {
            Canvas(modifier = Modifier.size(34.dp)) {
                drawRetroDaisy(Offset(size.width * 0.5f, size.height * 0.5f), 14.dp.toPx(), RetroOrange, RetroYellow, inkColor)
            }
        }
    ) {
        Spacer(modifier = Modifier.height(6.dp))

        RetroBrandHeader(
            inkColor = inkColor,
            logoSize = 44.dp,
            titleSize = 18
        )

        Spacer(modifier = Modifier.height(10.dp))

        Text(
            text = "Create Account",
            fontSize = 27.sp,
            fontWeight = FontWeight.ExtraBold,
            letterSpacing = (-0.6).sp,
            color = inkColor,
            textAlign = TextAlign.Center
        )

        Spacer(modifier = Modifier.height(4.dp))

        Text(
            text = "Join us in making a kinder world\nfor animals.",
            style = MaterialTheme.typography.bodyMedium,
            lineHeight = 19.sp,
            color = inkColor.copy(alpha = 0.78f),
            textAlign = TextAlign.Center
        )

        Spacer(modifier = Modifier.height(14.dp))

        Column(
            modifier = Modifier.fillMaxWidth(),
            verticalArrangement = Arrangement.spacedBy(10.dp)
        ) {
            RetroPillInputField(
                value = name,
                onValueChange = { name = it },
                placeholder = "Full Name",
                leadingIcon = RetroFieldIcon.User,
                error = nameError,
                capitalization = KeyboardCapitalization.Words,
                imeAction = ImeAction.Next
            )

            RetroPillInputField(
                value = email,
                onValueChange = { email = it },
                placeholder = "Email Address",
                leadingIcon = RetroFieldIcon.Mail,
                error = emailError,
                keyboardType = KeyboardType.Email,
                imeAction = ImeAction.Next
            )

            RetroPillInputField(
                value = password,
                onValueChange = { password = it },
                placeholder = "Password",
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
                placeholder = "Confirm Password",
                leadingIcon = RetroFieldIcon.Lock,
                error = confirmError,
                isPassword = true,
                imeAction = ImeAction.Done,
                onImeAction = { submit() }
            )
        }

        Row(
            modifier = Modifier
                .fillMaxWidth()
                .padding(top = 6.dp)
                .clip(MaterialTheme.shapes.small)
                .toggleable(value = agreed, role = Role.Checkbox, onValueChange = { agreed = it }),
            verticalAlignment = Alignment.CenterVertically
        ) {
            Checkbox(
                checked = agreed,
                onCheckedChange = null,
                colors = CheckboxDefaults.colors(
                    checkedColor = RetroOrange,
                    uncheckedColor = inkColor.copy(alpha = 0.45f)
                )
            )
            Text(
                text = buildAnnotatedString {
                    withStyle(SpanStyle(color = inkColor.copy(alpha = 0.85f))) {
                        append("I agree to the ")
                    }
                    withStyle(SpanStyle(color = RetroOrange, fontWeight = FontWeight.SemiBold, textDecoration = TextDecoration.Underline)) {
                        append("Terms of Service")
                    }
                    withStyle(SpanStyle(color = inkColor.copy(alpha = 0.85f))) {
                        append(" and ")
                    }
                    withStyle(SpanStyle(color = RetroOrange, fontWeight = FontWeight.SemiBold, textDecoration = TextDecoration.Underline)) {
                        append("Privacy Policy")
                    }
                },
                style = MaterialTheme.typography.bodySmall,
                lineHeight = 16.sp
            )
        }

        if (termsError) {
            Text(
                text = "Please agree to the Terms of Service and Privacy Policy.",
                style = MaterialTheme.typography.bodySmall,
                color = scheme.error,
                modifier = Modifier.fillMaxWidth().padding(start = 12.dp)
            )
        }

        if (errorMessage != null) {
            Column(
                modifier = Modifier.fillMaxWidth().padding(top = 4.dp),
                horizontalAlignment = Alignment.CenterHorizontally
            ) {
                Text(
                    text = errorMessage,
                    style = MaterialTheme.typography.bodySmall,
                    color = scheme.error,
                    textAlign = TextAlign.Center
                )
                if (errorMessage.contains("terdaftar", ignoreCase = true) ||
                    errorMessage.contains("registered", ignoreCase = true) ||
                    errorMessage.contains("exists", ignoreCase = true)
                ) {
                    TextButton(onClick = { onResendVerification(email.trim()) }) {
                        Text(
                            text = "Resend Verification Email",
                            style = MaterialTheme.typography.labelLarge,
                            color = RetroOrange
                        )
                    }
                }
            }
        }

        Spacer(modifier = Modifier.height(8.dp))

        AnimaPrimaryButton(
            label = "Register",
            onClick = { submit() },
            loading = isLoading,
            showArrow = false
        )

        Spacer(modifier = Modifier.height(8.dp))

        RetroOrContinueWithDivider()

        Spacer(modifier = Modifier.height(8.dp))

        RetroGooglePillButton(
            label = "Continue with Google",
            onClick = onGoogleSignIn,
            enabled = !isLoading
        )

        Spacer(modifier = Modifier.height(6.dp))

        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.Center,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Text(
                text = "Already have an account?",
                style = MaterialTheme.typography.bodySmall,
                color = inkColor.copy(alpha = 0.78f)
            )
            TextButton(onClick = onGoToLogin) {
                Text(
                    text = "Login",
                    style = MaterialTheme.typography.labelLarge,
                    fontWeight = FontWeight.Bold,
                    color = RetroOrange
                )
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
        verticalArrangement = Arrangement.spacedBy(2.dp)
    ) {
        RequirementItem(text = "At least 8 characters", satisfied = requirements.hasMinLength)
        RequirementItem(text = "At least 1 uppercase letter (A-Z)", satisfied = requirements.hasUppercase)
        RequirementItem(text = "At least 1 number (0-9)", satisfied = requirements.hasDigit)
        RequirementItem(text = "At least 1 special character (!@#$%^&*)", satisfied = requirements.hasSpecialChar)
    }
}

@Composable
private fun RequirementItem(text: String, satisfied: Boolean) {
    val activeColor = Color(0xFF2E7D32)
    val inactiveColor = MaterialTheme.colorScheme.onSurfaceVariant.copy(alpha = 0.65f)

    Row(
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.spacedBy(6.dp)
    ) {
        Text(
            text = if (satisfied) "✓" else "•",
            style = MaterialTheme.typography.bodySmall,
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
