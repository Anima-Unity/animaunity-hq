package com.example.animaunity_android_rust.ui.screens.auth

private val EmailRegex = Regex("^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$")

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

internal fun validateNewPassword(value: String): String? = when {
    value.isEmpty() -> "Kata sandi tidak boleh kosong."
    value.length < 8 -> "Minimal 8 karakter."
    else -> null
}

internal fun validateConfirmation(password: String, confirmation: String): String? = when {
    confirmation.isEmpty() -> "Ulangi kata sandi kamu."
    confirmation != password -> "Kata sandi tidak sama."
    else -> null
}
