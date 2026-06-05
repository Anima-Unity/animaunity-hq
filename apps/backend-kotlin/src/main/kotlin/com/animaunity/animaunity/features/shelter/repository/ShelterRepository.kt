package com.animaunity.animaunity.features.shelter.repository

import com.animaunity.animaunity.features.shelter.model.Shelter
import org.springframework.data.jpa.repository.JpaRepository
import org.springframework.stereotype.Repository
import java.util.UUID
import java.util.Optional

@Repository
interface ShelterRepository : JpaRepository<Shelter, UUID> {
    
    // Mencari shelter berdasarkan slug unik (untuk konsumsi publik/URL REST)
    fun findBySlug(slug: String): Optional<Shelter>
    
    // Cek eksistensi slug untuk validasi pendaftaran agar tidak terjadi konflik data
    fun existsBySlug(slug: String): Boolean
    
    // Cek apakah seorang User sudah memiliki/mendaftarkan shelter sebelumnya
    fun existsByUserId(userId: UUID): Boolean
    
    // Cek eksistensi email instansi shelter untuk mencegah duplikasi data bisnis
    fun existsByEmail(email: String): Boolean
}
