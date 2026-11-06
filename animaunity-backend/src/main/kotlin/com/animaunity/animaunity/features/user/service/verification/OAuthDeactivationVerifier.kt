package com.animaunity.animaunity.features.user.service.verification

import com.animaunity.animaunity.features.user.dto.DeactivateAccountDto
import com.animaunity.animaunity.model.User
import org.springframework.stereotype.Component

@Component
class OAuthDeactivationVerifier : DeactivationVerifier {

    override fun supports(user: User): Boolean =
        user.password == null ||
        user.password?.startsWith("OAUTH2_") == true ||
        user.oauthProviders.isNotEmpty()

    override fun verify(user: User, dto: DeactivateAccountDto) {
        // OAuth user verified via JWT — no password needed
    }
}
