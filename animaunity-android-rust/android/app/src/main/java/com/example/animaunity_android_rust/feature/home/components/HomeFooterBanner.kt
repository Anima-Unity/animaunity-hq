package com.example.animaunity_android_rust.feature.home.components

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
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
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.animaunity_android_rust.core.designsystem.components.UiSymbol
import com.example.animaunity_android_rust.core.designsystem.components.VectorSymbol
import com.example.animaunity_android_rust.core.designsystem.illustrations.drawIntroSparkle
import com.example.animaunity_android_rust.core.designsystem.theme.AnimaFont
import com.example.animaunity_android_rust.core.designsystem.theme.AnimaSpacing

private val DsPrimary = Color(0xFFE85A3C)
private val DsSecondary = Color(0xFF4EC0B2)
private val DsAccent = Color(0xFFF6C445)
private val DsNeutral = Color(0xFFF8F6EB)
private val DsDark = Color(0xFF2E1F1B)

@Composable
internal fun HomeFooterBanner(
    onClick: () -> Unit,
    modifier: Modifier = Modifier
) {
    val scheme = MaterialTheme.colorScheme
    val isDark = scheme.background.red < 0.25f
    val ink = if (isDark) scheme.onBackground else DsDark

    Surface(
        modifier = modifier
            .fillMaxWidth()
            .height(92.dp)
            .clip(RoundedCornerShape(16.dp))
            .clickable(role = Role.Button, onClick = onClick),
        shape = RoundedCornerShape(16.dp),
        border = BorderStroke(1.dp, ink.copy(alpha = 0.14f)),
        shadowElevation = 2.dp
    ) {
        Box(
            modifier = Modifier
                .fillMaxSize()
                .background(
                    if (isDark) {
                        Brush.horizontalGradient(listOf(scheme.surface, scheme.surfaceVariant))
                    } else {
                        Brush.horizontalGradient(
                            colors = listOf(
                                DsNeutral,
                                DsAccent.copy(alpha = 0.26f),
                                DsSecondary.copy(alpha = 0.20f)
                            )
                        )
                    }
                )
        ) {
            Canvas(modifier = Modifier.fillMaxSize()) {
                drawIntroSparkle(size.width * 0.91f, size.height * 0.28f, 13.dp.toPx(), DsPrimary)
            }

            Row(
                modifier = Modifier
                    .align(Alignment.CenterStart)
                    .padding(start = 14.dp, end = AnimaSpacing.lg),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(AnimaSpacing.md)
            ) {
                Box(
                    modifier = Modifier
                        .size(44.dp)
                        .clip(CircleShape)
                        .background(DsPrimary),
                    contentAlignment = Alignment.Center
                ) {
                    VectorSymbol(
                        symbol = UiSymbol.HeartFilled,
                        tint = Color.White,
                        size = 21.dp
                    )
                }

                Column(verticalArrangement = Arrangement.spacedBy(AnimaSpacing.xxs)) {
                    Text(
                        text = "For a kinder world ♥",
                        fontSize = 17.sp,
                        fontWeight = FontWeight.Bold,
                        color = ink
                    )
                    Text(
                        text = "Bersama AnimaUnity mewujudkan lingkungan ramah hewan.",
                        fontSize = AnimaFont.small,
                        lineHeight = 14.sp,
                        color = ink.copy(alpha = 0.78f)
                    )
                }
            }
        }
    }
}
