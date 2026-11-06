package com.animaunity.animaunity.features.notification.repository

import com.animaunity.animaunity.features.notification.model.Notification
import org.springframework.data.jpa.repository.JpaRepository
import org.springframework.stereotype.Repository
import java.util.UUID

@Repository
interface NotificationRepository : JpaRepository<Notification, UUID> {
    // Untuk mengambil daftar notif user, diurutkan dari yang terbaru
    fun findByRecipientIdOrderByCreatedAtDesc(recipientId: UUID): List<Notification>
    
    // Untuk menghitung badge merah (notifikasi belum dibaca)
    fun countByRecipientIdAndIsReadFalse(recipientId: UUID): Long
}
