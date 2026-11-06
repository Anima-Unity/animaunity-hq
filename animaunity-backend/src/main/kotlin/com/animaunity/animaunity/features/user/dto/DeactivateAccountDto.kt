package com.animaunity.animaunity.features.user.dto

data class DeactivateAccountDto(
    val password: String? = null,
    val reason: String? = null
)