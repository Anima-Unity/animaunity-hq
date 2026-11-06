package com.animaunity.animaunity.service

import com.animaunity.animaunity.model.AuditLog
import com.animaunity.animaunity.repository.AuditLogRepository
import org.springframework.data.domain.Page
import org.springframework.data.domain.Pageable
import org.springframework.data.redis.core.RedisTemplate
import org.springframework.data.redis.listener.ChannelTopic
import org.springframework.stereotype.Service
import java.time.LocalDateTime
import java.util.UUID

@Service
class AuditService(
    private val auditLogRepository: AuditLogRepository,
    private val redisTemplate: RedisTemplate<String, Any>, // Inject RedisTemplate (Tugas 2)
    private val auditTopic: ChannelTopic // Inject Topic Channel dari RedisConfig (Tugas 2)
) {

    /**
     * Log an audit event
     */
    fun log(
        action: String,
        userId: UUID? = null,
        entityType: String? = null,
        entityId: String? = null,
        details: String? = null,
        ipAddress: String? = null,
        userAgent: String? = null
    ) {
        val auditLog = AuditLog(
            userId = userId,
            action = action,
            entityType = entityType,
            entityId = entityId,
            details = details,
            ipAddress = ipAddress,
            userAgent = userAgent
        )
        
        // 1. Tetap jalankan fungsi legacy untuk menyimpan ke Database
        val savedLog = auditLogRepository.save(auditLog)
        
        // 2. Kirim ke Redis Channel secara Asinkron untuk Notification Service (Enterprise EDA Pattern)
        try {
            redisTemplate.convertAndSend(auditTopic.topic, savedLog)
        } catch (e: Exception) {
            // Enterprise Best Practice: Log error broker secara internal agar jika Redis down,
            // fungsionalitas utama aplikasi/simpan database tidak ikut crash (Fault Tolerance)
            org.slf4j.LoggerFactory.getLogger(AuditService::class.java)
                .error("Failed to publish audit log to Redis event broker", e)
        }
    }

    /**
     * Log login success
     */
    fun logLogin(userId: UUID, ipAddress: String? = null, userAgent: String? = null) {
        log(action = AuditLog.ACTION_LOGIN, userId = userId, ipAddress = ipAddress, userAgent = userAgent)
    }

    /**
     * Log login failure
     */
    fun logFailedLogin(email: String, ipAddress: String? = null, reason: String? = null) {
        log(
            action = AuditLog.ACTION_FAILED_LOGIN,
            entityType = "email",
            entityId = email,
            details = reason,
            ipAddress = ipAddress
        )
    }

    /**
     * Log logout
     */
    fun logLogout(userId: UUID, ipAddress: String? = null) {
        log(action = AuditLog.ACTION_LOGOUT, userId = userId, ipAddress = ipAddress)
    }

    /**
     * Log user registration
     */
    fun logRegister(userId: UUID, email: String, ipAddress: String? = null) {
        log(
            action = AuditLog.ACTION_REGISTER,
            userId = userId,
            entityType = "email",
            entityId = email,
            ipAddress = ipAddress
        )
    }

    /**
     * Log password change
     */
    fun logPasswordChange(userId: UUID) {
        log(action = AuditLog.ACTION_PASSWORD_CHANGE, userId = userId)
    }

    /**
     * Log password reset
     */
    fun logPasswordReset(userId: UUID, email: String, ipAddress: String? = null) {
        log(
            action = AuditLog.ACTION_PASSWORD_RESET,
            userId = userId,
            entityType = "email",
            entityId = email,
            ipAddress = ipAddress
        )
    }

    /**
     * Log email verification
     */
    fun logEmailVerify(userId: UUID) {
        log(action = AuditLog.ACTION_EMAIL_VERIFY, userId = userId)
    }

    /**
     * Log MFA enable
     */
    fun logMfaEnable(userId: UUID) {
        log(action = AuditLog.ACTION_MFA_ENABLE, userId = userId)
    }

    /**
     * Log MFA disable
     */
    fun logMfaDisable(userId: UUID) {
        log(action = AuditLog.ACTION_MFA_DISABLE, userId = userId)
    }

    /**
     * Get audit logs for a user
     */
    fun getLogsForUser(userId: UUID, pageable: Pageable): Page<AuditLog> {
        return auditLogRepository.findByUserId(userId, pageable)
    }

    /**
     * Get audit logs by action
     */
    fun getLogsByAction(action: String, pageable: Pageable): Page<AuditLog> {
        return auditLogRepository.findByAction(action, pageable)
    }

    /**
     * Get all audit logs with pagination
     */
    fun getAllLogs(pageable: Pageable): Page<AuditLog> {
        return auditLogRepository.findAll(pageable)
    }
}
