package com.animaunity.animaunity.model

import jakarta.persistence.*
import java.time.LocalDate

@Entity
data class Animal(
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    val id: Long = 0,

    @Column(nullable = false)
    var name: String,

    @Column(nullable = false)
    var species: String,   // ex: Dog, Cat, Rabbit

    var breed: String? = null,   // optional

    var age: Int? = null,

    var arrivalDate: LocalDate = LocalDate.now(),

    var adopted: Boolean = false
)