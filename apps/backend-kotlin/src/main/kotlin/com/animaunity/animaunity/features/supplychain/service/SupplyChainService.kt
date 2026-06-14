package com.animaunity.animaunity.features.supplychain.service

import com.animaunity.animaunity.config.CryptoUtils
import com.animaunity.animaunity.features.shelter.repository.ShelterRepository
import com.animaunity.animaunity.features.supplychain.dto.*
import com.animaunity.animaunity.features.supplychain.model.AdoptionRequest
import com.animaunity.animaunity.features.supplychain.model.AdoptionAgreement
import com.animaunity.animaunity.features.supplychain.model.Pet
import com.animaunity.animaunity.features.supplychain.repository.AdoptionRequestRepository
import com.animaunity.animaunity.features.supplychain.repository.AdoptionAgreementRepository
import com.animaunity.animaunity.features.supplychain.repository.PetRepository
import com.animaunity.animaunity.model.User
import org.springframework.stereotype.Service
import org.springframework.transaction.annotation.Transactional
import java.time.format.DateTimeFormatter
import java.util.UUID
import java.time.OffsetDateTime
import java.time.ZoneOffset

@Service
class SupplyChainService(
    private val petRepository: PetRepository,
    private val shelterRepository: ShelterRepository,
    private val adoptionRequestRepository: AdoptionRequestRepository,
    private val adoptionAgreementRepository: AdoptionAgreementRepository // 🟢 Suntikan Komponen Baru P-03
) {

    @Transactional
    fun createPet(currentUser: User, dto: PetCreateDto): Result<PetResponseDto> {
        return try {
            val userId = currentUser.id ?: return Result.failure(IllegalArgumentException("User ID tidak valid"))

            if (currentUser.role.lowercase() == "user") {
                val thirtyDaysAgo = OffsetDateTime.now(ZoneOffset.UTC).minusDays(30)
                val currentListingsCount = petRepository.countByCreatedByAndCreatedAtGreaterThanEqual(currentUser.email ?: "", thirtyDaysAgo)
                
                if (currentListingsCount >= 3) {
                    return Result.failure(IllegalStateException("Batas kuota adopsi mandiri tercapai: Akun reguler maksimal membuat 3 listing dalam 30 hari."))
                }
            }

            val shelter = shelterRepository.findAll().find { it.user?.id == userId }
            if (currentUser.role.lowercase() == "shelter" && shelter == null) {
                return Result.failure(IllegalStateException("Akses ditolak: Anda harus mendaftarkan profil shelter terlebih dahulu sebelum menambahkan data hewan"))
            }

            val pet = Pet(
                shelter = shelter,
                name = dto.name,
                breed = dto.breed,
                ageMonths = dto.ageMonths,
                gender = dto.gender,
                size = dto.size,
                description = dto.description,
                status = "AVAILABLE",
                createdBy = currentUser.email,
                updatedBy = currentUser.email
            )

            val savedPet = petRepository.save(pet)
            Result.success(mapToPetResponseDto(savedPet))
        } catch (e: Exception) {
            Result.failure(e)
        }
    }

    @Transactional
    fun createAdoptionRequest(currentUser: User, petId: UUID, dto: AdoptionRequestDto): Result<AdoptionResponseDto> {
        return try {
            val userId = currentUser.id ?: return Result.failure(IllegalArgumentException("User ID tidak valid"))

            val pet = petRepository.findById(petId)
                .orElseThrow { NoSuchElementException("Target hewan peliharaan tidak ditemukan") }

            if (pet.status != "AVAILABLE") {
                return Result.failure(IllegalStateException("Hewan ini sudah tidak tersedia untuk diadopsi (Status: ${pet.status})"))
            }

            if (adoptionRequestRepository.existsByUserIdAndPetIdAndStatus(userId, petId, "PENDING")) {
                return Result.failure(IllegalStateException("Anda telah mengirimkan permohonan untuk hewan ini sebelumnya. Mohon tunggu proses peninjauan dari pihak shelter."))
            }

            val adoptionRequest = AdoptionRequest(
                pet = pet,
                user = currentUser,
                status = "PENDING",
                notes = dto.notes,
                createdBy = currentUser.email,
                updatedBy = currentUser.email
            )

            pet.status = "PENDING"
            petRepository.save(pet)

            val savedRequest = adoptionRequestRepository.save(adoptionRequest)
            Result.success(mapToAdoptionResponseDto(savedRequest))
        } catch (e: Exception) {
            Result.failure(e)
        }
    }

    // 🟢 Kebijakan P-03: Penerbitan Draf Perjanjian Adopsi Saat Request Disetujui
    @Transactional
    fun approveAdoptionAndInitializeAgreement(currentUser: User, requestId: UUID): Result<String> {
        return try {
            val request = adoptionRequestRepository.findById(requestId)
                .orElseThrow { NoSuchElementException("Permohonan adopsi tidak ditemukan") }

            val pet = request.pet ?: return Result.failure(IllegalStateException("Data hewan tidak terikat pada permohonan"))

            // Pastikan peninjau adalah pemilik sah (Shelter atau User U2U pembuat listing)
            val isShelterOwner = pet.shelter?.user?.id == currentUser.id
            val isU2uOwner = pet.createdBy == currentUser.email
            if (!isShelterOwner && !isU2uOwner) {
                return Result.failure(IllegalStateException("Akses ditolak: Anda bukan pemilik sah dari listing hewan ini"))
            }

            request.status = "APPROVED"
            adoptionRequestRepository.save(request)

            // Klausa Kesepakatan Hukum Statis Perdata Elektronik
            val clauses = """
                DIGITAL ADOPTION AGREEMENT - ANIMA UNITY PLATFORM
                1. Pemilik Lama melepaskan hak kepemilikan atas Hewan bernama ${pet.name} kepada Adopter.
                2. Adopter bertanggung jawab penuh atas kesejahteraan, pemeliharaan, dan kesehatan hewan.
                3. Platform Anima Unity dibebaskan dari segala tuntutan hukum pidana maupun perdata yang timbul pasca-adopsi.
            """.trimIndent()

            val agreement = AdoptionAgreement(
                adoptionRequest = request,
                pet = pet,
                providerId = currentUser.id ?: throw IllegalStateException("Provider ID tidak valid"),
                adopterId = request.user?.id ?: throw IllegalStateException("Adopter ID tidak valid"),
                agreementText = clauses,
                status = "PENDING"
            )

            adoptionAgreementRepository.save(agreement)
            Result.success("Permohonan disetujui. Menunggu tanda tangan digital dari pihak adopter.")
        } catch (e: Exception) {
            Result.failure(e)
        }
    }

    // 🟢 Kebijakan P-03: Eksekusi Segel Tanda Tangan Kriptografi SHA-256 oleh Adopter
    @Transactional
    fun signAdoptionAgreement(currentUser: User, agreementId: UUID): Result<String> {
        return try {
            val agreement = adoptionAgreementRepository.findById(agreementId)
                .orElseThrow { NoSuchElementException("Dokumen perjanjian adopsi tidak ditemukan") }

            if (agreement.adopterId != currentUser.id) {
                return Result.failure(IllegalStateException("Akses ditolak: Hanya adopter terdaftar yang dapat menandatangani dokumen ini"))
            }

            if (agreement.status == "SIGNED") {
                return Result.failure(IllegalStateException("Dokumen ini sudah ditandatangani sebelumnya"))
            }

            val pet = agreement.pet ?: return Result.failure(IllegalStateException("Integritas data rusak: Objek hewan kosong"))

            // Konstruksi Payload Raw Data untuk Kunci Segel Non-Repudiation
            val timestamp = OffsetDateTime.now(ZoneOffset.UTC).toEpochSecond()
            val rawSignaturePayload = "${pet.id}-${agreement.providerId}-${agreement.adopterId}-$timestamp"
            
            // Eksekusi Segel Kriptografi via Utilitas Internal
            // 🟢 PERBAIKAN MUTLAK: Gunakan standard MessageDigest JDK agar tidak bergantung pada fungsi internal CryptoUtils
            val digest = java.security.MessageDigest.getInstance("SHA-256")
            val hashBytes = digest.digest(rawSignaturePayload.toByteArray(Charsets.UTF_8))
            val securedHash = hashBytes.joinToString("") { "%02x".format(it) }


            // Mutasi Status Kekal Perjanjian & Hewan
            agreement.digitalSignature = securedHash
            agreement.status = "SIGNED"
            agreement.updatedAt = OffsetDateTime.now(ZoneOffset.UTC)
            adoptionAgreementRepository.save(agreement)

            pet.status = "ADOPTED"
            petRepository.save(pet)

            Result.success("Dokumen hukum berhasil ditandatangani secara elektronik. Status hak milik hewan resmi berpindah.")
        } catch (e: Exception) {
            Result.failure(e)
        }
    }

    private fun mapToPetResponseDto(pet: Pet): PetResponseDto {
        val shelterId = pet.shelter?.id
        val shelterName = pet.shelter?.name ?: "Adopsi Mandiri (U2U)"

        return PetResponseDto(
            id = pet.id ?: throw IllegalStateException("Pet ID gagal diturunkan"),
            shelterId = shelterId,
            shelterName = shelterName,
            name = pet.name,
            breed = pet.breed,
            ageMonths = pet.ageMonths,
            gender = pet.gender,
            size = pet.size,
            description = pet.description,
            status = pet.status
        )
    }

    private fun mapToAdoptionResponseDto(req: AdoptionRequest): AdoptionResponseDto {
        val pet = req.pet ?: throw IllegalStateException("Integritas data rusak: Objek target hewan kosong")
        val adopter = req.user ?: throw IllegalStateException("Integritas data rusak: Objek profile pelamar kosong")

        return AdoptionResponseDto(
            id = req.id ?: throw IllegalStateException("Adoption Request ID gagal diturunkan"),
            petId = pet.id ?: throw IllegalStateException("Pet ID kosong"),
            petName = pet.name,
            adopterId = adopter.id ?: throw IllegalStateException("User ID pelamar kosong"),
            adopterName = adopter.name,
            status = req.status,
            notes = req.notes,
            createdAt = req.createdAt.format(DateTimeFormatter.ISO_OFFSET_DATE_TIME)
        )
    }
}
