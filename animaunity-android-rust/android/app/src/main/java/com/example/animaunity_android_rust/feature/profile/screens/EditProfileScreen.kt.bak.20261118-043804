package com.example.animaunity_android_rust.feature.profile.screens

import android.content.ContentResolver
import android.net.Uri
import android.provider.OpenableColumns
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.StrokeJoin
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.animaunity_android_rust.ProfileUpdateRequest
import com.example.animaunity_android_rust.AuthUser
import com.example.animaunity_android_rust.core.designsystem.components.UserAvatar
import com.example.animaunity_android_rust.core.designsystem.illustrations.GroovyBackdropStyle
import com.example.animaunity_android_rust.core.designsystem.illustrations.RetroGroovyCompactBackground
import java.io.File

private val GroovyInk = Color(0xFF2B231D)
private val GroovyOrange = Color(0xFFE85D3F)
private val GroovyButter = Color(0xFFFBE88E)
private val GroovySage = Color(0xFF7FB8B0)
private val GroovySurface = Color(0xFFFFFFFF)

@Composable
fun EditProfileScreen(
    userName: String,
    userEmail: String,
    avatarUrl: String?,
    profileUser: AuthUser?,
    isUploading: Boolean,
    infoMessage: String?,
    errorMessage: String?,
    onUploadAvatarFile: (localFilePath: String) -> Unit,
    onRefreshProfile: () -> Unit,
    onSaveProfile: (ProfileUpdateRequest) -> Unit,
    onBack: () -> Unit
) {
    val context = LocalContext.current
    val scheme = MaterialTheme.colorScheme
    val isDark = scheme.background.red < 0.25f
    val ink = if (isDark) scheme.onBackground else GroovyInk
    val cardBg = if (isDark) scheme.surface else GroovySurface

    var localError by rememberSaveable { mutableStateOf<String?>(null) }
    var name by rememberSaveable { mutableStateOf(userName) }
    var bio by rememberSaveable { mutableStateOf("") }
    var phone by rememberSaveable { mutableStateOf("") }
    var dateOfBirth by rememberSaveable { mutableStateOf("") }
    var gender by rememberSaveable { mutableStateOf("") }
    var city by rememberSaveable { mutableStateOf("") }
    var country by rememberSaveable { mutableStateOf("") }

    LaunchedEffect(Unit) {
        if (profileUser == null) onRefreshProfile()
    }

    LaunchedEffect(profileUser?.id, profileUser?.profileVersion) {
        profileUser?.let { user ->
            name = user.name
            bio = user.bio.orEmpty()
            phone = user.phone.orEmpty()
            dateOfBirth = user.dateOfBirth.orEmpty().take(10)
            gender = user.gender.orEmpty()
            city = user.city.orEmpty()
            country = user.country.orEmpty()
        }
    }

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

    RetroGroovyCompactBackground(
        style = GroovyBackdropStyle.ContentSubtle,
        modifier = Modifier.fillMaxSize()
    ) {
        Column(
            modifier = Modifier
                .fillMaxSize()
                .statusBarsPadding()
        ) {
            // Top Bar
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(horizontal = 16.dp, vertical = 12.dp),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(12.dp)
            ) {
                Box(
                    modifier = Modifier
                        .size(38.dp)
                        .clip(CircleShape)
                        .background(cardBg)
                        .border(1.2.dp, ink, CircleShape)
                        .clickable(role = Role.Button, onClick = onBack),
                    contentAlignment = Alignment.Center
                ) {
                    GroovyBackArrowSticker()
                }

                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(6.dp)
                ) {
                    Text(
                        text = "Edit Profil",
                        fontSize = 20.sp,
                        fontWeight = FontWeight.ExtraBold,
                        color = ink
                    )
                    GroovyHeartSticker()
                }
            }

            LazyColumn(
                modifier = Modifier
                    .weight(1f)
                    .fillMaxWidth(),
                contentPadding = PaddingValues(horizontal = 16.dp, vertical = 8.dp),
                verticalArrangement = Arrangement.spacedBy(14.dp)
            ) {
                item {
                    Surface(
                        shape = RoundedCornerShape(20.dp),
                        color = cardBg,
                        border = BorderStroke(1.2.dp, ink.copy(alpha = 0.16f)),
                        shadowElevation = 2.dp,
                        modifier = Modifier.fillMaxWidth()
                    ) {
                        Column(
                            modifier = Modifier
                                .fillMaxWidth()
                                .padding(20.dp),
                            horizontalAlignment = Alignment.CenterHorizontally,
                            verticalArrangement = Arrangement.spacedBy(14.dp)
                        ) {
                            Box(modifier = Modifier.size(86.dp)) {
                                Box(
                                    modifier = Modifier
                                        .fillMaxSize()
                                        .clip(CircleShape)
                                        .background(GroovyButter)
                                        .border(2.5.dp, ink, CircleShape)
                                        .padding(3.dp),
                                    contentAlignment = Alignment.Center
                                ) {
                                    UserAvatar(
                                        name = userName,
                                        avatarUrl = avatarUrl,
                                        diameter = 78.dp
                                    )
                                }
                            }

                            Column(
                                modifier = Modifier.fillMaxWidth(),
                                horizontalAlignment = Alignment.CenterHorizontally,
                                verticalArrangement = Arrangement.spacedBy(3.dp)
                            ) {
                                Text(
                                    text = userName,
                                    fontSize = 18.sp,
                                    fontWeight = FontWeight.Bold,
                                    color = ink
                                )
                                if (userEmail.isNotBlank()) {
                                    Text(
                                        text = userEmail,
                                        fontSize = 13.sp,
                                        color = ink.copy(alpha = 0.70f)
                                    )
                                }
                            }

                            Surface(
                                onClick = { imagePicker.launch("image/*") },
                                enabled = !isUploading,
                                shape = CircleShape,
                                color = GroovyOrange,
                                border = BorderStroke(1.2.dp, ink),
                                shadowElevation = 2.dp,
                                modifier = Modifier.fillMaxWidth()
                            ) {
                                Row(
                                    modifier = Modifier
                                        .fillMaxWidth()
                                        .padding(vertical = 12.dp),
                                    verticalAlignment = Alignment.CenterVertically,
                                    horizontalArrangement = Arrangement.Center
                                ) {
                                    Text(
                                        text = if (isUploading) "Mengunggah..." else "Unggah Foto Profil",
                                        fontSize = 14.sp,
                                        fontWeight = FontWeight.Bold,
                                        color = Color.White
                                    )
                                    Spacer(Modifier.width(6.dp))
                                    GroovyRightArrowSticker()
                                }
                            }
                        }
                    }
                }

                item {
                    Surface(
                        shape = RoundedCornerShape(20.dp),
                        color = cardBg,
                        border = BorderStroke(1.2.dp, ink.copy(alpha = 0.16f)),
                        shadowElevation = 2.dp,
                        modifier = Modifier.fillMaxWidth()
                    ) {
                        Column(
                            modifier = Modifier
                                .fillMaxWidth()
                                .padding(18.dp),
                            verticalArrangement = Arrangement.spacedBy(12.dp)
                        ) {
                            Text(
                                text = "Informasi Pribadi",
                                fontSize = 17.sp,
                                fontWeight = FontWeight.ExtraBold,
                                color = ink
                            )

                            OutlinedTextField(
                                value = name,
                                onValueChange = { name = it },
                                label = { Text("Nama") },
                                singleLine = true,
                                enabled = !isUploading,
                                modifier = Modifier.fillMaxWidth()
                            )
                            OutlinedTextField(
                                value = bio,
                                onValueChange = { bio = it },
                                label = { Text("Bio") },
                                minLines = 3,
                                maxLines = 5,
                                enabled = !isUploading,
                                modifier = Modifier.fillMaxWidth()
                            )
                            OutlinedTextField(
                                value = phone,
                                onValueChange = { phone = it },
                                label = { Text("Nomor telepon") },
                                singleLine = true,
                                enabled = !isUploading,
                                modifier = Modifier.fillMaxWidth()
                            )
                            OutlinedTextField(
                                value = dateOfBirth,
                                onValueChange = { dateOfBirth = it },
                                label = { Text("Tanggal lahir (YYYY-MM-DD)") },
                                placeholder = { Text("1998-12-31") },
                                singleLine = true,
                                enabled = !isUploading,
                                modifier = Modifier.fillMaxWidth()
                            )
                            OutlinedTextField(
                                value = gender,
                                onValueChange = { gender = it },
                                label = { Text("Gender") },
                                singleLine = true,
                                enabled = !isUploading,
                                modifier = Modifier.fillMaxWidth()
                            )
                            OutlinedTextField(
                                value = city,
                                onValueChange = { city = it },
                                label = { Text("Kota") },
                                singleLine = true,
                                enabled = !isUploading,
                                modifier = Modifier.fillMaxWidth()
                            )
                            OutlinedTextField(
                                value = country,
                                onValueChange = { country = it },
                                label = { Text("Negara") },
                                singleLine = true,
                                enabled = !isUploading,
                                modifier = Modifier.fillMaxWidth()
                            )

                            Text(
                                text = "Email: $userEmail",
                                fontSize = 13.sp,
                                color = ink.copy(alpha = 0.65f)
                            )

                            Surface(
                                onClick = {
                                    val dateValid = dateOfBirth.isBlank() ||
                                        Regex("^\\d{4}-\\d{2}-\\d{2}$").matches(dateOfBirth)

                                    if (name.isBlank()) {
                                        localError = "Nama tidak boleh kosong."
                                    } else if (!dateValid) {
                                        localError = "Format tanggal lahir harus YYYY-MM-DD."
                                    } else {
                                        localError = null
                                        onSaveProfile(
                                            ProfileUpdateRequest(
                                                name = name.trim(),
                                                bio = bio,
                                                phone = phone,
                                                dateOfBirth = dateOfBirth,
                                                gender = gender,
                                                city = city,
                                                country = country,
                                                profileVersion = profileUser?.profileVersion
                                            )
                                        )
                                    }
                                },
                                enabled = !isUploading,
                                shape = CircleShape,
                                color = GroovySage,
                                border = BorderStroke(1.2.dp, ink),
                                shadowElevation = 2.dp,
                                modifier = Modifier.fillMaxWidth()
                            ) {
                                Box(
                                    modifier = Modifier
                                        .fillMaxWidth()
                                        .padding(vertical = 13.dp),
                                    contentAlignment = Alignment.Center
                                ) {
                                    Text(
                                        text = if (isUploading) "Menyimpan..." else "Simpan Perubahan",
                                        fontSize = 14.sp,
                                        fontWeight = FontWeight.Bold,
                                        color = GroovyInk
                                    )
                                }
                            }
                        }
                    }
                }

                val activeError = localError ?: errorMessage
                if (activeError != null) {
                    item {
                        Surface(
                            shape = RoundedCornerShape(14.dp),
                            color = GroovyOrange.copy(alpha = 0.12f),
                            border = BorderStroke(1.dp, GroovyOrange.copy(alpha = 0.5f)),
                            modifier = Modifier.fillMaxWidth()
                        ) {
                            Text(
                                text = activeError,
                                fontSize = 13.sp,
                                fontWeight = FontWeight.SemiBold,
                                color = GroovyOrange,
                                modifier = Modifier.padding(14.dp)
                            )
                        }
                    }
                }

                if (infoMessage != null) {
                    item {
                        Surface(
                            shape = RoundedCornerShape(14.dp),
                            color = GroovySage.copy(alpha = 0.22f),
                            border = BorderStroke(1.dp, GroovySage),
                            modifier = Modifier.fillMaxWidth()
                        ) {
                            Text(
                                text = infoMessage,
                                fontSize = 13.sp,
                                fontWeight = FontWeight.SemiBold,
                                color = GroovyInk,
                                modifier = Modifier.padding(14.dp)
                            )
                        }
                    }
                }

                item {
                    OutlinedButton(
                        onClick = onRefreshProfile,
                        enabled = !isUploading,
                        modifier = Modifier
                            .fillMaxWidth()
                            .height(48.dp),
                        shape = CircleShape,
                        border = BorderStroke(1.2.dp, ink.copy(alpha = 0.35f))
                    ) {
                        Text(
                            text = "Sinkronkan Profil (/auth/me)",
                            fontSize = 13.5.sp,
                            fontWeight = FontWeight.Bold,
                            color = ink
                        )
                    }
                }

                item {
                    TextButton(
                        onClick = onBack,
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(bottom = 24.dp)
                    ) {
                        Text(
                            text = "Kembali ke Profil",
                            fontSize = 14.sp,
                            fontWeight = FontWeight.Bold,
                            color = GroovyOrange
                        )
                    }
                }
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

@Composable
private fun GroovyBackArrowSticker() {
    Canvas(modifier = Modifier.size(18.dp)) {
        val w = size.width
        val h = size.height
        val stroke = Stroke(width = 1.8.dp.toPx(), cap = StrokeCap.Round, join = StrokeJoin.Round)
        drawLine(GroovyInk, Offset(w * 0.76f, h * 0.50f), Offset(w * 0.24f, h * 0.50f), stroke.width, StrokeCap.Round)
        drawLine(GroovyInk, Offset(w * 0.44f, h * 0.28f), Offset(w * 0.24f, h * 0.50f), stroke.width, StrokeCap.Round)
        drawLine(GroovyInk, Offset(w * 0.44f, h * 0.72f), Offset(w * 0.24f, h * 0.50f), stroke.width, StrokeCap.Round)
    }
}

@Composable
private fun GroovyRightArrowSticker() {
    Canvas(modifier = Modifier.size(16.dp)) {
        val w = size.width
        val h = size.height
        val stroke = Stroke(width = 1.8.dp.toPx(), cap = StrokeCap.Round, join = StrokeJoin.Round)
        drawLine(Color.White, Offset(w * 0.24f, h * 0.50f), Offset(w * 0.76f, h * 0.50f), stroke.width, StrokeCap.Round)
        drawLine(Color.White, Offset(w * 0.56f, h * 0.28f), Offset(w * 0.76f, h * 0.50f), stroke.width, StrokeCap.Round)
        drawLine(Color.White, Offset(w * 0.56f, h * 0.72f), Offset(w * 0.76f, h * 0.50f), stroke.width, StrokeCap.Round)
    }
}

@Composable
private fun GroovyHeartSticker() {
    Canvas(modifier = Modifier.size(18.dp)) {
        val w = size.width
        val h = size.height
        val cx = w * 0.50f
        val cy = h * 0.52f
        val r = w * 0.38f
        val heart = Path().apply {
            moveTo(cx, cy + r * 0.88f)
            cubicTo(cx - r * 1.15f, cy + r * 0.14f, cx - r * 1.10f, cy - r * 0.84f, cx, cy - r * 0.34f)
            cubicTo(cx + r * 1.10f, cy - r * 0.84f, cx + r * 1.15f, cy + r * 0.14f, cx, cy + r * 0.88f)
            close()
        }
        drawPath(heart, GroovyOrange)
        drawPath(heart, GroovyInk, style = Stroke(width = 1.2.dp.toPx(), cap = StrokeCap.Round, join = StrokeJoin.Round))
    }
}
