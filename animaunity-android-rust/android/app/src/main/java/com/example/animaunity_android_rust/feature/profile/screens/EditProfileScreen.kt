package com.example.animaunity_android_rust.feature.profile.screens

import android.content.ContentResolver
import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.net.Uri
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
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.offset
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.OutlinedTextFieldDefaults
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.StrokeJoin
import androidx.compose.ui.graphics.drawscope.DrawScope
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.animaunity_android_rust.AuthUser
import com.example.animaunity_android_rust.ProfileUpdateRequest
import com.example.animaunity_android_rust.core.designsystem.components.UiSymbol
import com.example.animaunity_android_rust.core.designsystem.components.UserAvatar
import com.example.animaunity_android_rust.core.designsystem.components.VectorSymbol
import com.example.animaunity_android_rust.core.designsystem.illustrations.GroovyBackdropStyle
import com.example.animaunity_android_rust.core.designsystem.illustrations.RetroGroovyCompactBackground
import java.io.ByteArrayOutputStream
import java.io.File
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext

// Palet 70s Retro Groovy (token tidak diubah)
private val GroovyInk = Color(0xFF2B231D)
private val GroovyOrange = Color(0xFFE85D3F)
private val GroovyButter = Color(0xFFFBE88E)
private val GroovyMarigold = Color(0xFFF59E2D)
private val GroovySage = Color(0xFF7FB8B0)

// Warna permukaan khusus layar ini (krem lembut sesuai mockup)
private val GroovyCardCream = Color(0xFFFFF7E8)

private const val BIO_MAX_LENGTH = 150
private const val MAX_AVATAR_SIZE_BYTES = 5L * 1024L * 1024L
private val AvatarOuter = 150.dp

enum class FavoritePetStatus { Healthy, Care }

/** Model tampilan kartu "Hewan Kesayangan". [imageUrl] null = placeholder polos + emoji. */
data class FavoritePetUi(
    val name: String,
    val kind: String,
    val ageLabel: String,
    val status: FavoritePetStatus = FavoritePetStatus.Healthy,
    val imageUrl: String? = null
)

// Data contoh sesuai mockup; ganti dengan data asli lewat parameter favoritePets.
private val DefaultFavoritePets = listOf(
    FavoritePetUi("Mochi", "Kucing", "2 tahun", FavoritePetStatus.Healthy),
    FavoritePetUi("Bruno", "Anjing", "4 tahun", FavoritePetStatus.Care)
)

