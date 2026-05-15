package com.animaunity.animaunity.repository

import com.animaunity.animaunity.model.RefreshToken
import org.springframework.data.jpa.repository.JpaRepository
import org.springframework.data.jpa.repository.Query
import org.springframework.stereotype.Repository
import java.util.UUID

@Repository
interface RefreshTokenRepository : JpaRepository<RefreshToken, UUID> {
    fun findByToken(token: String): RefreshToken?
    fun findByUserId(userId: UUID): List<RefreshToken>
    fun deleteByUserId(userId: UUID)
    fun deleteByExpiresAtBefore(expiresAt: java.time.LocalDateTime)
    
    @Query("SELECT COUNT(rt) FROM RefreshToken rt WHERE rt.userId = :userId AND rt.revoked = false AND rt.expiresAt > CURRENT_TIMESTAMP")
    fun countActiveTokensByUserId(userId: UUID): Int
}