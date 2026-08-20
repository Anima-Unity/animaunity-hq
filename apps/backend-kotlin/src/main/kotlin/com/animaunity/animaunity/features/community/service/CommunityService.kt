package com.animaunity.animaunity.features.community.service

import com.animaunity.animaunity.features.community.dto.*
import com.animaunity.animaunity.features.community.model.*
import com.animaunity.animaunity.features.community.repository.*
import com.animaunity.animaunity.repository.UserRepository
import org.springframework.data.domain.Page
import org.springframework.data.domain.Pageable
import org.springframework.stereotype.Service
import org.springframework.transaction.annotation.Transactional
import java.util.UUID
import com.animaunity.animaunity.features.notification.repository.NotificationRepository
import com.animaunity.animaunity.features.notification.model.Notification

import org.springframework.messaging.simp.SimpMessagingTemplate
import com.animaunity.animaunity.features.notification.dto.NotificationResponseDto


@Service
class CommunityService(
    private val postRepository: PostRepository,
    private val replyRepository: ReplyRepository,
    private val postUpvoteRepository: PostUpvoteRepository,
    private val postBookmarkRepository: PostBookmarkRepository,
    private val userRepository: UserRepository,
    private val notificationRepository: NotificationRepository,
    private val messagingTemplate: SimpMessagingTemplate
) {

    @Transactional(readOnly = true)
    fun getPosts(userId: UUID?, category: String?, pageable: Pageable): Page<PostResponseDto> {
        val postsPage = if (category.isNullOrBlank() || category.equals("ALL", ignoreCase = true)) {
            postRepository.findAllActivePosts(pageable)
        } else {
            postRepository.findActivePostsByCategory(category.uppercase(), pageable)
        }

        return postsPage.map { post -> mapToPostResponseDto(post, userId) }
    }

    // ==========================================
    // FUNGSI BARU: GET POST DETAIL (FULL BODY)
    // ==========================================
    @Transactional(readOnly = true)
    fun getPostDetail(postId: UUID, userId: UUID?): PostResponseDto {
        val post = postRepository.findByIdAndDeletedAtIsNull(postId)
            ?: throw IllegalArgumentException("Post not found")
            
        // Panggil mapper dengan isDetail = true agar body utuh dikirim
        return mapToPostResponseDto(post, userId, true) 
    }

    @Transactional
    fun createPost(userId: UUID, request: CreatePostRequest): PostResponseDto {
        val userEntity = userRepository.findById(userId)
            .orElseThrow { IllegalArgumentException("User not found") }

        val post = Post(
            title = request.title,
            body = request.body,
            category = request.category.uppercase()
        ).apply {
            this.user = userEntity 
        }

        val savedPost = postRepository.save(post)
        return mapToPostResponseDto(savedPost, userId)
    }

    @Transactional
    fun toggleUpvote(userId: UUID, postId: UUID): Map<String, Any> {
        val post = postRepository.findByIdAndDeletedAtIsNull(postId)
            ?: throw IllegalArgumentException("Post not found")
            
        val actionId = PostActionId(postId = postId, userId = userId)
        val isAlreadyUpvoted = postUpvoteRepository.existsById(actionId)

        if (isAlreadyUpvoted) {
            postUpvoteRepository.deleteById(actionId)
            post.upvoteCount = maxOf(0, post.upvoteCount - 1) 
        } else {
            val user = userRepository.findById(userId).orElseThrow()
            postUpvoteRepository.save(PostUpvote(id = actionId, post = post, user = user))
            post.upvoteCount += 1
        }

        postRepository.save(post)
        return mapOf("isUpvoted" to !isAlreadyUpvoted, "upvoteCount" to post.upvoteCount)
    }

    @Transactional
    fun toggleBookmark(userId: UUID, postId: UUID): Map<String, Any> {
        val post = postRepository.findByIdAndDeletedAtIsNull(postId)
            ?: throw IllegalArgumentException("Post not found")
            
        val actionId = PostActionId(postId = postId, userId = userId)
        val isAlreadyBookmarked = postBookmarkRepository.existsById(actionId)

        if (isAlreadyBookmarked) {
            postBookmarkRepository.deleteById(actionId)
        } else {
            val user = userRepository.findById(userId).orElseThrow()
            postBookmarkRepository.save(PostBookmark(id = actionId, post = post, user = user))
        }

        return mapOf("isBookmarked" to !isAlreadyBookmarked)
    }
    
    // ==========================================
    // GET REPLIES FOR A POST (UPDATED)
    // ==========================================
    @Transactional(readOnly = true)
    fun getRepliesForPost(postId: UUID): List<ReplyResponseDto> {
        postRepository.findByIdAndDeletedAtIsNull(postId)
            ?: throw IllegalArgumentException("Post not found")
            
        val replies = replyRepository.findByPostIdAndDeletedAtIsNullOrderByCreatedAtAsc(postId)
        return replies.map { reply ->
            ReplyResponseDto(
                id = reply.id!!,
                author = PostAuthorDto(
                    id = reply.user!!.id!!,
                    name = reply.user!!.name,
                    avatarUrl = reply.user!!.avatarUrl
                ),
                body = reply.body,
                createdAt = reply.createdAt,
                // ✅ Mapping parent information
                parentId = reply.parentReply?.id,
                replyToUsername = reply.parentReply?.user?.name
            )
        }
    }

    // ==========================================
    // CREATE REPLY (UPDATED)
    // ==========================================
    @Transactional
    fun createReply(userId: UUID, postId: UUID, request: CreateReplyRequest): ReplyResponseDto {
        val post = postRepository.findByIdAndDeletedAtIsNull(postId)
            ?: throw IllegalArgumentException("Post not found")
            
        if (post.isLocked) {
            throw IllegalStateException("This post is locked and cannot receive new replies.")
        }

        val userEntity = userRepository.findById(userId)
            .orElseThrow { IllegalArgumentException("User not found") }

        // ✅ Cari parent reply jika parentId dikirimkan
        var parent: Reply? = null
        if (request.parentId != null) {
            parent = replyRepository.findById(request.parentId)
                .orElseThrow { IllegalArgumentException("Parent reply not found") }
            
            // Validasi: Pastikan komentar yang dibalas berada di Post yang sama!
            if (parent.post?.id != postId) {
                throw IllegalArgumentException("Parent reply does not belong to this post")
            }
        }

        val reply = Reply(
            body = request.body
        ).apply {
            this.post = post
            this.user = userEntity
            this.parentReply = parent // ✅ Set parent jika ada
        }

        val savedReply = replyRepository.save(reply)
        
        // ==========================================
        // ✅ LOGIKA TRIGGER NOTIFIKASI & WEBSOCKET
        // ==========================================
        if (request.parentId == null) {
            if (post.user!!.id != userEntity.id) {
                val notification = Notification(
                    recipient = post.user,
                    actor = userEntity,
                    post = post,
                    type = "POST_REPLY",
                    message = "${userEntity.name} commented on your post."
                )
                val savedNotif = notificationRepository.save(notification)
                
                // Broadcast ke WebSocket khusus untuk user penerima
                val notifDto = NotificationResponseDto(
                    id = savedNotif.id!!,
                    actorName = savedNotif.actor!!.name,
                    actorAvatarUrl = savedNotif.actor!!.avatarUrl,
                    postId = savedNotif.post!!.id!!,
                    type = savedNotif.type,
                    message = savedNotif.message,
                    isRead = savedNotif.isRead,
                    createdAt = savedNotif.createdAt
                )
                // ✅ FIX: Ditambahkan 'as Any' untuk menghindari Overload resolution ambiguity
                messagingTemplate.convertAndSend("/topic/notifications/${post.user!!.id}", notifDto as Any)
            }
        } else {
            if (parent!!.user!!.id != userEntity.id) {
                val notification = Notification(
                    recipient = parent.user,
                    actor = userEntity,
                    post = post,
                    type = "COMMENT_REPLY",
                    message = "${userEntity.name} replied to your comment."
                )
                val savedNotif = notificationRepository.save(notification)

                // Broadcast ke WebSocket khusus untuk user penerima
                val notifDto = NotificationResponseDto(
                    id = savedNotif.id!!,
                    actorName = savedNotif.actor!!.name,
                    actorAvatarUrl = savedNotif.actor!!.avatarUrl,
                    postId = savedNotif.post!!.id!!,
                    type = savedNotif.type,
                    message = savedNotif.message,
                    isRead = savedNotif.isRead,
                    createdAt = savedNotif.createdAt
                )
                // ✅ FIX: Ditambahkan 'as Any' untuk menghindari Overload resolution ambiguity
                messagingTemplate.convertAndSend("/topic/notifications/${parent.user!!.id}", notifDto as Any)
            }
        }
        // ==========================================

        
        return ReplyResponseDto(
            id = savedReply.id!!,
            author = PostAuthorDto(
                id = userEntity.id!!,
                name = userEntity.name,
                avatarUrl = userEntity.avatarUrl
            ),
            body = savedReply.body,
            createdAt = savedReply.createdAt,
            parentId = savedReply.parentReply?.id,
            replyToUsername = savedReply.parentReply?.user?.name
        )
    }


    // ==========================================
    // PERBAIKAN: Tambahkan isDetail parameter dan mapping body
    // ==========================================
    private fun mapToPostResponseDto(post: Post, currentUserId: UUID?, isDetail: Boolean = false): PostResponseDto {
        val replyCount = replyRepository.countByPostIdAndDeletedAtIsNull(post.id!!)
        
        var isUpvoted = false
        var isBookmarked = false
        if (currentUserId != null) {
            val actionId = PostActionId(postId = post.id, userId = currentUserId)
            isUpvoted = postUpvoteRepository.existsById(actionId)
            isBookmarked = postBookmarkRepository.existsById(actionId)
        }

        val snippet = if (post.body.length > 150) post.body.substring(0, 150) + "..." else post.body

        return PostResponseDto(
            id = post.id!!,
            author = PostAuthorDto(
                id = post.user!!.id!!,
                name = post.user!!.name,
                avatarUrl = post.user!!.avatarUrl
            ),
            title = post.title,
            bodySnippet = snippet,
            body = if (isDetail) post.body else null, // ✅ Mapping body penuh jika mode detail
            category = post.category,
            viewCount = post.viewCount,
            upvoteCount = post.upvoteCount,
            replyCount = replyCount,
            isPinned = post.isPinned,
            isLocked = post.isLocked,
            createdAt = post.createdAt,
            isUpvotedByMe = isUpvoted,
            isBookmarkedByMe = isBookmarked
        )
    }
}
