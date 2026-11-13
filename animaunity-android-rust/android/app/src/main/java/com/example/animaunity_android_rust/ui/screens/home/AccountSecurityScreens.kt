package com.example.animaunity_android_rust.ui.screens.home

import android.content.Intent
import android.net.Uri
import android.provider.OpenableColumns
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalClipboardManager
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.AnnotatedString
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.unit.dp
import com.example.animaunity_android_rust.SessionItem
import com.example.animaunity_android_rust.core.designsystem.components.AnimaCard
import com.example.animaunity_android_rust.core.designsystem.components.AnimaOtpField
import com.example.animaunity_android_rust.core.designsystem.components.AnimaPrimaryButton
import com.example.animaunity_android_rust.core.designsystem.components.AnimaQrCode
import com.example.animaunity_android_rust.core.designsystem.components.OTP_LENGTH
import java.io.File

@Composable
fun EditProfileScreen(
    userName: String,
    userEmail: String,
    avatarUrl: String?,
    isUploading: Boolean,
    infoMessage: String?,
    errorMessage: String?,
    onUploadAvatarFile: (localFilePath: String) -> Unit,
    onRefreshProfile: () -> Unit,
    onBack: () -> Unit
) {
    val context = LocalContext.current
    val scheme = MaterialTheme.colorScheme
    var localError by rememberSaveable { mutableStateOf<String?>(null) }

    val imagePicker = rememberLauncherForActivityResult(
        contract = ActivityResultContracts.GetContent()
    ) { uri: Uri? ->
        if (uri != null) {
            localError = null
            try {
                val fileName = resolveDisplayName(context.contentResolver, uri) ?: "avatar_upload.jpg"
                val safeExt = fileName.substringAfterLast('.', "jpg").lowercase()
                val tempFile = File(context.cacheDir, "avatar_upload_${System.currentTimeMillis()}.$safeExt")
                context.contentResolver.openInputStream(uri)?.use { input ->
                    tempFile.outputStream().use { output -> input.copyTo(output) }
                } ?: throw IllegalStateException("File gambar tidak dapat dibuka.")
                onUploadAvatarFile(tempFile.absolutePath)
            } catch (e: Exception) {
                localError = e.message ?: "Gagal menyiapkan file gambar."
            }
        }
    }

    Column(Modifier.fillMaxSize()) {
        TabHeader(title = "Edit Profil", style = ProfileStyle)

        Column(
            modifier = Modifier
                .weight(1f)
                .fillMaxWidth()
                .verticalScroll(rememberScrollState())
                .padding(horizontal = 24.dp, vertical = 20.dp),
            verticalArrangement = Arrangement.spacedBy(16.dp)
        ) {
            AnimaCard(modifier = Modifier.fillMaxWidth()) {
                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(20.dp),
                    horizontalAlignment = Alignment.CenterHorizontally,
                    verticalArrangement = Arrangement.spacedBy(12.dp)
                ) {
                    InitialAvatar(name = userName, diameter = 80.dp)
                    Text(
                        text = userName,
                        style = MaterialTheme.typography.titleLarge,
                        color = scheme.onSurface
                    )
                    if (userEmail.isNotBlank()) {
                        Text(
                            text = userEmail,
                            style = MaterialTheme.typography.bodyMedium,
                            color = scheme.onSurfaceVariant
                        )
                    }
                    if (!avatarUrl.isNullOrBlank()) {
                        Text(
                            text = "Avatar tersimpan: $avatarUrl",
                            style = MaterialTheme.typography.bodySmall,
                            color = scheme.primary
                        )
                    }

                    AnimaPrimaryButton(
                        label = "Unggah Foto Profil",
                        onClick = { imagePicker.launch("image/*") },
                        loading = isUploading
                    )
                }
            }

            val activeError = localError ?: errorMessage
            if (activeError != null) {
                Text(
                    text = activeError,
                    style = MaterialTheme.typography.bodyMedium,
                    color = scheme.error
                )
            }
            if (infoMessage != null) {
                Text(
                    text = infoMessage,
                    style = MaterialTheme.typography.bodyMedium,
                    fontWeight = FontWeight.SemiBold,
                    color = scheme.primary
                )
            }

            OutlinedButton(
                onClick = onRefreshProfile,
                enabled = !isUploading,
                modifier = Modifier
                    .fillMaxWidth()
                    .height(52.dp),
                shape = CircleShape
            ) {
                Text("Sinkronkan Profil (/auth/me)")
            }

            TextButton(
                onClick = onBack,
                modifier = Modifier.align(Alignment.CenterHorizontally)
            ) {
                Text("Kembali ke Profil")
            }
        }
    }
}

