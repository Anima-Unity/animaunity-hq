package com.example.animaunity_android_rust.feature.security.screens

import android.content.Intent
import android.net.Uri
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
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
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
import androidx.compose.ui.platform.LocalClipboardManager
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.AnnotatedString
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.animaunity_android_rust.SessionItem
import com.example.animaunity_android_rust.core.designsystem.components.AnimaOtpField
import com.example.animaunity_android_rust.core.designsystem.components.AnimaQrCode
import com.example.animaunity_android_rust.core.designsystem.components.OTP_LENGTH
import com.example.animaunity_android_rust.core.designsystem.illustrations.GroovyBackdropStyle
import com.example.animaunity_android_rust.core.designsystem.illustrations.RetroGroovyCompactBackground

private val GroovyInk = Color(0xFF2B231D)
private val GroovyOrange = Color(0xFFE85D3F)
private val GroovyMarigold = Color(0xFFF59E2D)
private val GroovyButter = Color(0xFFFBE88E)
private val GroovySage = Color(0xFF7FB8B0)
private val GroovySurface = Color(0xFFFFFFFF)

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
    val isDark = scheme.background.red < 0.25f
    val ink = if (isDark) scheme.onBackground else GroovyInk
    val cardBg = if (isDark) scheme.surface else GroovySurface

    val clipboard = LocalClipboardManager.current
    var otpInput by rememberSaveable { mutableStateOf("") }
    var appLaunchError by rememberSaveable { mutableStateOf<String?>(null) }

    RetroGroovyCompactBackground(
        style = GroovyBackdropStyle.ContentSubtle,
        modifier = Modifier.fillMaxSize()
    ) {
        Column(
            modifier = Modifier
                .fillMaxSize()
                .statusBarsPadding()
        ) {
            // ── Top Bar 70s Retro Groovy ──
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
                        .clickable(role = androidx.compose.ui.semantics.Role.Button, onClick = onBack),
                    contentAlignment = Alignment.Center
                ) {
                    GroovyBackArrowSticker()
                }

                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(6.dp)
                ) {
                    Text(
                        text = "Keamanan Akun",
                        fontSize = 20.sp,
                        fontWeight = FontWeight.ExtraBold,
                        color = ink
                    )
                    GroovyShieldSticker()
                }
            }

            LazyColumn(
                modifier = Modifier
                    .weight(1f)
                    .fillMaxWidth(),
                contentPadding = PaddingValues(horizontal = 16.dp, vertical = 8.dp),
                verticalArrangement = Arrangement.spacedBy(14.dp)
            ) {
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

                val combinedError = appLaunchError ?: errorMessage
                if (combinedError != null) {
                    item {
                        Surface(
                            shape = RoundedCornerShape(14.dp),
                            color = GroovyOrange.copy(alpha = 0.12f),
                            border = BorderStroke(1.dp, GroovyOrange.copy(alpha = 0.5f)),
                            modifier = Modifier.fillMaxWidth()
                        ) {
                            Text(
                                text = combinedError,
                                fontSize = 13.sp,
                                fontWeight = FontWeight.SemiBold,
                                color = GroovyOrange,
                                modifier = Modifier.padding(14.dp)
                            )
                        }
                    }
                }

                // Bagian 1: Multi-Factor Authentication (MFA)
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
                            verticalArrangement = Arrangement.spacedBy(14.dp)
                        ) {
                            Text(
                                text = "Verifikasi Dua Langkah (2FA / TOTP)",
                                fontSize = 16.sp,
                                fontWeight = FontWeight.ExtraBold,
                                color = ink
                            )
                            Text(
                                text = if (mfaEnabled) {
                                    "Status: AKTIF — Akun dilindungi kode OTP 6 digit."
                                } else {
                                    "Status: NONAKTIF — Aktifkan Google Authenticator untuk keamanan ekstra."
                                },
                                fontSize = 13.sp,
                                fontWeight = FontWeight.Medium,
                                color = if (mfaEnabled) GroovyOrange else ink.copy(alpha = 0.70f)
                            )

                            if (!mfaEnabled) {
                                if (mfaSetupSecret.isNullOrBlank()) {
                                    Surface(
                                        onClick = onSetupMfa,
                                        enabled = !isLoading,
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
                                                text = "Mulai Setup 2FA",
                                                fontSize = 14.sp,
                                                fontWeight = FontWeight.Bold,
                                                color = Color.White
                                            )
                                        }
                                    }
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
                                                fontSize = 12.sp,
                                                color = ink.copy(alpha = 0.70f)
                                            )
                                        }

                                        OutlinedButton(
                                            onClick = {
                                                appLaunchError = null
                                                try {
                                                    val intent = Intent(Intent.ACTION_VIEW, Uri.parse(mfaSetupQrUrl))
                                                    context.startActivity(intent)
                                                } catch (_: Exception) {
                                                    appLaunchError = "Aplikasi autentikator tidak dapat dibuka. Gunakan QR code atau salin secret secara manual."
                                                }
                                            },
                                            modifier = Modifier
                                                .fillMaxWidth()
                                                .height(48.dp),
                                            shape = CircleShape,
                                            border = BorderStroke(1.2.dp, ink.copy(alpha = 0.35f))
                                        ) {
                                            Text(
                                                text = "Buka Aplikasi Autentikator",
                                                fontSize = 13.5.sp,
                                                fontWeight = FontWeight.Bold,
                                                color = ink
                                            )
                                        }
                                    }

                                    Text(
                                        text = "Secret Key (Manual): $mfaSetupSecret",
                                        fontSize = 12.sp,
                                        fontWeight = FontWeight.Bold,
                                        color = ink
                                    )
                                    Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                                        TextButton(onClick = {
                                            clipboard.setText(AnnotatedString(mfaSetupSecret))
                                        }) {
                                            Text("Salin Secret", color = GroovyOrange, fontWeight = FontWeight.Bold)
                                        }
                                        if (!mfaSetupQrUrl.isNullOrBlank()) {
                                            TextButton(onClick = {
                                                clipboard.setText(AnnotatedString(mfaSetupQrUrl))
                                            }) {
                                                Text("Salin URI OTPAuth", color = GroovyOrange, fontWeight = FontWeight.Bold)
                                            }
                                        }
                                    }

                                    Text(
                                        text = "Masukkan 6 digit kode dari autentikator",
                                        fontSize = 13.sp,
                                        fontWeight = FontWeight.Bold,
                                        color = ink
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

                                    Surface(
                                        onClick = {
                                            if (otpInput.length == OTP_LENGTH) {
                                                onVerifyEnableMfa(otpInput)
                                                otpInput = ""
                                            }
                                        },
                                        enabled = otpInput.length == OTP_LENGTH && !isLoading,
                                        shape = CircleShape,
                                        color = if (otpInput.length == OTP_LENGTH) GroovyOrange else ink.copy(alpha = 0.15f),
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
                                                text = "Verifikasi & Aktifkan 2FA",
                                                fontSize = 14.sp,
                                                fontWeight = FontWeight.Bold,
                                                color = if (otpInput.length == OTP_LENGTH) Color.White else ink.copy(alpha = 0.4f)
                                            )
                                        }
                                    }
                                }
                            } else {
                                Text(
                                    text = "Masukkan 6 digit kode OTP untuk menonaktifkan 2FA",
                                    fontSize = 13.sp,
                                    fontWeight = FontWeight.Bold,
                                    color = ink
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
                                        .height(48.dp),
                                    shape = CircleShape,
                                    border = BorderStroke(1.2.dp, GroovyOrange),
                                    colors = ButtonDefaults.outlinedButtonColors(contentColor = GroovyOrange)
                                ) {
                                    Text(
                                        text = "Nonaktifkan 2FA",
                                        fontSize = 13.5.sp,
                                        fontWeight = FontWeight.Bold
                                    )
                                }
                            }
                        }
                    }
                }

                // Bagian 2: Manajemen Sesi Aktif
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
                            verticalArrangement = Arrangement.spacedBy(14.dp)
                        ) {
                            Row(
                                modifier = Modifier.fillMaxWidth(),
                                horizontalArrangement = Arrangement.SpaceBetween,
                                verticalAlignment = Alignment.CenterVertically
                            ) {
                                Text(
                                    text = "Sesi Perangkat Aktif (${sessions.size}/$maxSessions)",
                                    fontSize = 16.sp,
                                    fontWeight = FontWeight.ExtraBold,
                                    color = ink
                                )
                                TextButton(onClick = onRefreshSessions, enabled = !isLoading) {
                                    Text("Muat Ulang", color = GroovyOrange, fontWeight = FontWeight.Bold)
                                }
                            }

                            if (sessions.isEmpty()) {
                                Text(
                                    text = "Belum ada data sesi aktif atau belum dimuat.",
                                    fontSize = 12.5.sp,
                                    color = ink.copy(alpha = 0.65f)
                                )
                            } else {
                                sessions.forEachIndexed { index, session ->
                                    if (index > 0) {
                                        HorizontalDivider(color = ink.copy(alpha = 0.12f))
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
                                                fontSize = 13.5.sp,
                                                fontWeight = FontWeight.Bold,
                                                color = ink
                                            )
                                            Text(
                                                text = "ID: ${session.id.take(8)}… • Dibuat: ${session.createdAt.take(19)}",
                                                fontSize = 11.5.sp,
                                                color = ink.copy(alpha = 0.65f)
                                            )
                                        }
                                        TextButton(
                                            onClick = { onRevokeSession(session.id) },
                                            enabled = !isLoading
                                        ) {
                                            Text("Putus", color = GroovyOrange, fontWeight = FontWeight.Bold)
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
                                shape = CircleShape,
                                border = BorderStroke(1.2.dp, ink.copy(alpha = 0.35f))
                            ) {
                                Text(
                                    text = "Keluar dari Perangkat Lain",
                                    fontSize = 13.5.sp,
                                    fontWeight = FontWeight.Bold,
                                    color = ink
                                )
                            }

                            OutlinedButton(
                                onClick = onRevokeAllSessions,
                                enabled = !isLoading,
                                modifier = Modifier
                                    .fillMaxWidth()
                                    .height(48.dp),
                                shape = CircleShape,
                                border = BorderStroke(1.2.dp, GroovyOrange),
                                colors = ButtonDefaults.outlinedButtonColors(contentColor = GroovyOrange)
                            ) {
                                Text(
                                    text = "Cabut Semua Sesi (Logout Everywhere)",
                                    fontSize = 13.5.sp,
                                    fontWeight = FontWeight.Bold
                                )
                            }
                        }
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
private fun GroovyShieldSticker() {
    Canvas(modifier = Modifier.size(18.dp)) {
        val w = size.width
        val h = size.height
        val outline = Stroke(width = 1.2.dp.toPx(), cap = StrokeCap.Round, join = StrokeJoin.Round)
        val shield = Path().apply {
            moveTo(w * 0.50f, h * 0.12f)
            lineTo(w * 0.82f, h * 0.24f)
            quadraticTo(w * 0.82f, h * 0.64f, w * 0.50f, h * 0.88f)
            quadraticTo(w * 0.18f, h * 0.64f, w * 0.18f, h * 0.24f)
            close()
        }
        drawPath(shield, GroovySage)
        drawPath(shield, GroovyInk, style = outline)
    }
}