/**
 * Halaman Edit Profile.
 *
 * [headerDecor] / [footerDecor] = ilustrasi dekoratif (bunga, pelangi, awan) sebagai URL (String)
 * atau resource drawable (Int). Null = tanpa dekorasi. Tidak digambar via Canvas.
 * [username] hanya ditampilkan (read-only) karena ProfileUpdateRequest belum memuat username.
 */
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
    onBack: () -> Unit,
    username: String? = null,
    favoritePets: List<FavoritePetUi> = DefaultFavoritePets,
    headerDecor: Any? = null,
    footerDecor: Any? = null,
    onSeeAllPets: () -> Unit = {},
    onEditPet: (FavoritePetUi) -> Unit = {}
) {
    val context = LocalContext.current
    val scheme = MaterialTheme.colorScheme
    val isDark = scheme.background.red < 0.25f
    val ink = if (isDark) scheme.onBackground else GroovyInk
    val cardBg = if (isDark) scheme.surface else GroovyCardCream

    var localError by rememberSaveable { mutableStateOf<String?>(null) }
    var pendingAvatarFile by remember { mutableStateOf<File?>(null) }
    var cropBitmap by remember { mutableStateOf<Bitmap?>(null) }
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
                val tempFile = copyAvatarToCache(
                    contentResolver = context.contentResolver,
                    uri = uri,
                    cacheDir = context.cacheDir,
                )
                pendingAvatarFile?.delete()
                pendingAvatarFile = tempFile
            } catch (error: Exception) {
                localError = error.message ?: "Gagal menyiapkan file gambar."
            }
        }
    }

    // Satu jalur simpan untuk tombol centang (atas) dan "Simpan Perubahan" (bawah).
    val submit: () -> Unit = {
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
    }
    val pickPhoto: () -> Unit = { imagePicker.launch("image/*") }
    val activeError = localError ?: errorMessage

    LaunchedEffect(pendingAvatarFile) {
        val source = pendingAvatarFile
        if (source == null) {
            cropBitmap = null
        } else {
            val decoded = withContext(Dispatchers.IO) {
                BitmapFactory.decodeFile(source.absolutePath)
            }
            if (decoded == null) {
                source.delete()
                pendingAvatarFile = null
                localError = "Gambar tidak dapat dibaca. Silakan pilih foto lain."
            } else {
                cropBitmap = decoded
            }
        }
    }

    cropBitmap?.let { bitmap ->
        AvatarCropDialog(
            bitmap = bitmap,
            onDismiss = {
                pendingAvatarFile?.delete()
                pendingAvatarFile = null
                cropBitmap = null
            },
            onConfirm = { cropped ->
                val source = pendingAvatarFile
                var output: File? = null
                try {
                    output = writeCroppedAvatarToCache(cropped, context.cacheDir)
                    onUploadAvatarFile(output.absolutePath)
                    localError = null
                } catch (error: Exception) {
                    output?.delete()
                    localError = error.message ?: "Gagal menyiapkan foto hasil crop."
                } finally {
                    source?.delete()
                    pendingAvatarFile = null
                    cropBitmap = null
                }
            }
        )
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
            EditTopBar(
                ink = ink,
                saveEnabled = !isUploading,
                onBack = onBack,
                onSave = submit
            )

            LazyColumn(
                modifier = Modifier
                    .weight(1f)
                    .fillMaxWidth(),
                contentPadding = PaddingValues(bottom = 16.dp)
            ) {
                item {
                    EditAvatarSection(
                        userName = userName,
                        avatarUrl = avatarUrl,
                        isUploading = isUploading,
                        decor = headerDecor,
                        onPickPhoto = pickPhoto
                    )
                }

                item {
                    Column(
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(horizontal = 20.dp),
                        verticalArrangement = Arrangement.spacedBy(14.dp)
                    ) {
                        LabeledField(
                            label = "Nama Lengkap",
                            value = name,
                            onValueChange = { name = it },
                            ink = ink,
                            cardBg = cardBg,
                            enabled = !isUploading,
                            leadingIcon = { PersonIcon(ink.copy(alpha = 0.80f)) }
                        )

                        if (username != null) {
                            LabeledField(
                                label = "Username",
                                value = username,
                                onValueChange = {},
                                ink = ink,
                                cardBg = cardBg,
                                enabled = false,
                                leadingIcon = {
                                    Text(
                                        text = "@",
                                        fontSize = 20.sp,
                                        fontWeight = FontWeight.Bold,
                                        color = ink.copy(alpha = 0.80f)
                                    )
                                }
                            )
                        }

                        Column(verticalArrangement = Arrangement.spacedBy(4.dp)) {
                            LabeledField(
                                label = "Bio",
                                value = bio,
                                onValueChange = { new ->
                                    // Batas 150 karakter; bio lama yang lebih panjang tidak dipotong paksa.
                                    if (new.length <= BIO_MAX_LENGTH || new.length < bio.length) bio = new
                                },
                                ink = ink,
                                cardBg = cardBg,
                                enabled = !isUploading,
                                singleLine = false,
                                minLines = 3,
                                maxLines = 5
                            )
                            Text(
                                text = "${bio.length}/$BIO_MAX_LENGTH",
                                fontSize = 12.sp,
                                color = ink.copy(alpha = 0.60f),
                                modifier = Modifier.align(Alignment.End)
                            )
                        }

                        LabeledField(
                            label = "Nomor telepon",
                            value = phone,
                            onValueChange = { phone = it },
                            ink = ink,
                            cardBg = cardBg,
                            enabled = !isUploading
                        )
                        LabeledField(
                            label = "Tanggal lahir (YYYY-MM-DD)",
                            value = dateOfBirth,
                            onValueChange = { dateOfBirth = it },
                            ink = ink,
                            cardBg = cardBg,
                            enabled = !isUploading,
                            placeholder = "1998-12-31"
                        )
                        LabeledField(
                            label = "Gender",
                            value = gender,
                            onValueChange = { gender = it },
                            ink = ink,
                            cardBg = cardBg,
                            enabled = !isUploading
                        )
                        LabeledField(
                            label = "Kota",
                            value = city,
                            onValueChange = { city = it },
                            ink = ink,
                            cardBg = cardBg,
                            enabled = !isUploading
                        )
                        LabeledField(
                            label = "Negara",
                            value = country,
                            onValueChange = { country = it },
                            ink = ink,
                            cardBg = cardBg,
                            enabled = !isUploading
                        )

                        Text(
                            text = "Email: $userEmail",
                            fontSize = 13.sp,
                            color = ink.copy(alpha = 0.65f)
                        )

                        if (favoritePets.isNotEmpty()) {
                            FavoritePetsSection(
                                pets = favoritePets,
                                ink = ink,
                                cardBg = cardBg,
                                onSeeAll = onSeeAllPets,
                                onEditPet = onEditPet
                            )
                        }

                        OutlinedButton(
                            onClick = onRefreshProfile,
                            enabled = !isUploading,
                            modifier = Modifier
                                .fillMaxWidth()
                                .height(46.dp),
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
                }
            }

            EditBottomBar(
                errorText = activeError,
                infoText = infoMessage,
                isUploading = isUploading,
                ink = ink,
                decor = footerDecor,
                onSave = submit
            )
        }
    }
}

