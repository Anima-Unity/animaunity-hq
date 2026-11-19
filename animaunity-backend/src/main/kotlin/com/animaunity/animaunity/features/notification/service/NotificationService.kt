package com.animaunity.animaunity.features.notification.service

import com.animaunity.animaunity.features.community.model.Post
import com.animaunity.animaunity.features.community.model.Reply
import com.animaunity.animaunity.features.notification.dto.NotificationResponseDto
import com.animaunity.animaunity.features.notification.model.Notification
import com.animaunity.animaunity.features.notification.repository.NotificationRepository
import com.animaunity.animaunity.features.pet.model.PetMedicalRecord
import com.animaunity.animaunity.features.vet.model.Appointment
import com.animaunity.animaunity.features.vet.model.VetClinic
import com.animaunity.animaunity.model.User
import org.springframework.messaging.simp.SimpMessagingTemplate
import org.springframework.stereotype.Service
import org.springframework.transaction.annotation.Transactional
import java.time.LocalDateTime
import java.util.UUID

@Service
@Transactional
class NotificationService(
    private val notificationRepository: NotificationRepository,
    private val messagingTemplate: SimpMessagingTemplate
) {

    @Transactional(readOnly = true)
    fun getNotificationsForUser(userId: UUID): List<NotificationResponseDto> {
        return notificationRepository.findByRecipientIdOrderByCreatedAtDesc(userId)
            .map { notif -> mapToDto(notif) }
    }

    fun sendNotification(
        recipient: User,
        actor: User,
        type: String,
        message: String,
        post: Post? = null,
        reply: Reply? = null,
        appointment: Appointment? = null,
        clinic: VetClinic? = null,
        medicalRecord: PetMedicalRecord? = null
    ): Notification {
        val notif = Notification(
            recipient = recipient,
            actor = actor,
            type = type,
            message = message,
            post = post,
            reply = reply,
            appointment = appointment,
            clinic = clinic,
            medicalRecord = medicalRecord,
            isRead = false,
            createdAt = LocalDateTime.now()
        )
        val savedNotif = notificationRepository.save(notif)

        // Broadcast real-time event ke subscriber STOMP
        recipient.id?.let { recipientId ->
            val dto = mapToDto(savedNotif)
            messagingTemplate.convertAndSend("/topic/notifications/$recipientId", dto)
        }

        return savedNotif
    }

    private fun mapToDto(notif: Notification): NotificationResponseDto {
        return NotificationResponseDto(
            id = notif.id ?: UUID.randomUUID(),
            actorName = notif.actor?.name ?: "Sistem",
            actorAvatarUrl = notif.actor?.let { it.avatarUrl ?: it.profilePhotoPath },
            postId = notif.post?.id,
            replyId = notif.reply?.id,
            appointmentId = notif.appointment?.id,
            clinicId = notif.clinic?.id,
            medicalRecordId = notif.medicalRecord?.id,
            petId = notif.medicalRecord?.pet?.id ?: notif.appointment?.pet?.id,
            type = notif.type,
            message = notif.message,
            isRead = notif.isRead,
            createdAt = notif.createdAt
        )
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

    fun deleteNotification(notifId: UUID, userId: UUID) {
        val notif = notificationRepository.findById(notifId)
            .orElseThrow { NoSuchElementException("Notifikasi tidak ditemukan") }

        if (notif.recipient?.id != userId) {
            throw IllegalAccessException("Notifikasi ini bukan milik Anda")
        }

        notificationRepository.delete(notif)
    }

    fun getCurrentTimestamp(): String = LocalDateTime.now().toString()
}
