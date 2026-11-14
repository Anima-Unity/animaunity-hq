package com.example.animaunity_android_rust.feature.profile.screens

import android.content.ContentResolver
import android.net.Uri
import android.provider.OpenableColumns
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.verticalScroll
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
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import com.example.animaunity_android_rust.core.designsystem.components.AnimaCard
import com.example.animaunity_android_rust.core.designsystem.components.AnimaPrimaryButton
import com.example.animaunity_android_rust.core.designsystem.components.ProfileStyle
import com.example.animaunity_android_rust.core.designsystem.components.TabHeader
import com.example.animaunity_android_rust.core.designsystem.components.UserAvatar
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
                    UserAvatar(
                        name = userName,
                        avatarUrl = avatarUrl,
                        diameter = 80.dp
                    )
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

private fun resolveDisplayName(contentResolver: ContentResolver, uri: Uri): String? {
    contentResolver.query(uri, arrayOf(OpenableColumns.DISPLAY_NAME), null, null, null)?.use { cursor ->
        val nameIndex = cursor.getColumnIndex(OpenableColumns.DISPLAY_NAME)
        if (nameIndex >= 0 && cursor.moveToFirst()) {
            return cursor.getString(nameIndex)
        }
    }
    return null
}
