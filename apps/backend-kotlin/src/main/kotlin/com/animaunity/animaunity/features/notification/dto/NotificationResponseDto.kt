package com.animaunity.animaunity.features.notification.dto

import java.time.LocalDateTime
import java.util.UUID

data class NotificationResponseDto(
    val id: UUID,
    val actorName: String,
    val actorAvatarUrl: String?,
    val postId: UUID,
    val replyId: UUID? = null,
    val type: String,
    val message: String,
    val isRead: Boolean,
    val createdAt: LocalDateTime
)