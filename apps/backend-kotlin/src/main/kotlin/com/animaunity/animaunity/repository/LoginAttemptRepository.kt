package com.animaunity.animaunity.repository

import com.animaunity.animaunity.model.LoginAttempt
import org.springframework.data.jpa.repository.JpaRepository
import org.springframework.data.jpa.repository.Query
import org.springframework.stereotype.Repository
import java.time.LocalDateTime
import java.util.UUID

@Repository
interface LoginAttemptRepository : JpaRepository<LoginAttempt, UUID> {
    
    fun findByUserId(userId: UUID): List<LoginAttempt>
    
    @Query("SELECT COUNT(la) FROM LoginAttempt la WHERE la.userId = :userId AND la.success = false AND la.attemptedAt > :since")
    fun countFailedAttemptsSince(userId: UUID, since: LocalDateTime): Int
    
    fun deleteByAttemptedAtBefore(before: LocalDateTime)
}