package com.animaunity.animaunity.features.community.controller

import com.animaunity.animaunity.features.community.dto.CreatePostRequest
import com.animaunity.animaunity.features.community.dto.CreateReplyRequest
import com.animaunity.animaunity.features.community.dto.PostResponseDto
import com.animaunity.animaunity.features.community.dto.ReplyResponseDto
import com.animaunity.animaunity.features.community.service.CommunityService
import io.swagger.v3.oas.annotations.Operation
import io.swagger.v3.oas.annotations.responses.ApiResponse
import io.swagger.v3.oas.annotations.responses.ApiResponses
import io.swagger.v3.oas.annotations.security.SecurityRequirement
import io.swagger.v3.oas.annotations.tags.Tag
import org.springframework.data.domain.Page
import org.springframework.data.domain.PageRequest
import org.springframework.http.ResponseEntity
import org.springframework.security.core.context.SecurityContextHolder
import org.springframework.web.bind.annotation.*
import java.util.UUID

@RestController
@RequestMapping("/api/v1/community")
@Tag(name = "Community Forum", description = "Endpoints for managing community posts, upvotes, and bookmarks")
class CommunityController(
    private val communityService: CommunityService
) {

    /**
     * Helper untuk mengambil UUID user dari token JWT yang sedang aktif
     */
    private fun resolveUserId(): UUID {
        val auth = SecurityContextHolder.getContext().authentication
        if (auth == null || !auth.isAuthenticated || auth.principal == "anonymousUser") {
            throw IllegalStateException("Unauthorized")
        }

        return UUID.fromString(auth.name)
    }

    @Operation(
        summary = "Get community posts",
        description = "Retrieve a paginated list of active posts, optionally filtered by category. Pinned posts always appear first."
    )
    @ApiResponses(
        value = [
            ApiResponse(responseCode = "200", description = "Successfully retrieved posts")
        ]
    )
    @GetMapping("/posts")
    fun getPosts(
        @RequestParam(required = false) category: String?,
        @RequestParam(defaultValue = "0") page: Int,
        @RequestParam(defaultValue = "10") size: Int
    ): ResponseEntity<Page<PostResponseDto>> {
        val currentUserId = try {
            resolveUserId()
        } catch (e: Exception) {
            null
        }

        val pageable = PageRequest.of(page, size)
        val posts = communityService.getPosts(currentUserId, category, pageable)
        return ResponseEntity.ok(posts)
    }

    @Operation(summary = "Create a new post", description = "Create a new discussion or announcement in the forum")
    @ApiResponses(
        value = [
            ApiResponse(responseCode = "200", description = "Post successfully created"),
            ApiResponse(responseCode = "401", description = "Unauthorized - Must be logged in")
        ]
    )
    @SecurityRequirement(name = "Bearer Authentication")
    @PostMapping("/posts")
    fun createPost(@RequestBody request: CreatePostRequest): ResponseEntity<PostResponseDto> {
        val userId = resolveUserId()
        val post = communityService.createPost(userId, request)
        return ResponseEntity.ok(post)
    }

    @Operation(summary = "Toggle Upvote", description = "Like or Unlike a specific post. Returns the updated upvote count.")
    @ApiResponses(
        value = [
            ApiResponse(responseCode = "200", description = "Upvote toggled successfully"),
            ApiResponse(responseCode = "404", description = "Post not found")
        ]
    )
    @SecurityRequirement(name = "Bearer Authentication")
    @PostMapping("/posts/{postId}/upvote")
    fun toggleUpvote(
        @PathVariable postId: UUID
    ): ResponseEntity<Map<String, Any>> {
        val userId = resolveUserId()
        val result = communityService.toggleUpvote(userId, postId)
        return ResponseEntity.ok(result)
    }

    @Operation(summary = "Toggle Bookmark", description = "Save or Unsave a specific post to personal bookmarks.")
    @ApiResponses(
        value = [
            ApiResponse(responseCode = "200", description = "Bookmark toggled successfully"),
            ApiResponse(responseCode = "404", description = "Post not found")
        ]
    )
    @SecurityRequirement(name = "Bearer Authentication")
    @PostMapping("/posts/{postId}/bookmark")
    fun toggleBookmark(
        @PathVariable postId: UUID
    ): ResponseEntity<Map<String, Any>> {
        val userId = resolveUserId()
        val result = communityService.toggleBookmark(userId, postId)
        return ResponseEntity.ok(result)
    }

    @Operation(summary = "Get replies for a post", description = "Retrieve all active comments/replies for a specific post in chronological order.")
    @ApiResponses(
        value = [
            ApiResponse(responseCode = "200", description = "Successfully retrieved replies"),
            ApiResponse(responseCode = "404", description = "Post not found")
        ]
    )
    @GetMapping("/posts/{postId}/replies")
    fun getReplies(
        @PathVariable postId: UUID
    ): ResponseEntity<List<ReplyResponseDto>> {
        val replies = communityService.getRepliesForPost(postId)
        return ResponseEntity.ok(replies)
    }

    @Operation(summary = "Create a reply", description = "Add a new comment/reply to a specific post.")
    @ApiResponses(
        value = [
            ApiResponse(responseCode = "200", description = "Reply successfully created"),
            ApiResponse(responseCode = "400", description = "Post is locked or invalid request"),
            ApiResponse(responseCode = "401", description = "Unauthorized - Must be logged in"),
            ApiResponse(responseCode = "404", description = "Post not found")
        ]
    )
    @SecurityRequirement(name = "Bearer Authentication")
    @PostMapping("/posts/{postId}/replies")
    fun createReply(
        @PathVariable postId: UUID,
        @RequestBody request: CreateReplyRequest
    ): ResponseEntity<ReplyResponseDto> {
        val userId = resolveUserId()
        val reply = communityService.createReply(userId, postId, request)
        return ResponseEntity.ok(reply)
    }

    @Operation(
        summary = "Get community post detail",
        description = "Retrieve a specific post along with its full body content. By default increments view count (excluding the author); pass countView=false to fetch without incrementing (e.g. background refresh)."
    )
    @ApiResponses(
        value = [
            ApiResponse(responseCode = "200", description = "Successfully retrieved post detail"),
            ApiResponse(responseCode = "404", description = "Post not found")
        ]
    )
    @GetMapping("/posts/{postId}")
    fun getPostDetail(
        @PathVariable postId: UUID,
        @RequestParam(defaultValue = "true") countView: Boolean
    ): ResponseEntity<PostResponseDto> {
        val currentUserId = try {
            resolveUserId()
        } catch (e: Exception) {
            null
        }

        val post = communityService.getPostDetail(postId, currentUserId, countView)
        return ResponseEntity.ok(post)
    }

    // ==========================================
    // DELETE ENDPOINTS
    // ==========================================

    @Operation(summary = "Delete a post", description = "Soft delete a specific community post. Only the author can delete their own post.")
    @ApiResponses(
        value = [
            ApiResponse(responseCode = "204", description = "Post successfully deleted"),
            ApiResponse(responseCode = "400", description = "Invalid request or not authorized"),
            ApiResponse(responseCode = "401", description = "Unauthorized - Must be logged in"),
            ApiResponse(responseCode = "404", description = "Post not found")
        ]
    )
    @SecurityRequirement(name = "Bearer Authentication")
    @DeleteMapping("/posts/{postId}")
    fun deletePost(
        @PathVariable postId: UUID
    ): ResponseEntity<Void> {
        val userId = resolveUserId()
        communityService.deletePost(userId, postId)
        return ResponseEntity.noContent().build()
    }

    @Operation(summary = "Delete a reply", description = "Soft delete a specific reply. Only the author can delete their own reply.")
    @ApiResponses(
        value = [
            ApiResponse(responseCode = "204", description = "Reply successfully deleted"),
            ApiResponse(responseCode = "400", description = "Invalid request or not authorized"),
            ApiResponse(responseCode = "401", description = "Unauthorized - Must be logged in"),
            ApiResponse(responseCode = "404", description = "Reply not found")
        ]
    )
    @SecurityRequirement(name = "Bearer Authentication")
    @DeleteMapping("/replies/{replyId}")
    fun deleteReply(
        @PathVariable replyId: UUID
    ): ResponseEntity<Void> {
        val userId = resolveUserId()
        communityService.deleteReply(userId, replyId)
        return ResponseEntity.noContent().build()
    }
}
