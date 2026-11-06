package com.animaunity.animaunity.features.community.model

import com.animaunity.animaunity.model.User
import jakarta.persistence.*
import java.io.Serializable
import java.time.LocalDateTime
import java.util.UUID

// 1. Composite Key Mapping
@Embeddable
data class PostActionId(
    @Column(name = "post_id")
    var postId: UUID? = null,

    @Column(name = "user_id")
    var userId: UUID? = null
) : Serializable

// 2. Entity untuk Upvotes
@Entity
@Table(name = "post_upvotes")
data class PostUpvote(
    @EmbeddedId
    var id: PostActionId? = null,

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @MapsId("postId")
    @JoinColumn(name = "post_id")
    var post: Post? = null,

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @MapsId("userId")
    @JoinColumn(name = "user_id")
    var user: User? = null,

    @Column(name = "created_at", nullable = false, updatable = false)
    var createdAt: LocalDateTime = LocalDateTime.now()
)

// 3. Entity untuk Bookmarks (Save)
@Entity
@Table(name = "post_bookmarks")
data class PostBookmark(
    @EmbeddedId
    var id: PostActionId? = null,

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @MapsId("postId")
    @JoinColumn(name = "post_id")
    var post: Post? = null,

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @MapsId("userId")
    @JoinColumn(name = "user_id")
    var user: User? = null,

    @Column(name = "created_at", nullable = false, updatable = false)
    var createdAt: LocalDateTime = LocalDateTime.now()
)
