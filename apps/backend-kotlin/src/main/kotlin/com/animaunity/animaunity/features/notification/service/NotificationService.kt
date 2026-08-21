package com.animaunity.animaunity.features.notification.service

import com.animaunity.animaunity.features.notification.dto.NotificationResponseDto
import com.animaunity.animaunity.features.notification.repository.NotificationRepository
import org.springframework.stereotype.Service
import java.time.LocalDateTime
import java.util.UUID

@Service
class NotificationService(
    private val notificationRepository: NotificationRepository
) {

    fun getNotificationsForUser(userId: UUID): List<NotificationResponseDto> {
        return notificationRepository.findByRecipientIdOrderByCreatedAtDesc(userId)
            .map { notif ->
                NotificationResponseDto(
                    id = notif.id!!,
                    actorName = notif.actor?.name ?: "Sistem",
                    actorAvatarUrl = notif.actor?.avatarUrl,
                    postId = notif.post?.id!!,
                    type = notif.type,
                    message = notif.message,
                    isRead = notif.isRead,
                    createdAt = notif.createdAt
                )
            }
    }

    fun markAsRead(notifId: UUID, userId: UUID) {
        val notif = notificationRepository.findById(notifId)
            .orElseThrow { NoSuchElementException("Notifikasi tidak ditemukan") }
        if (notif.recipient?.id != userId) {
            throw IllegalAccessException("Notifikasi ini bukan milik Anda")
        }
        notif.isRead = true
        notificationRepository.save(notif)
    }

    fun markAllAsRead(userId: UUID) {
        val unread = notificationRepository.findByRecipientIdOrderByCreatedAtDesc(userId)
            .filter { !it.isRead }
        unread.forEach { it.isRead = true }
        notificationRepository.saveAll(unread)
    }

    // ✅ FITUR BARU: Menghapus notifikasi berdasarkan ID
    fun deleteNotification(notifId: UUID, userId: UUID) {
        val notif = notificationRepository.findById(notifId)
            .orElseThrow { NoSuchElementException("Notifikasi tidak ditemukan") }
            
        // Validasi kepemilikan agar user tidak bisa menghapus notifikasi orang lain
        if (notif.recipient?.id != userId) {
            throw IllegalAccessException("Notifikasi ini bukan milik Anda")
        }
        
        notificationRepository.delete(notif)
    }

    fun getCurrentTimestamp(): String = LocalDateTime.now().toString()
}
