package com.animaunity.animaunity.features.community.model

import com.animaunity.animaunity.model.User
import jakarta.persistence.*
import org.hibernate.envers.Audited
import java.time.LocalDateTime
import java.util.UUID

@Entity
@Table(name = "posts")
@Audited
data class Post(
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    val id: UUID? = null,

    @Column(nullable = false)
    var title: String = "",

    @Column(nullable = false, columnDefinition = "TEXT")
    var body: String = "",
    
    // ======== KOLOM BARU DARI V18 ========
    @Column(nullable = false)
    var category: String = "GENERAL",

    @Column(name = "view_count", nullable = false)
    var viewCount: Int = 0,

    @Column(name = "upvote_count", nullable = false)
    var upvoteCount: Int = 0,
    // =====================================

    @Column(name = "is_pinned", nullable = false)
    var isPinned: Boolean = false,

    @Column(name = "is_locked", nullable = false)
    var isLocked: Boolean = false,

    @Version
    var version: Long = 0L,

    @Column(name = "created_at", nullable = false)
    var createdAt: LocalDateTime = LocalDateTime.now(),

    @Column(name = "updated_at", nullable = false)
    var updatedAt: LocalDateTime = LocalDateTime.now(),

    @Column(name = "deleted_at")
    var deletedAt: LocalDateTime? = null,

    @Column(name = "created_by")
    var createdBy: String? = null,

    @Column(name = "updated_by")
    var updatedBy: String? = null
) {
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "user_id", nullable = false)
    var user: User? = null

    @OneToMany(mappedBy = "post", cascade = [CascadeType.ALL], fetch = FetchType.LAZY)
    var replies: MutableList<Reply> = mutableListOf()
}
