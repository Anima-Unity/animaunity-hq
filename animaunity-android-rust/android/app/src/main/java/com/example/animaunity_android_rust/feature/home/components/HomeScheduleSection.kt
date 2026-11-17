package com.example.animaunity_android_rust.feature.home.components

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.animaunity_android_rust.core.designsystem.components.UiSymbol
import com.example.animaunity_android_rust.core.designsystem.components.VectorSymbol
import com.example.animaunity_android_rust.core.designsystem.theme.AnimaFont
import com.example.animaunity_android_rust.core.designsystem.theme.AnimaSpacing

private val DsPrimary = Color(0xFFE85A3C)
private val DsSecondary = Color(0xFF4EC0B2)
private val DsAccent = Color(0xFFF6C445)
private val DsNeutral = Color(0xFFF8F6EB)
private val DsDark = Color(0xFF2E1F1B)
private val DsSurface = Color(0xFFFFFFFF)

@Composable
internal fun HomeScheduleSection(
    petName: String,
    onClick: () -> Unit,
    modifier: Modifier = Modifier
) {
    val scheme = MaterialTheme.colorScheme
    val isDark = scheme.background.red < 0.25f
    val ink = if (isDark) scheme.onBackground else DsDark
    val cardBg = if (isDark) scheme.surface else DsSurface

    Surface(
        modifier = modifier
            .fillMaxWidth()
            .clip(RoundedCornerShape(16.dp))
            .clickable(role = Role.Button, onClick = onClick),
        shape = RoundedCornerShape(16.dp),
        color = cardBg,
        border = BorderStroke(1.dp, ink.copy(alpha = 0.12f)),
        shadowElevation = 3.dp
    ) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .padding(horizontal = 14.dp, vertical = 14.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(AnimaSpacing.md)
        ) {
            Box(
                modifier = Modifier
                    .size(50.dp)
                    .clip(RoundedCornerShape(14.dp))
                    .background(DsSecondary.copy(alpha = 0.20f))
                    .border(1.2.dp, ink, RoundedCornerShape(14.dp)),
                contentAlignment = Alignment.Center
            ) {
                VectorSymbol(
                    symbol = UiSymbol.Calendar,
                    tint = ink,
                    size = 24.dp
                )
            }

            Column(
                modifier = Modifier.weight(1f),
                verticalArrangement = Arrangement.spacedBy(5.dp)
            ) {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Text(
                        text = "Kontrol Rutin – $petName",
                        fontSize = AnimaFont.title,
                        fontWeight = FontWeight.Bold,
                        color = ink
                    )

                    Box(
                        modifier = Modifier
                            .clip(CircleShape)
                            .background(DsAccent.copy(alpha = 0.30f))
                            .padding(horizontal = 8.dp, vertical = 2.dp)
                    ) {
                        Text(
                            text = "Terjadwal",
                            fontSize = 10.sp,
                            fontWeight = FontWeight.SemiBold,
                            color = ink
                        )
                    }
                }

                // Progress bar terinspirasi dari kartu 68% pada Design System
                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    Box(
                        modifier = Modifier
                            .weight(1f)
                            .height(7.dp)
                            .clip(CircleShape)
                            .background(DsNeutral)
                    ) {
                        Box(
                            modifier = Modifier
                                .fillMaxWidth(0.68f)
                                .fillMaxHeight()
                                .clip(CircleShape)
                                .background(DsPrimary)
                        )
                    }
                    Text(
                        text = "68%",
                        fontSize = AnimaFont.small,
                        fontWeight = FontWeight.Bold,
                        color = ink
                    )
                }

                Text(
                    text = "Rab, 20 Nov 2026 • 10:00 WIB",
                    fontSize = AnimaFont.small,
                    color = ink.copy(alpha = 0.70f)
                )
            }
        }
    }
}
