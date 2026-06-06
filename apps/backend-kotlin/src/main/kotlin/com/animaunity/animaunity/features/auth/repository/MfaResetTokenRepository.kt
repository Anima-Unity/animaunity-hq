package com.animaunity.animaunity.repository

import com.animaunity.animaunity.model.MfaResetToken
import org.springframework.data.jpa.repository.JpaRepository
import org.springframework.stereotype.Repository
import java.util.UUID

@Repository
interface MfaResetTokenRepository : JpaRepository<MfaResetToken, UUID> {
    
    // Mencari OTP di database saat user submit
    fun findByToken(token: String): MfaResetToken?
    
    // Menghapus OTP lama jika user meminta OTP baru
    fun deleteByUserId(userId: UUID)
}
