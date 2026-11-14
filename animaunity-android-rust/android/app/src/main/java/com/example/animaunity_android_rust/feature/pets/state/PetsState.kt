package com.example.animaunity_android_rust.feature.pets.state

import androidx.compose.runtime.Composable
import androidx.compose.runtime.Stable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateMapOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import com.example.animaunity_android_rust.PetItem
import com.example.animaunity_android_rust.PetMedicalRecordItem
import com.example.animaunity_android_rust.core.bridge.AnimaRustBridge
import com.example.animaunity_android_rust.core.model.PetUi
import com.example.animaunity_android_rust.core.model.SamplePets
import com.example.animaunity_android_rust.feature.pets.mapper.toPetUi
import kotlinx.coroutines.CancellationException
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.CoroutineStart
import kotlinx.coroutines.Job
import kotlinx.coroutines.launch

@Stable
class PetsState(
    private val bridge: AnimaRustBridge,
    private val scope: CoroutineScope
) {
    private val lifecycleLock = Any()
    private var sessionEpoch: Long = 0L
    private val activeJobs = mutableSetOf<Job>()
    private var pendingRefreshAfterInFlight: Boolean = false

    var backendPets by mutableStateOf<List<PetItem>>(emptyList())
        private set

    var usingFallbackSamples by mutableStateOf(false)
        private set

    var hasCompletedInitialLoad by mutableStateOf(false)
        private set

    var isLoading by mutableStateOf(false)
        private set

    var isSubmitting by mutableStateOf(false)
        private set

    var errorMessage by mutableStateOf<String?>(null)
    var infoMessage by mutableStateOf<String?>(null)

    val medicalRecordsByPetId = mutableStateMapOf<String, List<PetMedicalRecordItem>>()
    val medicalLoadingByPetId = mutableStateMapOf<String, Boolean>()

    val petUiList: List<PetUi>
        get() = if (usingFallbackSamples) {
            SamplePets
        } else {
            backendPets.map { it.toPetUi() }
        }

    private inline fun updateIfCurrentSession(
        capturedEpoch: Long,
        block: () -> Unit
    ): Boolean = synchronized(lifecycleLock) {
        if (capturedEpoch != sessionEpoch) {
            false
        } else {
            block()
            true
        }
    }

    private fun launchTracked(
        expectedEpoch: Long? = null,
        block: suspend CoroutineScope.(capturedEpoch: Long) -> Unit
    ): Job? {
        val createdJob: Job? = synchronized(lifecycleLock) {
            if (expectedEpoch != null && expectedEpoch != sessionEpoch) {
                return@synchronized null
            }
            val capturedEpoch = sessionEpoch
            val job = scope.launch(start = CoroutineStart.LAZY) {
                block(capturedEpoch)
            }
            activeJobs.add(job)
            job
        }

        if (createdJob == null) return null

        createdJob.invokeOnCompletion {
            synchronized(lifecycleLock) {
                activeJobs.remove(createdJob)
            }
        }
        createdJob.start()
        return createdJob
    }

    private fun launchRefreshJob(
        expectedEpoch: Long?,
        queueIfInFlight: Boolean
    ): Boolean {
        val reservedJob: Job? = synchronized(lifecycleLock) {
            if (expectedEpoch != null && expectedEpoch != sessionEpoch) {
                return@synchronized null
            }
            if (isLoading) {
                if (queueIfInFlight) {
                    pendingRefreshAfterInFlight = true
                }
                return@synchronized null
            }
            val capturedEpoch = sessionEpoch
            isLoading = true
            errorMessage = null
            val job = scope.launch(start = CoroutineStart.LAZY) {
                runRefreshCycle(capturedEpoch)
            }
            activeJobs.add(job)
            job
        }

        if (reservedJob == null) return false

        reservedJob.invokeOnCompletion {
            synchronized(lifecycleLock) {
                activeJobs.remove(reservedJob)
            }
        }
        reservedJob.start()
        return true
    }

    private fun requestPostMutationRefresh(capturedEpoch: Long) {
        launchRefreshJob(expectedEpoch = capturedEpoch, queueIfInFlight = true)
    }

    fun clearFeedback() {
        synchronized(lifecycleLock) {
            errorMessage = null
            infoMessage = null
        }
    }

    fun resetAll() {
        val jobsToCancel = synchronized(lifecycleLock) {
            sessionEpoch += 1L
            val snapshot = activeJobs.toList()
            activeJobs.clear()

            pendingRefreshAfterInFlight = false
            hasCompletedInitialLoad = false
            isLoading = false
            isSubmitting = false
            errorMessage = null
            infoMessage = null

            backendPets = emptyList()
            usingFallbackSamples = false
            medicalRecordsByPetId.clear()
            medicalLoadingByPetId.clear()

            snapshot
        }
        jobsToCancel.forEach { it.cancel() }
    }

    fun refreshPets() {
        launchRefreshJob(expectedEpoch = null, queueIfInFlight = false)
    }

    private suspend fun runRefreshCycle(capturedEpoch: Long) {
        var followUpEpoch: Long? = null
        try {
            val myResult = bridge.petsGetMyPets(page = 0u, size = 50u)
            if (myResult.success) {
                updateIfCurrentSession(capturedEpoch) {
                    backendPets = myResult.pets
                    usingFallbackSamples = false
                    hasCompletedInitialLoad = true
                }
            } else {
                val catalogResult = bridge.petsGetCatalog(page = 0u, size = 20u)
                updateIfCurrentSession(capturedEpoch) {
                    if (catalogResult.success) {
                        backendPets = catalogResult.pets
                        usingFallbackSamples = false
                    } else {
                        if (backendPets.isEmpty()) {
                            usingFallbackSamples = true
                        }
                        errorMessage = myResult.message ?: catalogResult.message
                    }
                    hasCompletedInitialLoad = true
                }
            }
        } catch (ce: CancellationException) {
            throw ce
        } finally {
            updateIfCurrentSession(capturedEpoch) {
                isLoading = false
                if (pendingRefreshAfterInFlight) {
                    pendingRefreshAfterInFlight = false
                    followUpEpoch = capturedEpoch
                }
            }
        }
        followUpEpoch?.let { epoch ->
            launchRefreshJob(expectedEpoch = epoch, queueIfInFlight = false)
        }
    }

    fun createPet(
        name: String,
        categoryLabel: String,
        breed: String,
        birthDateIso: String,
        genderLabel: String,
        onCreated: (PetItem?) -> Unit = {}
    ) {
        val normalizedSpecies = when (categoryLabel.trim().lowercase()) {
            "kucing", "cat" -> "Cat"
            "anjing", "dog" -> "Dog"
            "kelinci", "rabbit" -> "Rabbit"
            "burung", "bird" -> "Bird"
            else -> categoryLabel.trim().ifBlank { null }
        }
        val normalizedGender = when (genderLabel.trim().lowercase()) {
            "jantan", "male" -> "MALE"
            "betina", "female" -> "FEMALE"
            else -> null
        }

        val canStart = synchronized(lifecycleLock) {
            if (isSubmitting) {
                false
            } else {
                isSubmitting = true
                errorMessage = null
                infoMessage = null
                true
            }
        }
        if (!canStart) return

        launchTracked(expectedEpoch = null) { capturedEpoch ->
            var createdPet: PetItem? = null
            var succeeded = false
            try {
                val result = bridge.petsCreate(
                    name = name.trim(),
                    species = normalizedSpecies,
                    breed = breed.trim().ifBlank { null },
                    dateOfBirth = birthDateIso.trim().ifBlank { null },
                    gender = normalizedGender
                )
                if (result.success) {
                    val created = result.pet
                    createdPet = created
                    succeeded = updateIfCurrentSession(capturedEpoch) {
                        if (created != null) {
                            val current = if (usingFallbackSamples) emptyList() else backendPets
                            backendPets = listOf(created) + current.filterNot { it.id == created.id }
                            usingFallbackSamples = false
                            hasCompletedInitialLoad = true
                        }
                        infoMessage = "${name.trim()} berhasil ditambahkan"
                        isSubmitting = false
                    }
                } else {
                    updateIfCurrentSession(capturedEpoch) {
                        errorMessage = result.message ?: "Gagal menyimpan data hewan"
                        isSubmitting = false
                    }
                }
            } catch (ce: CancellationException) {
                throw ce
            } finally {
                updateIfCurrentSession(capturedEpoch) {
                    isSubmitting = false
                }
            }

            if (succeeded) {
                onCreated(createdPet)
                requestPostMutationRefresh(capturedEpoch)
            }
        }
    }

    fun loadMedicalRecords(petId: String) {
        if (petId.isBlank()) return
        val canStart = synchronized(lifecycleLock) {
            if (!hasCompletedInitialLoad || usingFallbackSamples) {
                false
            } else if (medicalLoadingByPetId[petId] == true) {
                false
            } else {
                medicalLoadingByPetId[petId] = true
                true
            }
        }
        if (!canStart) return

        launchTracked(expectedEpoch = null) { capturedEpoch ->
            try {
                val result = bridge.petsGetMedicalRecords(petId)
                if (result.success) {
                    updateIfCurrentSession(capturedEpoch) {
                        medicalRecordsByPetId[petId] = result.records
                    }
                }
            } catch (ce: CancellationException) {
                throw ce
            } finally {
                updateIfCurrentSession(capturedEpoch) {
                    medicalLoadingByPetId[petId] = false
                }
            }
        }
    }
}

@Composable
fun rememberPetsState(bridge: AnimaRustBridge): PetsState {
    val scope = rememberCoroutineScope()
    return remember(bridge, scope) {
        PetsState(bridge = bridge, scope = scope)
    }
}
