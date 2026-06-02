package com.animaunity.animaunity.repository

import com.animaunity.animaunity.model.AuditLog
import org.springframework.data.domain.Page
import org.springframework.data.domain.Pageable
import org.springframework.data.jpa.repository.JpaRepository
import org.springframework.stereotype.Repository
import java.util.UUID

@Repository
interface AuditLogRepository : JpaRepository<AuditLog, UUID> {
    fun findByUserId(userId: UUID, pageable: Pageable): Page<AuditLog>
    fun findByAction(action: String, pageable: Pageable): Page<AuditLog>
    fun findByUserIdAndAction(userId: UUID, action: String, pageable: Pageable): Page<AuditLog>
}