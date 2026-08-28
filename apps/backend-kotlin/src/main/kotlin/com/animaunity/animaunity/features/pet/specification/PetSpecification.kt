// File: apps/backend-kotlin/src/main/kotlin/com/animaunity/animaunity/features/pet/specification/PetSpecification.kt
package com.animaunity.animaunity.features.pet.specification

import com.animaunity.animaunity.features.pet.model.Pet
import com.animaunity.animaunity.features.shelter.model.Shelter
import com.animaunity.animaunity.model.User
import jakarta.persistence.criteria.JoinType
import jakarta.persistence.criteria.Predicate
import org.springframework.data.jpa.domain.Specification
import java.util.UUID

object PetSpecification {

    fun filterPets(
        status: String? = "AVAILABLE",
        species: String? = null,
        breed: String? = null,
        gender: String? = null,
        size: String? = null,
        shelterId: UUID? = null,
        search: String? = null
    ): Specification<Pet> {
        return Specification { root, _, cb ->
            val predicates = mutableListOf<Predicate>()

            status?.takeIf { it.isNotBlank() }?.let {
                predicates.add(cb.equal(cb.upper(root.get("status")), it.uppercase()))
            }

            species?.takeIf { it.isNotBlank() }?.let {
                predicates.add(cb.equal(cb.upper(root.get("species")), it.uppercase()))
            }

            breed?.takeIf { it.isNotBlank() }?.let {
                predicates.add(cb.like(cb.lower(root.get("breed")), "%${it.lowercase()}%"))
            }

            gender?.takeIf { it.isNotBlank() }?.let {
                predicates.add(cb.equal(cb.upper(root.get("gender")), it.uppercase()))
            }

            size?.takeIf { it.isNotBlank() }?.let {
                predicates.add(cb.equal(cb.upper(root.get("size")), it.uppercase()))
            }

            shelterId?.let {
                predicates.add(cb.equal(root.get<Any>("shelter").get<UUID>("id"), it))
            }

            search?.takeIf { it.isNotBlank() }?.let { query ->
                val searchPattern = "%${query.lowercase()}%"
                val nameMatch = cb.like(cb.lower(root.get("name")), searchPattern)
                val descMatch = cb.like(cb.lower(root.get("description")), searchPattern)
                val breedMatch = cb.like(cb.lower(root.get("breed")), searchPattern)
                predicates.add(cb.or(nameMatch, descMatch, breedMatch))
            }

            cb.and(*predicates.toTypedArray())
        }
    }

    fun filterMyPets(
        userId: UUID,
        userEmail: String?,
        status: String? = null,
        search: String? = null
    ): Specification<Pet> {
        return Specification { root, _, cb ->
            val predicates = mutableListOf<Predicate>()

            // Kepemilikan: p.user.id == userId OR p.createdBy == userEmail OR p.shelter.user.id == userId
            val userJoin = root.join<Pet, User>("user", JoinType.LEFT)
            val shelterJoin = root.join<Pet, Shelter>("shelter", JoinType.LEFT)
            val shelterUserJoin = shelterJoin.join<Shelter, User>("user", JoinType.LEFT)

            val isUserOwner = cb.equal(userJoin.get<UUID>("id"), userId)
            val isShelterOwner = cb.equal(shelterUserJoin.get<UUID>("id"), userId)
            val isCreatedByOwner = if (!userEmail.isNullOrBlank()) {
                cb.equal(root.get<String>("createdBy"), userEmail)
            } else {
                cb.disjunction()
            }

            predicates.add(cb.or(isUserOwner, isShelterOwner, isCreatedByOwner))

            status?.takeIf { it.isNotBlank() }?.let {
                predicates.add(cb.equal(cb.upper(root.get("status")), it.uppercase()))
            }

            search?.takeIf { it.isNotBlank() }?.let { query ->
                val searchPattern = "%${query.lowercase()}%"
                val nameMatch = cb.like(cb.lower(root.get("name")), searchPattern)
                val descMatch = cb.like(cb.lower(root.get("description")), searchPattern)
                val breedMatch = cb.like(cb.lower(root.get("breed")), searchPattern)
                predicates.add(cb.or(nameMatch, descMatch, breedMatch))
            }

            cb.and(*predicates.toTypedArray())
        }
    }
}
