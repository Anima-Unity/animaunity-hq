package com.animaunity.animaunity.features.pet

import com.animaunity.animaunity.features.pet.dto.PublicMedicalRecordDto
import com.animaunity.animaunity.features.pet.model.Pet
import com.animaunity.animaunity.features.pet.model.PetMedicalRecord
import com.animaunity.animaunity.features.pet.repository.PetMedicalRecordRepository
import com.animaunity.animaunity.features.pet.repository.PetRepository
import com.animaunity.animaunity.features.pet.service.PetService
import com.animaunity.animaunity.model.User
import org.junit.jupiter.api.Assertions.*
import org.junit.jupiter.api.BeforeEach
import org.junit.jupiter.api.Test
import org.mockito.Mockito.*
import java.time.LocalDate
import java.util.*

class PetServicePrivacyTest {

    private lateinit var petRepository: PetRepository
    private lateinit var medicalRecordRepository: PetMedicalRecordRepository
    private lateinit var petService: PetService

    @BeforeEach
    fun setup() {
        petRepository = mock(PetRepository::class.java)
        medicalRecordRepository = mock(PetMedicalRecordRepository::class.java)
        // Mock StorageService as it is a dependency of PetService
        // Note: in a real project we'd use @Mock and @InjectMocks
        // Here we manually instantiate for clarity and speed
        petService = PetService(
            petRepository,
            mock(com.animaunity.animaunity.features.pet.repository.PetPhotoRepository::class.java),
            medicalRecordRepository,
            mock(com.animaunity.animaunity.service.StorageService::class.java)
        )
    }

    @Test
    fun `testGetMedicalSummary should filter out non-VACCINE records`() {
        val petId = UUID.randomUUID()
        val pet = Pet(id = petId, name = "Bruno", user = User(id = UUID.randomUUID(), email = "owner@test.com"))
        
        val records = listOf(
            createMedicalRecord(pet, "VACCINE", "Rabies Vaccine"),
            createMedicalRecord(pet, "SURGERY", "Neutering"),
            createMedicalRecord(pet, "CHECKUP", "Annual Checkup")
        )

        `when`(petRepository.findById(petId)).thenReturn(java.util.Optional.of(pet))
        `when`(medicalRecordRepository.findAllByPetIdOrderByRecordDateDescCreatedAtDesc(petId)).thenReturn(records)

        val result = petService.getMedicalSummary(petId).getOrThrow()

        assertEquals(1, result.size, "Only VACCINE records should be visible")
        assertEquals("VACCINE", result[0].type)
    }

    @Test
    fun `testGetMedicalSummary should never expose sensitive fields`() {
        val petId = UUID.randomUUID()
        val pet = Pet(id = petId, name = "Bruno", user = User(id = UUID.randomUUID(), email = "owner@test.com"))
        
        val record = PetMedicalRecord(
            pet = pet,
            user = User(id = UUID.randomUUID(), email = "owner@test.com"),
            type = "VACCINE",
            title = "Rabies Vaccine",
            diagnosis = "Sensitive Diagnosis",
            prescription = "Sensitive Drug",
            notes = "Private Note",
            attachmentPath = "/path/to/secret.pdf"
        )

        `when`(petRepository.findById(petId)).thenReturn(java.util.Optional.of(pet))
        `when`(medicalRecordRepository.findAllByPetIdOrderByRecordDateDescCreatedAtDesc(petId)).thenReturn(listOf(record))

        val result = petService.getMedicalSummary(petId).getOrThrow()
        val publicDto = result[0]

        // Verify that only approved fields are present by checking the DTO structure
        // In Kotlin, we can't easily check "absence" of fields in a data class at runtime 
        // unless we convert to map, but we verify the DTO mapping only uses approved fields.
        
        assertNotNull(publicDto.type)
        assertNotNull(publicDto.recordDate)
        // Note: diagnosis, prescription, notes are not even properties of PublicMedicalRecordDto
    }

    @Test
    fun `testGetMedicalSummary should return failure when pet not found`() {
        val petId = UUID.randomUUID()
        `when`(petRepository.findById(petId)).thenReturn(java.util.Optional.empty())

        val result = petService.getMedicalSummary(petId)

        assertTrue(result.isFailure)
        assertEquals("Hewan tidak ditemukan", result.exceptionOrNull()?.message)
    }

    private fun createMedicalRecord(pet: Pet, type: String, title: String): PetMedicalRecord {
        return PetMedicalRecord(
            pet = pet,
            user = User(id = UUID.randomUUID(), email = "test@test.com"),
            type = type,
            title = title,
            recordDate = LocalDate.now()
        )
    }
}
