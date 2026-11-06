package com.animaunity.animaunity.features.user.service.verification

import com.animaunity.animaunity.features.user.dto.DeactivateAccountDto
import com.animaunity.animaunity.model.User
import org.springframework.security.authentication.BadCredentialsException
import org.springframework.security.crypto.password.PasswordEncoder
import org.springframework.stereotype.Component

@Component
class PasswordDeactivationVerifier(
    private val passwordEncoder: PasswordEncoder
) : DeactivationVerifier {

    override fun supports(user: User): Boolean =
        user.oauthProviders.isEmpty() &&
        user.password != null &&
        user.password?.startsWith("OAUTH2_") == false

    override fun verify(user: User, dto: DeactivateAccountDto) {
        val password = dto.password
            ?: throw IllegalArgumentException("Password is required")

        if (!passwordEncoder.matches(password, user.password)) {
            throw BadCredentialsException("Invalid password")
        }
    }
}
