package com.example.animaunity_android_rust.ui.components

import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.text.input.KeyboardCapitalization
import androidx.compose.ui.text.input.KeyboardType
import com.example.animaunity_android_rust.core.designsystem.components.AnimaTextField as CoreAnimaTextField

// Compatibility wrapper; single source of truth lives in core.designsystem.components.AnimaTextField.kt
@Composable
fun AnimaTextField(
    value: String,
    onValueChange: (String) -> Unit,
    label: String,
    modifier: Modifier = Modifier,
    placeholder: String? = null,
    hint: String? = null,
    error: String? = null,
    keyboardType: KeyboardType = KeyboardType.Text,
    capitalization: KeyboardCapitalization = KeyboardCapitalization.None,
    imeAction: ImeAction = ImeAction.Next,
    onImeAction: () -> Unit = {},
    isPassword: Boolean = false,
    enabled: Boolean = true
) {
    CoreAnimaTextField(
        value = value,
        onValueChange = onValueChange,
        label = label,
        modifier = modifier,
        placeholder = placeholder,
        hint = hint,
        error = error,
        keyboardType = keyboardType,
        capitalization = capitalization,
        imeAction = imeAction,
        onImeAction = onImeAction,
        isPassword = isPassword,
        enabled = enabled
    )
}
