package com.animaunity.animaunity.service

import com.animaunity.animaunity.dto.AdminUserResponseDto
import com.animaunity.animaunity.dto.AdminUserUpdateDto
import com.animaunity.animaunity.repository.UserRepository
import com.animaunity.animaunity.specification.UserSpecification
import org.springframework.data.domain.Page
import org.springframework.data.domain.Pageable
import org.springframework.http.HttpStatus
import org.springframework.stereotype.Service
import org.springframework.transaction.annotation.Transactional
import org.springframework.web.server.ResponseStatusException
import java.util.UUID

@Service
class AdminUserService(
    private val userRepository: UserRepository
) {

    fun getAllUsers(
        pageable: Pageable,
        search: String? = null,
        role: String? = null,
        isVerified: Boolean? = null
    ): Page<AdminUserResponseDto> {
        val spec = UserSpecification.filter(search, role, isVerified)
        val users = userRepository.findAll(spec, pageable)

        return users.map { user ->
            AdminUserResponseDto(
                id = user.id ?: throw IllegalStateException("User ID is null"),
                name = user.name,
                email = user.email,
                role = user.role,
                createdAt = user.createdAt,
                deletedAt = user.deletedAt,
                isEmailVerified = user.emailVerifiedAt != null
            )
        }
    }

    @Transactional
    fun updateUser(id: UUID, request: AdminUserUpdateDto): AdminUserResponseDto {
        val user = userRepository.findById(id).orElseThrow {
            ResponseStatusException(HttpStatus.NOT_FOUND, "Pengguna dengan ID $id tidak ditemukan")
        }

        request.role?.let { 
            user.role = it 
        }

        val updatedUser = userRepository.save(user)

        return AdminUserResponseDto(
            id = updatedUser.id ?: throw IllegalStateException("User ID is null"),
            name = updatedUser.name,
            email = updatedUser.email,
            role = updatedUser.role,
            createdAt = updatedUser.createdAt,
            deletedAt = updatedUser.deletedAt,
            isEmailVerified = updatedUser.emailVerifiedAt != null
        )
    }
}
