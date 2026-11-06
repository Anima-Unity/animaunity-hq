package com.animaunity.animaunity.features.notification.model

import com.animaunity.animaunity.features.community.model.Post
import com.animaunity.animaunity.features.community.model.Reply
import com.animaunity.animaunity.features.pet.model.PetMedicalRecord
import com.animaunity.animaunity.features.vet.model.Appointment
import com.animaunity.animaunity.features.vet.model.VetClinic
import com.animaunity.animaunity.model.User
import jakarta.persistence.*
import java.time.LocalDateTime
import java.util.UUID

@Entity
@Table(name = "notifications")
class Notification(
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    var id: UUID? = null,

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "recipient_id", nullable = false)
    var recipient: User? = null,

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "actor_id", nullable = false)
    var actor: User? = null,

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "post_id", nullable = true)
    var post: Post? = null,

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "reply_id", nullable = true)
    var reply: Reply? = null,

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "appointment_id", nullable = true)
    var appointment: Appointment? = null,

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "clinic_id", nullable = true)
    var clinic: VetClinic? = null,

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "medical_record_id", nullable = true)
    var medicalRecord: PetMedicalRecord? = null,

    @Column(nullable = false)
    var type: String = "",

    @Column(nullable = false)
    var message: String = "",

    @Column(nullable = false)
    var isRead: Boolean = false,

    @Column(nullable = false)
    var createdAt: LocalDateTime = LocalDateTime.now()
)
