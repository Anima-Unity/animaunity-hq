package com.animaunity.animaunity.repository

import com.animaunity.animaunity.model.MfaToken
import org.springframework.data.jpa.repository.JpaRepository
import org.springframework.stereotype.Repository
import java.util.UUID

@Repository
interface MfaTokenRepository : JpaRepository<MfaToken, UUID> {
    fun findByUserId(userId: UUID): MfaToken?
    fun deleteByUserId(userId: UUID)
}