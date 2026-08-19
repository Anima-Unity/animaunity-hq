package com.animaunity.animaunity.features.community.repository

import com.animaunity.animaunity.features.community.model.Post
import com.animaunity.animaunity.features.community.model.PostActionId
import com.animaunity.animaunity.features.community.model.PostBookmark
import com.animaunity.animaunity.features.community.model.PostUpvote
import com.animaunity.animaunity.features.community.model.Reply
import org.springframework.data.domain.Page
import org.springframework.data.domain.Pageable
import org.springframework.data.jpa.repository.JpaRepository
import org.springframework.data.jpa.repository.Query
import org.springframework.data.repository.query.Param
import org.springframework.stereotype.Repository
import java.util.UUID

@Repository
interface PostRepository : JpaRepository<Post, UUID> {
    
    @Query("SELECT p FROM Post p WHERE p.deletedAt IS NULL ORDER BY p.isPinned DESC, p.createdAt DESC")
    fun findAllActivePosts(pageable: Pageable): Page<Post>

    @Query("SELECT p FROM Post p WHERE p.deletedAt IS NULL AND p.category = :category ORDER BY p.isPinned DESC, p.createdAt DESC")
    fun findActivePostsByCategory(@Param("category") category: String, pageable: Pageable): Page<Post>
    
    fun findByIdAndDeletedAtIsNull(id: UUID): Post?
}

@Repository
interface ReplyRepository : JpaRepository<Reply, UUID> {
    fun findByPostIdAndDeletedAtIsNullOrderByCreatedAtAsc(postId: UUID): List<Reply>
    
    fun countByPostIdAndDeletedAtIsNull(postId: UUID): Int
}

@Repository
interface PostUpvoteRepository : JpaRepository<PostUpvote, PostActionId> {
    // existsById sudah dihapus
}

@Repository
interface PostBookmarkRepository : JpaRepository<PostBookmark, PostActionId> {
    // existsById sudah dihapus
    
    fun findByIdUserIdOrderByCreatedAtDesc(userId: UUID, pageable: Pageable): Page<PostBookmark>
}
