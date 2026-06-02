package com.animaunity.animaunity.specification

import com.animaunity.animaunity.model.User
import jakarta.persistence.criteria.Predicate
import org.springframework.data.jpa.domain.Specification

object UserSpecification {
    fun filter(search: String?, role: String?, isVerified: Boolean?): Specification<User> {
        return Specification { root, _, criteriaBuilder ->
            val predicates = mutableListOf<Predicate>()

            // 1. Global Search (Mencari di Name atau Email)
            if (!search.isNullOrBlank()) {
                val searchPattern = "%${search.lowercase()}%"
                val namePredicate = criteriaBuilder.like(criteriaBuilder.lower(root.get("name")), searchPattern)
                val emailPredicate = criteriaBuilder.like(criteriaBuilder.lower(root.get("email")), searchPattern)
                predicates.add(criteriaBuilder.or(namePredicate, emailPredicate))
            }

            // 2. Exact Match Filter: Role (user / ADMIN)
            if (!role.isNullOrBlank()) {
                predicates.add(criteriaBuilder.equal(root.get<String>("role"), role))
            }

            // 3. Boolean Filter: Status Verifikasi Email
            if (isVerified != null) {
                if (isVerified) {
                    // Jika true, berarti emailVerifiedAt TIDAK NULL
                    predicates.add(criteriaBuilder.isNotNull(root.get<Any>("emailVerifiedAt")))
                } else {
                    // Jika false, berarti emailVerifiedAt NULL
                    predicates.add(criteriaBuilder.isNull(root.get<Any>("emailVerifiedAt")))
                }
            }

            criteriaBuilder.and(*predicates.toTypedArray())
        }
    }
}