// ───────────────────────────── Bar atas & bawah ─────────────────────────────

@Composable
private fun EditTopBar(
    ink: Color,
    saveEnabled: Boolean,
    onBack: () -> Unit,
    onSave: () -> Unit
) {
    Box(
        modifier = Modifier
            .fillMaxWidth()
            .padding(horizontal = 16.dp, vertical = 10.dp)
    ) {
        Box(
            modifier = Modifier
                .align(Alignment.CenterStart)
                .size(40.dp)
                .clip(CircleShape)
                .clickable(role = Role.Button, onClick = onBack),
            contentAlignment = Alignment.Center
        ) {
            BackChevron(ink)
        }

        Text(
            text = "Edit Profile",
            fontSize = 22.sp,
            fontWeight = FontWeight.ExtraBold,
            color = ink,
            modifier = Modifier.align(Alignment.Center)
        )

        Surface(
            onClick = onSave,
            enabled = saveEnabled,
            shape = CircleShape,
            color = if (saveEnabled) GroovyOrange else GroovyOrange.copy(alpha = 0.5f),
            shadowElevation = 3.dp,
            modifier = Modifier
                .align(Alignment.CenterEnd)
                .size(44.dp)
        ) {
            Box(modifier = Modifier.fillMaxSize(), contentAlignment = Alignment.Center) {
                CheckIcon()
            }
        }
    }
}

@Composable
private fun EditBottomBar(
    errorText: String?,
    infoText: String?,
    isUploading: Boolean,
    ink: Color,
    decor: Any?,
    onSave: () -> Unit
) {
    Box(modifier = Modifier.fillMaxWidth()) {
        if (decor != null) {
            coil.compose.SubcomposeAsyncImage(
                model = decor,
                contentDescription = null,
                contentScale = ContentScale.Crop,
                alignment = Alignment.BottomCenter,
                modifier = Modifier.matchParentSize()
            )
        }

        Column(
            modifier = Modifier
                .fillMaxWidth()
                .navigationBarsPadding()
                .padding(horizontal = 24.dp)
                .padding(top = 12.dp, bottom = 16.dp),
            verticalArrangement = Arrangement.spacedBy(10.dp)
        ) {
            if (errorText != null) MessageBanner(text = errorText, isError = true, ink = ink)
            if (infoText != null) MessageBanner(text = infoText, isError = false, ink = ink)

            Surface(
                onClick = onSave,
                enabled = !isUploading,
                shape = CircleShape,
                color = if (isUploading) GroovyOrange.copy(alpha = 0.6f) else GroovyOrange,
                shadowElevation = 4.dp,
                modifier = Modifier
                    .fillMaxWidth()
                    .height(52.dp)
            ) {
                Box(modifier = Modifier.fillMaxSize(), contentAlignment = Alignment.Center) {
                    Text(
                        text = if (isUploading) "Menyimpan..." else "Simpan Perubahan",
                        fontSize = 16.sp,
                        fontWeight = FontWeight.Bold,
                        color = Color.White
                    )
                }
            }
        }
    }
}

