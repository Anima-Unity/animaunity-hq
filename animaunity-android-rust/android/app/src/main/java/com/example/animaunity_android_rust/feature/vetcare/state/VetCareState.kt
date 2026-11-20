package com.example.animaunity_android_rust.feature.vetcare.state

import androidx.compose.runtime.Composable
import androidx.compose.runtime.Stable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateMapOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import com.example.animaunity_android_rust.VetAppointmentItem
import com.example.animaunity_android_rust.VetClinicItem
import com.example.animaunity_android_rust.VetDoctorItem
import com.example.animaunity_android_rust.core.bridge.AnimaRustBridge
import kotlinx.coroutines.CancellationException
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.CoroutineStart
import kotlinx.coroutines.Job
import kotlinx.coroutines.launch

@Stable
class VetCareState(
    private val bridge: AnimaRustBridge,
    private val scope: CoroutineScope
) {
    private val lifecycleLock = Any()
    private var sessionEpoch: Long = 0L
    private val activeJobs = mutableSetOf<Job>()
    private var pendingRefreshAfterInFlight: Boolean = false

    var clinics by mutableStateOf<List<VetClinicItem>>(emptyList())
        private set

    var usingFallbackClinics by mutableStateOf(false)
        private set

    var hasCompletedInitialLoad by mutableStateOf(false)
        private set

    var myAppointments by mutableStateOf<List<VetAppointmentItem>>(emptyList())
        private set

    var isLoading by mutableStateOf(false)
        private set

    var isSubmitting by mutableStateOf(false)
        private set

    var errorMessage by mutableStateOf<String?>(null)
    var infoMessage by mutableStateOf<String?>(null)

    val doctorsByClinicId = mutableStateMapOf<String, List<VetDoctorItem>>()
    val doctorsLoadingByClinicId = mutableStateMapOf<String, Boolean>()
    val doctorsErrorByClinicId = mutableStateMapOf<String, String>()

    val isClinicDataReady: Boolean
        get() = hasCompletedInitialLoad && !usingFallbackClinics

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

            clinics = emptyList()
            usingFallbackClinics = false
            myAppointments = emptyList()
            doctorsByClinicId.clear()
            doctorsLoadingByClinicId.clear()
            doctorsErrorByClinicId.clear()

            snapshot
        }
        jobsToCancel.forEach { it.cancel() }
    }

    fun refreshVetData() {
        launchRefreshJob(expectedEpoch = null, queueIfInFlight = false)
    }

    private suspend fun runRefreshCycle(capturedEpoch: Long) {
        var followUpEpoch: Long? = null
        try {
            val clinicRes = bridge.vetGetClinics()
            val apptRes = bridge.vetGetMyAppointments()

            updateIfCurrentSession(capturedEpoch) {
                val clinicSuccess = clinicRes.success
                if (clinicSuccess) {
                    clinics = clinicRes.clinics
                    usingFallbackClinics = false
                } else {
                    if (clinics.isEmpty()) {
                        usingFallbackClinics = true
                    }
                }

                val apptSuccess = apptRes.success
                if (apptSuccess) {
                    myAppointments = apptRes.appointments
                }

                val errors = listOfNotNull(
                    if (!clinicSuccess) clinicRes.message else null,
                    if (!apptSuccess) apptRes.message else null
                ).distinct()

                if (errors.isNotEmpty()) {
                    errorMessage = errors.joinToString(" • ")
                }

                hasCompletedInitialLoad = true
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

    fun loadClinicDoctors(clinicId: String) {
        if (clinicId.isBlank()) return
        val canStart = synchronized(lifecycleLock) {
            if (!isClinicDataReady || clinics.none { it.id == clinicId }) {
                false
            } else if (
                doctorsLoadingByClinicId[clinicId] == true ||
                doctorsByClinicId.containsKey(clinicId)
            ) {
                false
            } else {
                doctorsLoadingByClinicId[clinicId] = true
                doctorsErrorByClinicId.remove(clinicId)
                true
            }
        }
        if (!canStart) return

        launchTracked(expectedEpoch = null) { capturedEpoch ->
            try {
                val res = bridge.vetGetClinicDoctors(clinicId)
                updateIfCurrentSession(capturedEpoch) {
                    if (res.success) {
                        doctorsByClinicId[clinicId] = res.doctors
                        doctorsErrorByClinicId.remove(clinicId)
                    } else {
                        doctorsErrorByClinicId[clinicId] =
                            res.message?.takeIf { it.isNotBlank() }
                                ?: "Gagal memuat daftar dokter klinik."
                    }
                }
            } catch (ce: CancellationException) {
                throw ce
            } catch (_: Exception) {
                updateIfCurrentSession(capturedEpoch) {
                    doctorsErrorByClinicId[clinicId] =
                        "Terjadi kesalahan saat memuat daftar dokter."
                }
            } finally {
                updateIfCurrentSession(capturedEpoch) {
                    doctorsLoadingByClinicId[clinicId] = false
                }
            }
        }
    }

    fun bookAppointment(
        clinic: VetClinicItem,
        petId: String,
        petName: String,
        appointmentDate: String,
        startTime: String,
        endTime: String,
        notes: String?,
        onSuccess: () -> Unit = {}
    ) {
        val verifiedClinic = synchronized(lifecycleLock) {
            if (!hasCompletedInitialLoad) {
                infoMessage = null
                errorMessage = "Data klinik sedang dimuat. Silakan coba beberapa saat lagi."
                return
            }
            if (usingFallbackClinics) {
                infoMessage = null
                errorMessage = "Reservasi janji temu tidak tersedia dalam mode data demo/offline."
                return
            }
            val found = clinics.firstOrNull { it.id == clinic.id }
            if (found == null) {
                infoMessage = null
                errorMessage = "Klinik yang dipilih tidak ditemukan dalam daftar klinik aktif."
                return
            }
            if (isSubmitting) return
            isSubmitting = true
            errorMessage = null
            infoMessage = null
            found
        }

        launchTracked(expectedEpoch = null) { capturedEpoch ->
            var succeeded = false
            try {
                var doctorId = verifiedClinic.leadDoctorId
                    ?: doctorsByClinicId[verifiedClinic.id]?.firstOrNull()?.id

                if (doctorId.isNullOrBlank()) {
                    val docRes = bridge.vetGetClinicDoctors(verifiedClinic.id)
                    if (docRes.success) {
                        updateIfCurrentSession(capturedEpoch) {
                            doctorsByClinicId[verifiedClinic.id] = docRes.doctors
                        }
                        doctorId = docRes.doctors.firstOrNull()?.id
                    }
                }

                if (doctorId.isNullOrBlank()) {
                    updateIfCurrentSession(capturedEpoch) {
                        errorMessage = "Klinik belum memiliki dokter praktik yang tersedia."
                        isSubmitting = false
                    }
                    return@launchTracked
                }

                val res = bridge.vetCreateAppointment(
                    doctorProfileId = doctorId,
                    petId = petId,
                    appointmentDate = appointmentDate,
                    startTime = startTime,
                    endTime = endTime,
                    notes = notes
                )

                if (res.success) {
                    succeeded = updateIfCurrentSession(capturedEpoch) {
                        res.appointment?.let { created ->
                            myAppointments = listOf(created) + myAppointments.filterNot { it.id == created.id }
                        }
                        infoMessage = "Janji temu untuk $petName di ${verifiedClinic.name} berhasil dibuat ($appointmentDate $startTime)."
                        isSubmitting = false
                    }
                } else {
                    updateIfCurrentSession(capturedEpoch) {
                        errorMessage = res.message ?: "Gagal membuat reservasi janji temu"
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
                onSuccess()
                requestPostMutationRefresh(capturedEpoch)
            }
        }
    }

    fun cancelAppointment(appointmentId: String) {
        if (appointmentId.isBlank()) return
        val canStart = synchronized(lifecycleLock) {
            if (!hasCompletedInitialLoad) {
                infoMessage = null
                errorMessage = "Data janji temu sedang dimuat. Silakan coba beberapa saat lagi."
                return
            }
            if (usingFallbackClinics) {
                infoMessage = null
                errorMessage = "Pembatalan janji temu tidak tersedia dalam mode data demo/offline."
                return
            }
            if (myAppointments.none { it.id == appointmentId }) {
                infoMessage = null
                errorMessage = "Janji temu tidak ditemukan."
                return
            }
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
            try {
                val res = bridge.vetUpdateAppointmentStatus(appointmentId, "CANCELLED")
                updateIfCurrentSession(capturedEpoch) {
                    if (res.success) {
                        myAppointments = myAppointments.map { appt ->
                            if (appt.id == appointmentId) appt.copy(status = "CANCELLED") else appt
                        }
                        infoMessage = "Janji temu dibatalkan."
                    } else {
                        errorMessage = res.message ?: "Gagal membatalkan janji temu"
                    }
                    isSubmitting = false
                }
            } catch (ce: CancellationException) {
                throw ce
            } finally {
                updateIfCurrentSession(capturedEpoch) {
                    isSubmitting = false
                }
            }
        }
    }
}

@Composable
fun rememberVetCareState(bridge: AnimaRustBridge): VetCareState {
    val scope = rememberCoroutineScope()
    return remember(bridge, scope) {
        VetCareState(bridge = bridge, scope = scope)
    }
}
