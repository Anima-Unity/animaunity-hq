package com.example.animaunity_android_rust.feature.profile.state

import androidx.compose.runtime.Composable
import androidx.compose.runtime.Stable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.saveable.listSaver
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import com.example.animaunity_android_rust.AuthUser
import com.example.animaunity_android_rust.ProfileUpdateRequest
import com.example.animaunity_android_rust.core.bridge.AnimaRustBridge
import java.io.File
import kotlinx.coroutines.CancellationException
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Job
import kotlinx.coroutines.launch

enum class ProfileOperation {
    IDLE,
    REFRESHING,
    SAVING,
    UPLOADING_AVATAR
}

@Stable
class ProfileState(
    private val bridge: AnimaRustBridge,
    private val coroutineScope: CoroutineScope,
    private val onUserProfileSynced: (name: String, email: String, avatarUrl: String?) -> Unit,
    private val onAvatarUpdated: (avatarUrl: String) -> Unit
) {
    var profileLoading by mutableStateOf(false)
    var profileOperation by mutableStateOf(ProfileOperation.IDLE)
    var profileInfo by mutableStateOf<String?>(null)
    var profileError by mutableStateOf<String?>(null)
    var profileUser by mutableStateOf<AuthUser?>(null)

    private var profileEpoch: Long = 0L
    private var activeProfileJob: Job? = null

    fun clearFeedback() {
        profileInfo = null
        profileError = null
    }

    fun resetAll() {
        activeProfileJob?.cancel()
        activeProfileJob = null
        profileEpoch++
        profileLoading = false
        profileOperation = ProfileOperation.IDLE
        profileInfo = null
        profileError = null
        profileUser = null
    }

    private fun applyProfile(user: AuthUser) {
        profileUser = user
        onUserProfileSynced(
            user.name,
            user.email,
            user.avatarUrl
        )
    }

    fun uploadAvatar(localPath: String) {
        if (profileLoading) {
            runCatching { File(localPath).delete() }
            return
        }

        profileLoading = true
        profileOperation = ProfileOperation.UPLOADING_AVATAR
        clearFeedback()
        val epoch = profileEpoch

        activeProfileJob = coroutineScope.launch {
            try {
                val result = bridge.authUploadAvatar(filePath = localPath)
                if (epoch != profileEpoch) return@launch

                profileLoading = false
                profileOperation = ProfileOperation.IDLE

                if (result.success) {
                    val avatar = result.avatarUrl
                    if (!avatar.isNullOrBlank()) {
                        profileUser = profileUser?.copy(avatarUrl = avatar)
                        onAvatarUpdated(avatar)
                    }
                    profileInfo = result.message ?: "Foto profil berhasil diperbarui."
                } else {
                    profileError = result.message ?: "Gagal mengunggah avatar."
                }
            } catch (cancelled: CancellationException) {
                if (epoch == profileEpoch) {
                    profileLoading = false
                    profileOperation = ProfileOperation.IDLE
                }
                throw cancelled
            } catch (error: Exception) {
                if (epoch != profileEpoch) return@launch
                profileLoading = false
                profileOperation = ProfileOperation.IDLE
                profileError = error.message ?: "Terjadi kesalahan saat mengunggah avatar."
            } finally {
                runCatching { File(localPath).delete() }
            }
        }
    }

    fun refreshProfile() {
        if (profileLoading) return

        profileLoading = true
        profileOperation = ProfileOperation.REFRESHING
        clearFeedback()
        val epoch = profileEpoch

        activeProfileJob = coroutineScope.launch {
            try {
                val result = bridge.userGetProfile()
                if (epoch != profileEpoch) return@launch

                profileLoading = false
                profileOperation = ProfileOperation.IDLE

                if (result.success && result.user != null) {
                    applyProfile(result.user!!)
                    profileInfo = "Data profil berhasil disinkronkan."
                } else {
                    profileError = result.message ?: "Gagal memuat profil."
                }
            } catch (cancelled: CancellationException) {
                if (epoch == profileEpoch) {
                    profileLoading = false
                    profileOperation = ProfileOperation.IDLE
                }
                throw cancelled
            } catch (error: Exception) {
                if (epoch != profileEpoch) return@launch
                profileLoading = false
                profileOperation = ProfileOperation.IDLE
                profileError = error.message ?: "Terjadi kesalahan saat memuat profil."
            }
        }
    }

    fun saveProfile(request: ProfileUpdateRequest) {
        if (profileLoading) return

        profileLoading = true
        profileOperation = ProfileOperation.SAVING
        clearFeedback()
        val epoch = profileEpoch

        activeProfileJob = coroutineScope.launch {
            try {
                val result = bridge.userUpdateProfile(request)
                if (epoch != profileEpoch) return@launch

                profileLoading = false
                profileOperation = ProfileOperation.IDLE

                if (result.success && result.user != null) {
                    applyProfile(result.user!!)
                    profileInfo = result.message ?: "Profil berhasil diperbarui."
                } else {
                    profileError = result.message ?: "Gagal memperbarui profil."
                }
            } catch (cancelled: CancellationException) {
                if (epoch == profileEpoch) {
                    profileLoading = false
                    profileOperation = ProfileOperation.IDLE
                }
                throw cancelled
            } catch (error: Exception) {
                if (epoch != profileEpoch) return@launch
                profileLoading = false
                profileOperation = ProfileOperation.IDLE
                profileError = error.message ?: "Terjadi kesalahan saat menyimpan profil."
            }
        }
    }

    companion object {
        fun saver(
            bridge: AnimaRustBridge,
            coroutineScope: CoroutineScope,
            onUserProfileSynced: (name: String, email: String, avatarUrl: String?) -> Unit,
            onAvatarUpdated: (avatarUrl: String) -> Unit
        ) = listSaver<ProfileState, Any?>(
            save = { state ->
                listOf(state.profileInfo, state.profileError)
            },
            restore = { saved ->
                ProfileState(
                    bridge = bridge,
                    coroutineScope = coroutineScope,
                    onUserProfileSynced = onUserProfileSynced,
                    onAvatarUpdated = onAvatarUpdated
                ).apply {
                    profileInfo = saved[0] as String?
                    profileError = saved[1] as String?
                }
            }
        )
    }
}

@Composable
fun rememberProfileState(
    bridge: AnimaRustBridge,
    onUserProfileSynced: (name: String, email: String, avatarUrl: String?) -> Unit,
    onAvatarUpdated: (avatarUrl: String) -> Unit,
    coroutineScope: CoroutineScope = rememberCoroutineScope()
): ProfileState {
    return rememberSaveable(
        bridge,
        saver = ProfileState.saver(
            bridge = bridge,
            coroutineScope = coroutineScope,
            onUserProfileSynced = onUserProfileSynced,
            onAvatarUpdated = onAvatarUpdated
        )
    ) {
        ProfileState(
            bridge = bridge,
            coroutineScope = coroutineScope,
            onUserProfileSynced = onUserProfileSynced,
            onAvatarUpdated = onAvatarUpdated
        )
    }
}