@Composable
private fun MessageBanner(text: String, isError: Boolean, ink: Color) {
    val accent = if (isError) GroovyOrange else GroovySage
    Surface(
        shape = RoundedCornerShape(14.dp),
        color = accent.copy(alpha = if (isError) 0.12f else 0.22f),
        border = BorderStroke(1.dp, accent.copy(alpha = if (isError) 0.5f else 1f)),
        modifier = Modifier.fillMaxWidth()
    ) {
        Text(
            text = text,
            fontSize = 13.sp,
            fontWeight = FontWeight.SemiBold,
            color = if (isError) GroovyOrange else ink,
            modifier = Modifier.padding(12.dp)
        )
    }
}

// ───────────────────────────── Avatar ─────────────────────────────

@Composable
private fun EditAvatarSection(
    userName: String,
    avatarUrl: String?,
    isUploading: Boolean,
    decor: Any?,
    onPickPhoto: () -> Unit
) {
    Box(
        modifier = Modifier
            .fillMaxWidth()
            .height(232.dp)
    ) {
        if (decor != null) {
            coil.compose.SubcomposeAsyncImage(
                model = decor,
                contentDescription = null,
                contentScale = ContentScale.Crop,
                alignment = Alignment.TopCenter,
                modifier = Modifier.matchParentSize()
            )
        }

        Column(
            modifier = Modifier
                .fillMaxWidth()
                .padding(top = 6.dp),
            horizontalAlignment = Alignment.CenterHorizontally
        ) {
            Box(modifier = Modifier.size(AvatarOuter)) {
                Box(
                    modifier = Modifier
                        .fillMaxSize()
                        .clip(CircleShape)
                        .background(GroovyButter)
                        .border(
                            width = 4.dp,
                            brush = Brush.sweepGradient(
                                listOf(GroovyMarigold, GroovyOrange, GroovyButter, GroovyMarigold)
                            ),
                            shape = CircleShape
                        )
                        .padding(6.dp),
                    contentAlignment = Alignment.Center
                ) {
                    UserAvatar(
                        name = userName,
                        avatarUrl = avatarUrl,
                        diameter = AvatarOuter - 20.dp
                    )
                }

                Surface(
                    onClick = onPickPhoto,
                    enabled = !isUploading,
                    shape = CircleShape,
                    color = Color.White,
                    shadowElevation = 3.dp,
                    modifier = Modifier
                        .align(Alignment.BottomEnd)
                        .offset(x = (-2).dp, y = (-2).dp)
                        .size(40.dp)
                ) {
                    Box(modifier = Modifier.fillMaxSize(), contentAlignment = Alignment.Center) {
                        PencilIcon(GroovyInk, 20.dp)
                    }
                }
            }

            Spacer(Modifier.height(12.dp))

            Surface(
                onClick = onPickPhoto,
                enabled = !isUploading,
                shape = CircleShape,
                color = if (isUploading) GroovyOrange.copy(alpha = 0.6f) else GroovyOrange,
                shadowElevation = 3.dp,
                modifier = Modifier
                    .width(170.dp)
                    .height(42.dp)
            ) {
                Box(modifier = Modifier.fillMaxSize(), contentAlignment = Alignment.Center) {
                    Text(
                        text = if (isUploading) "Mengunggah..." else "Ubah Foto",
                        fontSize = 14.sp,
                        fontWeight = FontWeight.Bold,
                        color = Color.White
                    )
                }
            }
        }
    }
}

// ───────────────────────────── Field ─────────────────────────────

