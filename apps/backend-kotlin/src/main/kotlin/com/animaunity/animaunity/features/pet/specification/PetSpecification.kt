// File: apps/backend-kotlin/src/main/kotlin/com/animaunity/animaunity/features/pet/specification/PetSpecification.kt
package com.animaunity.animaunity.features.pet.specification

import com.animaunity.animaunity.features.pet.model.Pet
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

            status?.let {
                predicates.add(cb.equal(cb.upper(root.get("status")), it.uppercase()))
            }

            species?.let {
                predicates.add(cb.equal(cb.upper(root.get("species")), it.uppercase()))
            }

            breed?.let {
                predicates.add(cb.like(cb.lower(root.get("breed")), "%${it.lowercase()}%"))
            }

            gender?.let {
                predicates.add(cb.equal(cb.upper(root.get("gender")), it.uppercase()))
            }

            size?.let {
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
}
