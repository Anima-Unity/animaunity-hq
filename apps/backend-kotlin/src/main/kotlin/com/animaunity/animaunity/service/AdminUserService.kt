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
import org.springframework.security.core.context.SecurityContextHolder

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
        // 1. Ekstrak ID Admin yang sedang melakukan request dari token JWT
        val authentication = SecurityContextHolder.getContext().authentication
        val currentAdminId = authentication.name // JWT 'sub' claim otomatis masuk ke sini

        // 2. Pilar 3: Anti-Privilege Escalation (Mencegah bunuh diri / mengunci akun sendiri)
        if (id.toString() == currentAdminId) {
            throw ResponseStatusException(HttpStatus.FORBIDDEN, "Security Policy: Anda tidak diizinkan untuk mengubah role akun Anda sendiri.")
        }

        val user = userRepository.findById(id).orElseThrow {
            ResponseStatusException(HttpStatus.NOT_FOUND, "Pengguna dengan ID $id tidak ditemukan")
        }

        // 3. Pilar 3: Lindungi entitas absolut (Opsional: Jika ada Super Admin)
        if (user.role.equals("SUPER_ADMIN", ignoreCase = true)) {
            throw ResponseStatusException(HttpStatus.FORBIDDEN, "Security Policy: Anda tidak memiliki otoritas untuk memodifikasi Super Admin.")
        }

        // 4. Pilar 4: Concurrency Control (Mencegah Lost Update)
        // Jika versi yang dikirim frontend lebih jadul dari versi di database, tolak!
        if (user.profileVersion != request.version) {
            throw ResponseStatusException(
                HttpStatus.CONFLICT, 
                "Concurrency Conflict: Data pengguna ini telah diubah oleh Admin lain. Harap refresh data terbaru sebelum melakukan perubahan."
            )
        }

        // 5. Update data jika lolos semua pengamanan
        request.role?.let { 
            user.role = it 
        }

        // Hibernate otomatis menaikkan 'profileVersion' menjadi versi+1 saat di-save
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