@Composable
fun AccountSecurityScreen(
    mfaEnabled: Boolean,
    mfaSetupSecret: String?,
    mfaSetupQrUrl: String?,
    sessions: List<SessionItem>,
    maxSessions: Int,
    isLoading: Boolean,
    infoMessage: String?,
    errorMessage: String?,
    onSetupMfa: () -> Unit,
    onVerifyEnableMfa: (code: String) -> Unit,
    onDisableMfa: (code: String) -> Unit,
    onRefreshSessions: () -> Unit,
    onRevokeSession: (sessionId: String) -> Unit,
    onRevokeOtherSessions: () -> Unit,
    onRevokeAllSessions: () -> Unit,
    onBack: () -> Unit
) {
    val context = LocalContext.current
    val scheme = MaterialTheme.colorScheme
    val clipboard = LocalClipboardManager.current
    var otpInput by rememberSaveable { mutableStateOf("") }
    var appLaunchError by rememberSaveable { mutableStateOf<String?>(null) }

    Column(Modifier.fillMaxSize()) {
        TabHeader(title = "Keamanan Akun", style = ProfileStyle)

        Column(
            modifier = Modifier
                .weight(1f)
                .fillMaxWidth()
                .verticalScroll(rememberScrollState())
                .padding(horizontal = 24.dp, vertical = 20.dp),
            verticalArrangement = Arrangement.spacedBy(16.dp)
        ) {
            if (infoMessage != null) {
                Text(
                    text = infoMessage,
                    style = MaterialTheme.typography.bodyMedium,
                    fontWeight = FontWeight.SemiBold,
                    color = scheme.primary
                )
            }
            val combinedError = appLaunchError ?: errorMessage
            if (combinedError != null) {
                Text(
                    text = combinedError,
                    style = MaterialTheme.typography.bodyMedium,
                    color = scheme.error
                )
            }

            // Bagian 1: Multi-Factor Authentication (MFA)
            AnimaCard(modifier = Modifier.fillMaxWidth()) {
                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(20.dp),
                    verticalArrangement = Arrangement.spacedBy(12.dp)
                ) {
                    Text(
                        text = "Verifikasi Dua Langkah (2FA / TOTP)",
                        style = MaterialTheme.typography.titleMedium,
                        color = scheme.onSurface
                    )
                    Text(
                        text = if (mfaEnabled) {
                            "Status: AKTIF — Akun dilindungi kode OTP 6 digit."
                        } else {
                            "Status: NONAKTIF — Aktifkan Google Authenticator untuk keamanan ekstra."
                        },
                        style = MaterialTheme.typography.bodyMedium,
                        color = if (mfaEnabled) scheme.primary else scheme.onSurfaceVariant
                    )

                    if (!mfaEnabled) {
                        if (mfaSetupSecret.isNullOrBlank()) {
                            AnimaPrimaryButton(
                                label = "Mulai Setup 2FA",
                                onClick = onSetupMfa,
                                loading = isLoading
                            )
                        } else {
                            if (!mfaSetupQrUrl.isNullOrBlank()) {
                                Column(
                                    modifier = Modifier.fillMaxWidth(),
                                    horizontalAlignment = Alignment.CenterHorizontally,
                                    verticalArrangement = Arrangement.spacedBy(8.dp)
                                ) {
                                    AnimaQrCode(content = mfaSetupQrUrl, size = 196.dp)
                                    Text(
                                        text = "Pindai QR Code di atas dengan Google Authenticator atau aplikasi TOTP lainnya.",
                                        style = MaterialTheme.typography.bodySmall,
                                        color = scheme.onSurfaceVariant
                                    )
                                }

                                OutlinedButton(
                                    onClick = {
                                        appLaunchError = null
                                        try {
                                            val intent = Intent(Intent.ACTION_VIEW, Uri.parse(mfaSetupQrUrl))
                                            context.startActivity(intent)
                                        } catch (_: Exception) {
                                            clipboard.setText(AnnotatedString(mfaSetupSecret))
                                            appLaunchError = "Aplikasi autentikator tidak terdeteksi. Secret key sudah disalin ke clipboard."
                                        }
                                    },
                                    modifier = Modifier
                                        .fillMaxWidth()
                                        .height(48.dp),
                                    shape = CircleShape
                                ) {
                                    Text("Buka Aplikasi Autentikator")
                                }
                            }

                            Text(
                                text = "Secret Key (Manual): $mfaSetupSecret",
                                style = MaterialTheme.typography.bodySmall,
                                fontWeight = FontWeight.Bold,
                                color = scheme.onSurface
                            )
                            Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                                TextButton(onClick = {
                                    clipboard.setText(AnnotatedString(mfaSetupSecret))
                                }) {
                                    Text("Salin Secret")
                                }
                                if (!mfaSetupQrUrl.isNullOrBlank()) {
                                    TextButton(onClick = {
                                        clipboard.setText(AnnotatedString(mfaSetupQrUrl))
                                    }) {
                                        Text("Salin URI OTPAuth")
                                    }
                                }
                            }

                            Text(
                                text = "Masukkan 6 digit kode dari autentikator",
                                style = MaterialTheme.typography.labelLarge,
                                color = scheme.onSurface
                            )
                            AnimaOtpField(
                                value = otpInput,
                                onValueChange = { if (!isLoading) otpInput = it },
                                onComplete = { code ->
                                    if (!isLoading) {
                                        onVerifyEnableMfa(code)
                                        otpInput = ""
                                    }
                                }
                            )
                            AnimaPrimaryButton(
                                label = "Verifikasi & Aktifkan 2FA",
                                onClick = {
                                    if (otpInput.length == OTP_LENGTH) {
                                        onVerifyEnableMfa(otpInput)
                                        otpInput = ""
                                    }
                                },
                                enabled = otpInput.length == OTP_LENGTH,
                                loading = isLoading
                            )
                        }
                    } else {
                        Text(
                            text = "Masukkan 6 digit kode OTP untuk menonaktifkan 2FA",
                            style = MaterialTheme.typography.labelLarge,
                            color = scheme.onSurface
                        )
                        AnimaOtpField(
                            value = otpInput,
                            onValueChange = { if (!isLoading) otpInput = it },
                            onComplete = { code ->
                                if (!isLoading) {
                                    onDisableMfa(code)
                                    otpInput = ""
                                }
                            }
                        )
                        OutlinedButton(
                            onClick = {
                                if (otpInput.length == OTP_LENGTH) {
                                    onDisableMfa(otpInput)
                                    otpInput = ""
                                }
                            },
                            enabled = !isLoading && otpInput.length == OTP_LENGTH,
                            modifier = Modifier
                                .fillMaxWidth()
                                .height(52.dp),
                            shape = CircleShape,
                            border = BorderStroke(1.dp, scheme.error.copy(alpha = 0.6f)),
                            colors = ButtonDefaults.outlinedButtonColors(contentColor = scheme.error)
                        ) {
                            Text("Nonaktifkan 2FA")
                        }
                    }
                }
            }

            // Bagian 2: Manajemen Sesi Aktif (/api/v1/auth/sessions)
            AnimaCard(modifier = Modifier.fillMaxWidth()) {
                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(20.dp),
                    verticalArrangement = Arrangement.spacedBy(12.dp)
                ) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Text(
                            text = "Sesi Perangkat Aktif (${sessions.size}/$maxSessions)",
                            style = MaterialTheme.typography.titleMedium,
                            color = scheme.onSurface
                        )
                        TextButton(onClick = onRefreshSessions, enabled = !isLoading) {
                            Text("Muat Ulang")
                        }
                    }

                    if (sessions.isEmpty()) {
                        Text(
                            text = "Belum ada data sesi aktif atau belum dimuat.",
                            style = MaterialTheme.typography.bodySmall,
                            color = scheme.onSurfaceVariant
                        )
                    } else {
                        sessions.forEachIndexed { index, session ->
                            if (index > 0) {
                                HorizontalDivider(color = scheme.outline)
                            }
                            Row(
                                modifier = Modifier
                                    .fillMaxWidth()
                                    .padding(vertical = 4.dp),
                                verticalAlignment = Alignment.CenterVertically,
                                horizontalArrangement = Arrangement.spacedBy(8.dp)
                            ) {
                                Column(modifier = Modifier.weight(1f)) {
                                    Text(
                                        text = session.deviceInfo,
                                        style = MaterialTheme.typography.bodyMedium,
                                        fontWeight = FontWeight.SemiBold,
                                        color = scheme.onSurface
                                    )
                                    Text(
                                        text = "ID: ${session.id.take(8)}… • Dibuat: ${session.createdAt.take(19)}",
                                        style = MaterialTheme.typography.bodySmall,
                                        color = scheme.onSurfaceVariant
                                    )
                                }
                                TextButton(
                                    onClick = { onRevokeSession(session.id) },
                                    enabled = !isLoading
                                ) {
                                    Text("Putus", color = scheme.error)
                                }
                            }
                        }
                    }

                    Spacer(Modifier.height(4.dp))

                    OutlinedButton(
                        onClick = onRevokeOtherSessions,
                        enabled = !isLoading,
                        modifier = Modifier
                            .fillMaxWidth()
                            .height(48.dp),
                        shape = CircleShape
                    ) {
                        Text("Keluar dari Perangkat Lain")
                    }

                    OutlinedButton(
                        onClick = onRevokeAllSessions,
                        enabled = !isLoading,
                        modifier = Modifier
                            .fillMaxWidth()
                            .height(48.dp),
                        shape = CircleShape,
                        border = BorderStroke(1.dp, scheme.error.copy(alpha = 0.6f)),
                        colors = ButtonDefaults.outlinedButtonColors(contentColor = scheme.error)
                    ) {
                        Text("Cabut Semua Sesi (Logout Everywhere)")
                    }
                }
            }

            TextButton(
                onClick = onBack,
                modifier = Modifier.align(Alignment.CenterHorizontally)
            ) {
                Text("Kembali ke Profil")
            }
        }
    }
}

private fun resolveDisplayName(contentResolver: android.content.ContentResolver, uri: Uri): String? {
    contentResolver.query(uri, arrayOf(OpenableColumns.DISPLAY_NAME), null, null, null)?.use { cursor ->
        val nameIndex = cursor.getColumnIndex(OpenableColumns.DISPLAY_NAME)
        if (nameIndex >= 0 && cursor.moveToFirst()) {
            return cursor.getString(nameIndex)
        }
    }
    return null
}
