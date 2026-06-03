package com.animaunity.animaunity.repository

import com.animaunity.animaunity.model.UserOAuthProvider
import org.springframework.data.jpa.repository.JpaRepository
import java.util.UUID

interface UserOAuthProviderRepository : JpaRepository<UserOAuthProvider, UUID> {
    
    fun findByUserId(userId: UUID): List<UserOAuthProvider>
    
    fun findByProviderAndProviderUserId(
        provider: String,
        providerUserId: String
    ): UserOAuthProvider?
    
    fun existsByUserIdAndProvider(userId: UUID, provider: String): Boolean
    
    fun deleteByUserIdAndProvider(userId: UUID, provider: String)
}