@Composable
private fun LabeledField(
    label: String,
    value: String,
    onValueChange: (String) -> Unit,
    ink: Color,
    cardBg: Color,
    modifier: Modifier = Modifier,
    enabled: Boolean = true,
    placeholder: String? = null,
    singleLine: Boolean = true,
    minLines: Int = 1,
    maxLines: Int = if (singleLine) 1 else 5,
    leadingIcon: (@Composable () -> Unit)? = null
) {
    Column(
        modifier = modifier.fillMaxWidth(),
        verticalArrangement = Arrangement.spacedBy(6.dp)
    ) {
        Text(
            text = label,
            fontSize = 15.sp,
            fontWeight = FontWeight.Bold,
            color = ink
        )
        OutlinedTextField(
            value = value,
            onValueChange = onValueChange,
            enabled = enabled,
            singleLine = singleLine,
            minLines = minLines,
            maxLines = maxLines,
            placeholder = if (placeholder != null) {
                { Text(placeholder, color = ink.copy(alpha = 0.40f)) }
            } else null,
            leadingIcon = leadingIcon,
            shape = RoundedCornerShape(18.dp),
            colors = OutlinedTextFieldDefaults.colors(
                focusedTextColor = ink,
                unfocusedTextColor = ink,
                disabledTextColor = ink.copy(alpha = 0.70f),
                focusedContainerColor = cardBg,
                unfocusedContainerColor = cardBg,
                disabledContainerColor = cardBg,
                focusedBorderColor = GroovyOrange,
                unfocusedBorderColor = ink.copy(alpha = 0.14f),
                disabledBorderColor = ink.copy(alpha = 0.10f),
                cursorColor = GroovyOrange
            ),
            modifier = Modifier.fillMaxWidth()
        )
    }
}

// ───────────────────────────── Hewan kesayangan ─────────────────────────────

@Composable
private fun FavoritePetsSection(
    pets: List<FavoritePetUi>,
    ink: Color,
    cardBg: Color,
    onSeeAll: () -> Unit,
    onEditPet: (FavoritePetUi) -> Unit
) {
    Column(verticalArrangement = Arrangement.spacedBy(10.dp)) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Text(
                text = "Hewan Kesayangan",
                fontSize = 16.sp,
                fontWeight = FontWeight.ExtraBold,
                color = ink
            )
            Row(
                modifier = Modifier
                    .clip(CircleShape)
                    .clickable(role = Role.Button, onClick = onSeeAll)
                    .padding(horizontal = 6.dp, vertical = 4.dp),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(4.dp)
            ) {
                Text(
                    text = "Lihat Semua",
                    fontSize = 12.sp,
                    fontWeight = FontWeight.SemiBold,
                    color = GroovyOrange
                )
                VectorSymbol(
                    symbol = UiSymbol.ArrowRight,
                    tint = GroovyOrange,
                    size = 12.dp
                )
            }
        }

        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.spacedBy(12.dp)
        ) {
            pets.take(2).forEach { pet ->
                FavoritePetCard(
                    pet = pet,
                    ink = ink,
                    cardBg = cardBg,
                    onEdit = { onEditPet(pet) },
                    modifier = Modifier.weight(1f)
                )
            }
            if (pets.size == 1) Spacer(Modifier.weight(1f))
        }
    }
}

