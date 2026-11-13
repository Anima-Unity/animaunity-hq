package com.example.animaunity_android_rust.ui.components

import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import com.example.animaunity_android_rust.core.designsystem.components.AnimaOtpField as CoreAnimaOtpField
import com.example.animaunity_android_rust.core.designsystem.components.OTP_LENGTH as CORE_OTP_LENGTH

// Compatibility wrappers; single source of truth lives in core.designsystem.components.AnimaOtpField.kt
const val OTP_LENGTH = CORE_OTP_LENGTH

@Composable
fun AnimaOtpField(
    value: String,
    onValueChange: (String) -> Unit,
    modifier: Modifier = Modifier,
    length: Int = OTP_LENGTH,
    isError: Boolean = false,
    onComplete: (String) -> Unit = {}
) {
    CoreAnimaOtpField(
        value = value,
        onValueChange = onValueChange,
        modifier = modifier,
        length = length,
        isError = isError,
        onComplete = onComplete
    )
}
