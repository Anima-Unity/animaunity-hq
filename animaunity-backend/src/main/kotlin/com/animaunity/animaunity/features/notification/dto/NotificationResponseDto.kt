package com.animaunity.animaunity.features.notification.dto
import com.fasterxml.jackson.annotation.JsonInclude
import java.time.LocalDateTime
import java.util.UUID

@JsonInclude(JsonInclude.Include.NON_NULL)
data class NotificationResponseDto(
    val id: UUID,
    val actorName: String,
    val actorAvatarUrl: String?,
    val postId: UUID? = null,
    val replyId: UUID? = null,
    val appointmentId: UUID? = null,
    val clinicId: UUID? = null,
    val medicalRecordId: UUID? = null,
    val petId: UUID? = null,
    val type: String,
    val message: String,
    val isRead: Boolean,
    val createdAt: LocalDateTime
)
