package com.example.animaunity_android_rust.feature.profile.state

import androidx.compose.runtime.Composable
import androidx.compose.runtime.Stable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.saveable.listSaver
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import com.example.animaunity_android_rust.core.bridge.AnimaRustBridge
import java.io.File
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.launch

@Stable
class ProfileState(
    private val bridge: AnimaRustBridge,
    private val coroutineScope: CoroutineScope,
    private val onUserProfileSynced: (name: String, email: String, avatarUrl: String?) -> Unit,
    private val onAvatarUpdated: (avatarUrl: String) -> Unit
) {
    var profileLoading by mutableStateOf(false)
    var profileInfo by mutableStateOf<String?>(null)
    var profileError by mutableStateOf<String?>(null)

    private var profileEpoch: Long = 0L

    fun clearFeedback() {
        profileInfo = null
        profileError = null
    }

    fun resetAll() {
        profileEpoch++
        profileLoading = false
        profileInfo = null
        profileError = null
    }

    fun uploadAvatar(localPath: String) {
        if (profileLoading) {
            runCatching { File(localPath).delete() }
            return
        }
        profileLoading = true
        profileInfo = null
        profileError = null
        val epoch = profileEpoch
        coroutineScope.launch {
            try {
                val res = bridge.authUploadAvatar(filePath = localPath)
                if (epoch != profileEpoch) return@launch
                profileLoading = false
                if (res.success) {
                    if (!res.avatarUrl.isNullOrBlank()) {
                        onAvatarUpdated(res.avatarUrl!!)
                    }
                    profileInfo = res.message ?: "Foto profil berhasil diperbarui."
                } else {
                    profileError = res.message ?: "Gagal mengunggah avatar."
                }
            } catch (e: Exception) {
                if (epoch != profileEpoch) return@launch
                profileLoading = false
                profileError = e.message ?: "Terjadi kesalahan saat mengunggah avatar."
            } finally {
                runCatching { File(localPath).delete() }
            }
        }
    }

    fun refreshProfile() {
        if (profileLoading) return
        profileLoading = true
        profileInfo = null
        profileError = null
        val epoch = profileEpoch
        coroutineScope.launch {
            try {
                val me = bridge.authGetMe()
                if (epoch != profileEpoch) return@launch
                profileLoading = false
                if (me.success && me.user != null) {
                    onUserProfileSynced(
                        me.user!!.name,
                        me.user!!.email,
                        me.user!!.avatarUrl
                    )
                    profileInfo = "Data profil tersinkronisasi."
                } else {
                    profileError = me.message ?: "Gagal menyinkronkan profil."
                }
            } catch (e: Exception) {
                if (epoch != profileEpoch) return@launch
                profileLoading = false
                profileError = e.message ?: "Terjadi kesalahan saat menyinkronkan profil."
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
                listOf(
                    state.profileInfo,
                    state.profileError
                )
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