@Composable
private fun FavoritePetCard(
    pet: FavoritePetUi,
    ink: Color,
    cardBg: Color,
    onEdit: () -> Unit,
    modifier: Modifier = Modifier
) {
    val kind = pet.kind.lowercase()
    val accent = when (kind) {
        "kucing" -> Color(0xFFE8B76D)
        "anjing" -> Color(0xFF8FC5A5)
        else -> GroovySage
    }
    val emoji = when (kind) {
        "kucing" -> "🐱"
        "anjing" -> "🐶"
        else -> "🐾"
    }
    val imageUrl = pet.imageUrl

    Surface(
        modifier = modifier,
        shape = RoundedCornerShape(18.dp),
        color = cardBg,
        border = BorderStroke(1.dp, ink.copy(alpha = 0.10f)),
        shadowElevation = 2.dp
    ) {
        Column(
            modifier = Modifier.padding(8.dp),
            verticalArrangement = Arrangement.spacedBy(8.dp)
        ) {
            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .height(92.dp)
                    .clip(RoundedCornerShape(14.dp))
            ) {
                if (imageUrl != null) {
                    coil.compose.SubcomposeAsyncImage(
                        model = imageUrl,
                        contentDescription = pet.name,
                        contentScale = ContentScale.Crop,
                        modifier = Modifier.fillMaxSize()
                    )
                } else {
                    Box(
                        modifier = Modifier
                            .fillMaxSize()
                            .background(accent.copy(alpha = 0.35f)),
                        contentAlignment = Alignment.Center
                    ) {
                        Text(emoji, fontSize = 38.sp)
                    }
                }

                Surface(
                    onClick = onEdit,
                    shape = CircleShape,
                    color = Color.White.copy(alpha = 0.95f),
                    shadowElevation = 2.dp,
                    modifier = Modifier
                        .align(Alignment.TopEnd)
                        .padding(6.dp)
                        .size(28.dp)
                ) {
                    Box(modifier = Modifier.fillMaxSize(), contentAlignment = Alignment.Center) {
                        PencilIcon(GroovyInk, 14.dp)
                    }
                }
            }

            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Text(
                    text = pet.name,
                    fontSize = 15.sp,
                    fontWeight = FontWeight.ExtraBold,
                    color = ink,
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis,
                    modifier = Modifier.weight(1f, fill = false)
                )
                StatusChip(pet.status)
            }

            Text(
                text = "${pet.ageLabel} • ${pet.kind}",
                fontSize = 12.sp,
                color = ink.copy(alpha = 0.65f),
                maxLines = 1,
                overflow = TextOverflow.Ellipsis
            )
        }
    }
}

@Composable
private fun StatusChip(status: FavoritePetStatus) {
    val (label, color) = when (status) {
        FavoritePetStatus.Healthy -> "Sehat" to GroovySage
        FavoritePetStatus.Care -> "Perawatan" to GroovyMarigold
    }
    Box(
        modifier = Modifier
            .padding(start = 6.dp)
            .clip(CircleShape)
            .background(color.copy(alpha = 0.35f))
            .padding(horizontal = 8.dp, vertical = 3.dp)
    ) {
        Text(
            text = label,
            fontSize = 11.sp,
            fontWeight = FontWeight.Bold,
            color = GroovyInk,
            maxLines = 1
        )
    }
}

// ───────────────────────────── Ikon garis ─────────────────────────────

@Composable
private fun LineIcon(
    modifier: Modifier = Modifier,
    size: Dp = 24.dp,
    strokeWidth: Dp = 1.7.dp,
    block: DrawScope.(stroke: Stroke) -> Unit
) {
    Canvas(modifier = modifier.size(size)) {
        this.block(Stroke(width = strokeWidth.toPx(), cap = StrokeCap.Round, join = StrokeJoin.Round))
    }
}

@Composable
private fun BackChevron(tint: Color) = LineIcon(strokeWidth = 2.2.dp) { s ->
    val w = size.width
    val h = size.height
    val chevron = Path().apply {
        moveTo(w * 0.62f, h * 0.22f)
        lineTo(w * 0.34f, h * 0.50f)
        lineTo(w * 0.62f, h * 0.78f)
    }
    drawPath(chevron, tint, style = s)
}

@Composable
private fun CheckIcon() = LineIcon(strokeWidth = 2.6.dp) { s ->
    val w = size.width
    val h = size.height
    val tick = Path().apply {
        moveTo(w * 0.24f, h * 0.52f)
        lineTo(w * 0.43f, h * 0.70f)
        lineTo(w * 0.76f, h * 0.32f)
    }
    drawPath(tick, Color.White, style = s)
}

@Composable
private fun PencilIcon(tint: Color, iconSize: Dp) = LineIcon(size = iconSize) { s ->
    val w = size.width
    val h = size.height
    val body = Path().apply {
        moveTo(w * 0.22f, h * 0.78f)
        lineTo(w * 0.28f, h * 0.58f)
        lineTo(w * 0.62f, h * 0.24f)
        lineTo(w * 0.76f, h * 0.38f)
        lineTo(w * 0.42f, h * 0.72f)
        close()
    }
    drawPath(body, tint, style = s)
    drawLine(tint, Offset(w * 0.54f, h * 0.32f), Offset(w * 0.68f, h * 0.46f), s.width, StrokeCap.Round)
}

