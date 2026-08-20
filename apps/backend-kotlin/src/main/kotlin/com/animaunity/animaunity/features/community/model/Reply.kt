package com.animaunity.animaunity.features.community.model

import com.animaunity.animaunity.model.User
import jakarta.persistence.*
import org.hibernate.envers.Audited
import java.time.LocalDateTime
import java.util.UUID

@Entity
@Table(name = "replies")
@Audited
data class Reply(
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    val id: UUID? = null,

    @Column(nullable = false, columnDefinition = "TEXT")
    var body: String = "",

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
    // Relasi LAZY di body class
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "post_id", nullable = false)
    var post: Post? = null

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "user_id", nullable = false)
    var user: User? = null
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "parent_id")
    var parentReply: Reply? = null

    @OneToMany(mappedBy = "parentReply", cascade = [CascadeType.ALL])
    var childReplies: MutableList<Reply> = mutableListOf()
}
