package com.animaunity.animaunity.features.user.service.verification

import com.animaunity.animaunity.model.User
import com.animaunity.animaunity.features.user.dto.DeactivateAccountDto

interface DeactivationVerifier {
    fun supports(user: User): Boolean
    fun verify(user: User, dto: DeactivateAccountDto)
}