@Composable
private fun PersonIcon(tint: Color) = LineIcon { s ->
    val w = size.width
    val h = size.height
    drawCircle(tint, w * 0.17f, Offset(w * 0.5f, h * 0.32f), style = s)
    val shoulders = Path().apply {
        moveTo(w * 0.20f, h * 0.84f)
        cubicTo(w * 0.20f, h * 0.56f, w * 0.80f, h * 0.56f, w * 0.80f, h * 0.84f)
    }
    drawPath(shoulders, tint, style = s)
}

private fun writeCroppedAvatarToCache(bitmap: Bitmap, cacheDir: File): File {
    val maxDimension = 1024
    val outputBitmap = if (bitmap.width > maxDimension || bitmap.height > maxDimension) {
        val scale = maxDimension.toFloat() / maxOf(bitmap.width, bitmap.height)
        Bitmap.createScaledBitmap(
            bitmap,
            (bitmap.width * scale).toInt().coerceAtLeast(1),
            (bitmap.height * scale).toInt().coerceAtLeast(1),
            true
        )
    } else {
        bitmap
    }

    val tempFile = File.createTempFile("avatar_cropped_", ".jpg", cacheDir)
    try {
        var encoded: ByteArray? = null
        for (quality in listOf(92, 85, 78, 70, 62)) {
            val stream = ByteArrayOutputStream()
            outputBitmap.compress(Bitmap.CompressFormat.JPEG, quality, stream)
            val candidate = stream.toByteArray()
            if (candidate.size <= MAX_AVATAR_SIZE_BYTES) {
                encoded = candidate
                break
            }
        }

        val bytes = encoded
            ?: throw IllegalArgumentException("Hasil crop terlalu besar untuk diunggah.")

        tempFile.writeBytes(bytes)
        if (tempFile.length() == 0L || tempFile.length() > MAX_AVATAR_SIZE_BYTES) {
            throw IllegalArgumentException("Ukuran foto hasil crop tidak valid.")
        }
        return tempFile
    } catch (error: Exception) {
        tempFile.delete()
        throw error
    } finally {
        if (outputBitmap !== bitmap) outputBitmap.recycle()
    }
}

private fun copyAvatarToCache(
    contentResolver: ContentResolver,
    uri: Uri,
    cacheDir: File,
): File {
    val mimeType = contentResolver.getType(uri)
        ?.substringBefore(';')
        ?.trim()
        ?.lowercase()
        ?: throw IllegalArgumentException("Format gambar tidak dapat dikenali.")

    val extension = when (mimeType) {
        "image/jpeg", "image/jpg" -> "jpg"
        "image/png" -> "png"
        "image/webp" -> "webp"
        else -> throw IllegalArgumentException(
            "Format avatar harus JPG, JPEG, PNG, atau WebP."
        )
    }

    val input = contentResolver.openInputStream(uri)
        ?: throw IllegalStateException("File gambar tidak dapat dibuka.")

    val tempFile = File.createTempFile("avatar_upload_", ".$extension", cacheDir)

    try {
        input.use { source ->
            tempFile.outputStream().buffered().use { output ->
                val buffer = ByteArray(8 * 1024)
                var totalBytes = 0L

                while (true) {
                    val bytesRead = source.read(buffer)
                    if (bytesRead < 0) break
                    if (bytesRead == 0) continue

                    totalBytes += bytesRead
                    if (totalBytes > MAX_AVATAR_SIZE_BYTES) {
                        throw IllegalArgumentException("Ukuran avatar maksimal 5 MB.")
                    }

                    output.write(buffer, 0, bytesRead)
                }
            }
        }

        if (tempFile.length() == 0L) {
            throw IllegalArgumentException("File gambar kosong.")
        }

        return tempFile
    } catch (error: Exception) {
        tempFile.delete()
        throw error
    }
}
