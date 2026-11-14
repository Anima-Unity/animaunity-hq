package com.example.animaunity_android_rust.feature.auth.validation

private val EmailRegex = Regex("^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$")

data class PasswordRequirements(
    val hasMinLength: Boolean,
    val hasUppercase: Boolean,
    val hasDigit: Boolean,
    val hasSpecialChar: Boolean
) {
    val isValid: Boolean get() = hasMinLength && hasUppercase && hasDigit && hasSpecialChar
}

fun checkPasswordRequirements(value: String): PasswordRequirements {
    return PasswordRequirements(
        hasMinLength = value.length >= 8,
        hasUppercase = value.any { it.isUpperCase() },
        hasDigit = value.any { it.isDigit() },
        hasSpecialChar = value.any { !it.isLetterOrDigit() }
    )
}

internal fun validateName(value: String): String? = when {
    value.isBlank() -> "Nama tidak boleh kosong."
    value.trim().length < 2 -> "Nama terlalu pendek."
    else -> null
}

internal fun validateEmail(value: String): String? = when {
    value.isBlank() -> "Email tidak boleh kosong."
    !EmailRegex.matches(value.trim()) -> "Format email belum benar."
    else -> null
}

internal fun validateLoginPassword(value: String): String? =
    if (value.isEmpty()) "Kata sandi tidak boleh kosong." else null

internal fun validateNewPassword(value: String): String? {
    if (value.isEmpty()) return "Kata sandi tidak boleh kosong."
    val reqs = checkPasswordRequirements(value)
    return if (reqs.isValid) null else "Kata sandi belum memenuhi seluruh kriteria keamanan."
}

internal fun validateConfirmation(password: String, confirmation: String): String? = when {
    confirmation.isEmpty() -> "Ulangi kata sandi kamu."
    confirmation != password -> "Kata sandi tidak sama."
    else -> null
}
