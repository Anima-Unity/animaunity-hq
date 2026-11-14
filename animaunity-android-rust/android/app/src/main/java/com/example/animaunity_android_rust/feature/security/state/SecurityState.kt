package com.example.animaunity_android_rust.feature.security.state

import androidx.compose.runtime.Composable
import androidx.compose.runtime.Stable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.saveable.listSaver
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import com.example.animaunity_android_rust.SessionItem
import com.example.animaunity_android_rust.core.bridge.AnimaRustBridge
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Job
import kotlinx.coroutines.launch

@Stable
class SecurityState(
    private val bridge: AnimaRustBridge,
    private val coroutineScope: CoroutineScope,
    private val isSessionActive: () -> Boolean,
    private val onSessionInvalidated: () -> Unit
) {
    var securityLoading by mutableStateOf(false)
    var securityInfo by mutableStateOf<String?>(null)
    var securityError by mutableStateOf<String?>(null)
    var mfaEnabled by mutableStateOf(false)
    var mfaSetupSecret by mutableStateOf<String?>(null)
    var mfaSetupQrUrl by mutableStateOf<String?>(null)
    var activeSessions by mutableStateOf<List<SessionItem>>(emptyList())
    var maxSessions by mutableIntStateOf(3)

    private var activeSecurityJob: Job? = null
    private var securityRequestEpoch: Long = 0L

    fun clearFeedback() {
        securityInfo = null
        securityError = null
    }

    fun clearMfaSetup() {
        mfaSetupSecret = null
        mfaSetupQrUrl = null
    }

    fun resetAll() {
        activeSecurityJob?.cancel()
        activeSecurityJob = null
        securityRequestEpoch++
        securityLoading = false
        securityInfo = null
        securityError = null
        mfaEnabled = false
        mfaSetupSecret = null
        mfaSetupQrUrl = null
        activeSessions = emptyList()
        maxSessions = 3
    }

    private fun launchGuarded(block: suspend (requestId: Long) -> Unit) {
        activeSecurityJob?.cancel()
        val requestId = ++securityRequestEpoch
        activeSecurityJob = coroutineScope.launch {
            if (!isSessionActive() || requestId != securityRequestEpoch) return@launch
            block(requestId)
        }
    }

    private fun isStale(requestId: Long): Boolean =
        requestId != securityRequestEpoch || !isSessionActive()

    fun refreshSecurityState() {
        launchGuarded { requestId ->
            securityLoading = true
            securityError = null
            try {
                val mfaRes = bridge.authMfaStatus()
                if (isStale(requestId)) return@launchGuarded
                if (mfaRes.success) {
                    mfaEnabled = mfaRes.enabled
                }
                val sessRes = bridge.authGetSessions()
                if (isStale(requestId)) return@launchGuarded
                securityLoading = false
                if (sessRes.success) {
                    activeSessions = sessRes.sessions
                    maxSessions = sessRes.maxSessions.toInt()
                } else {
                    securityError = sessRes.message
                }
            } catch (e: Exception) {
                if (isStale(requestId)) return@launchGuarded
                securityLoading = false
                securityError = e.message ?: "Gagal memuat status keamanan."
            }
        }
    }

    fun setupMfa() {
        launchGuarded { requestId ->
            securityLoading = true
            securityError = null
            securityInfo = null
            try {
                val res = bridge.authMfaSetup()
                if (isStale(requestId)) return@launchGuarded
                securityLoading = false
                if (res.success) {
                    mfaSetupSecret = res.secret
                    mfaSetupQrUrl = res.qrCodeUrl
                    securityInfo = "Secret 2FA diterbitkan. Pindai QR atau masukkan kode 6 digit."
                } else {
                    securityError = res.message ?: "Gagal memulai setup MFA."
                }
            } catch (e: Exception) {
                if (isStale(requestId)) return@launchGuarded
                securityLoading = false
                securityError = e.message ?: "Terjadi kesalahan saat memulai setup MFA."
            }
        }
    }

    fun verifyEnableMfa(code: String) {
        launchGuarded { requestId ->
            securityLoading = true
            securityError = null
            securityInfo = null
            try {
                val res = bridge.authMfaVerify(code)
                if (isStale(requestId)) return@launchGuarded
                securityLoading = false
                if (res.success) {
                    mfaEnabled = true
                    mfaSetupSecret = null
                    mfaSetupQrUrl = null
                    securityInfo = res.message ?: "2FA berhasil diaktifkan."
                } else {
                    securityError = res.message ?: "Kode OTP tidak valid."
                }
            } catch (e: Exception) {
                if (isStale(requestId)) return@launchGuarded
                securityLoading = false
                securityError = e.message ?: "Terjadi kesalahan saat verifikasi 2FA."
            }
        }
    }

    fun disableMfa(code: String) {
        launchGuarded { requestId ->
            securityLoading = true
            securityError = null
            securityInfo = null
            try {
                val res = bridge.authMfaDisable(code)
                if (isStale(requestId)) return@launchGuarded
                securityLoading = false
                if (res.success) {
                    mfaEnabled = false
                    securityInfo = res.message ?: "2FA berhasil dinonaktifkan."
                } else {
                    securityError = res.message ?: "Gagal menonaktifkan 2FA."
                }
            } catch (e: Exception) {
                if (isStale(requestId)) return@launchGuarded
                securityLoading = false
                securityError = e.message ?: "Terjadi kesalahan saat menonaktifkan 2FA."
            }
        }
    }

    fun revokeSession(sessionId: String) {
        launchGuarded { requestId ->
            securityLoading = true
            securityError = null
            try {
                val res = bridge.authRevokeSession(sessionId)
                if (isStale(requestId)) return@launchGuarded
                securityLoading = false
                if (res.success) {
                    securityInfo = res.message
                    refreshSecurityState()
                } else {
                    securityError = res.message
                }
            } catch (e: Exception) {
                if (isStale(requestId)) return@launchGuarded
                securityLoading = false
                securityError = e.message ?: "Gagal mencabut sesi."
            }
        }
    }

    fun revokeOtherSessions() {
        launchGuarded { requestId ->
            securityLoading = true
            securityError = null
            try {
                val res = bridge.authRevokeOtherSessions()
                if (isStale(requestId)) return@launchGuarded
                securityLoading = false
                if (res.success) {
                    securityInfo = res.message
                    refreshSecurityState()
                } else {
                    securityError = res.message
                }
            } catch (e: Exception) {
                if (isStale(requestId)) return@launchGuarded
                securityLoading = false
                securityError = e.message ?: "Gagal mencabut sesi lainnya."
            }
        }
    }

    fun revokeAllSessions() {
        launchGuarded { requestId ->
            securityLoading = true
            securityError = null
            try {
                val res = bridge.authRevokeAllSessions()
                if (isStale(requestId)) return@launchGuarded
                securityLoading = false
                if (res.success) {
                    resetAll()
                    onSessionInvalidated()
                } else {
                    securityError = res.message
                }
            } catch (e: Exception) {
                if (isStale(requestId)) return@launchGuarded
                securityLoading = false
                securityError = e.message ?: "Gagal mencabut semua sesi."
            }
        }
    }

    companion object {
        fun saver(
            bridge: AnimaRustBridge,
            coroutineScope: CoroutineScope,
            isSessionActive: () -> Boolean,
            onSessionInvalidated: () -> Unit
        ) = listSaver<SecurityState, Any?>(
            save = { state ->
                listOf(
                    state.mfaEnabled,
                    state.maxSessions
                )
            },
            restore = { saved ->
                val (restoredMfaEnabled, restoredMaxSessions) = when {
                    saved.size >= 6 -> {
                        val mfa = saved.getOrNull(2) as? Boolean ?: false
                        val max = (saved.getOrNull(5) as? Int)?.takeIf { it > 0 } ?: 3
                        mfa to max
                    }
                    saved.size == 2 && saved[0] is Boolean -> {
                        val mfa = saved[0] as Boolean
                        val max = (saved.getOrNull(1) as? Int)?.takeIf { it > 0 } ?: 3
                        mfa to max
                    }
                    else -> false to 3
                }
                SecurityState(
                    bridge = bridge,
                    coroutineScope = coroutineScope,
                    isSessionActive = isSessionActive,
                    onSessionInvalidated = onSessionInvalidated
                ).apply {
                    mfaEnabled = restoredMfaEnabled
                    maxSessions = restoredMaxSessions
                }
            }
        )
    }
}

@Composable
fun rememberSecurityState(
    bridge: AnimaRustBridge,
    isSessionActive: () -> Boolean,
    onSessionInvalidated: () -> Unit,
    coroutineScope: CoroutineScope = rememberCoroutineScope()
): SecurityState {
    return rememberSaveable(
        bridge,
        saver = SecurityState.saver(
            bridge = bridge,
            coroutineScope = coroutineScope,
            isSessionActive = isSessionActive,
            onSessionInvalidated = onSessionInvalidated
        )
    ) {
        SecurityState(
            bridge = bridge,
            coroutineScope = coroutineScope,
            isSessionActive = isSessionActive,
            onSessionInvalidated = onSessionInvalidated
        )
    }
}
