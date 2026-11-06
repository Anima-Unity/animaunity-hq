package com.animaunity.animaunity.repository

import com.animaunity.animaunity.model.EmailVerificationToken
import org.springframework.data.jpa.repository.JpaRepository
import org.springframework.stereotype.Repository
import java.util.UUID
import org.springframework.data.jpa.repository.Modifying
import org.springframework.transaction.annotation.Transactional

@Repository
interface EmailVerificationTokenRepository : JpaRepository<EmailVerificationToken, UUID> {
    fun findByToken(token: String): EmailVerificationToken?
    fun findByUserId(userId: UUID): EmailVerificationToken?
    
    @Modifying
    @Transactional
    fun deleteByUserId(userId: UUID)
}