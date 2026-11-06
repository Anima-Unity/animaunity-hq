package com.animaunity.animaunity.features.community.dto

import io.swagger.v3.oas.annotations.media.Schema
import java.time.LocalDateTime
import java.util.UUID

// ==========================================
// REQUEST DTOs (Dari Mobile ke Backend)
// ==========================================

@Schema(description = "Request payload to create a new community post")
data class CreatePostRequest(
    @Schema(description = "Title of the post", example = "SOP: Urban Stray Animal Evacuation")
    val title: String,
    
    @Schema(description = "Main content of the post", example = "Always maintain a calm approach...")
    val body: String,
    
    @Schema(description = "Category tag for filtering", example = "RESCUE_LOGS")
    val category: String
    
    
)

@Schema(description = "Request payload to reply to a post")
data class CreateReplyRequest(
    @Schema(description = "Reply content", example = "This is very helpful, thanks!")
    val body: String,
    
    @Schema(description = "ID of the parent reply if this is a nested reply", nullable = true)
    val parentId: UUID? = null
)

// ==========================================
// RESPONSE DTOs (Dari Backend ke Mobile)
// ==========================================

@Schema(description = "Author summary for posts and replies")
data class PostAuthorDto(
    @Schema(description = "User ID", example = "550e8400-e29b-41d4-a716-446655440000")
    val id: UUID,
    
    @Schema(description = "Username or Display Name", example = "ANIMA_HQ")
    val name: String,
    
    @Schema(description = "Avatar URL of the user", example = "https://s3.aws.com/.../avatar.jpg", nullable = true)
    val avatarUrl: String?
)

@Schema(description = "Response payload containing community post details")
data class PostResponseDto(
    @Schema(description = "Post ID")
    val id: UUID,
    
    @Schema(description = "Author information")
    val author: PostAuthorDto,
    
    @Schema(description = "Title of the post")
    val title: String,
    
    @Schema(description = "Short snippet of the body for list views")
    val bodySnippet: String,
    
    @Schema(description = "Full body content (only populated in detail views)", nullable = true)
    val body: String? = null,
    
    @Schema(description = "Category of the post")
    val category: String,
    
    @Schema(description = "Total number of views")
    val viewCount: Int,
    
    @Schema(description = "Total number of upvotes")
    val upvoteCount: Int,
    
    @Schema(description = "Total number of replies")
    val replyCount: Int,
    
    @Schema(description = "Is this post pinned to the top?")
    val isPinned: Boolean,
    
    @Schema(description = "Is this post locked from new replies?")
    val isLocked: Boolean,
    
    @Schema(description = "Creation timestamp")
    val createdAt: LocalDateTime,
    
    @Schema(description = "Has the current user upvoted this post?")
    val isUpvotedByMe: Boolean,
    
    @Schema(description = "Has the current user bookmarked this post?")
    val isBookmarkedByMe: Boolean
)

@Schema(description = "Response payload containing a reply")
data class ReplyResponseDto(
    val id: UUID,
    val author: PostAuthorDto,
    val body: String,
    val createdAt: LocalDateTime,
    
    @Schema(description = "ID of the parent reply", nullable = true)
    val parentId: UUID? = null,
    
    @Schema(description = "Name of the user being replied to", nullable = true)
    val replyToUsername: String? = null
)
