package com.example.animaunity_android_rust.feature.home.components

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.animaunity_android_rust.app.shell.components.GlobalHeader
import com.example.animaunity_android_rust.core.designsystem.components.MascotRemoteImage
import com.example.animaunity_android_rust.core.designsystem.illustrations.drawIntroHeart
import com.example.animaunity_android_rust.core.designsystem.illustrations.drawIntroSparkle
import com.example.animaunity_android_rust.core.designsystem.theme.AnimaFont
import com.example.animaunity_android_rust.core.designsystem.theme.AnimaSpacing

private const val HOME_MASCOT_URL =
    "https://i.supaimg.com/bffacf42-0e07-4b00-af45-123648e402b8/3ae3aa4f-7df8-4e45-a250-a6d2d9446891.png"

private val DsPrimary = Color(0xFFE85A3C)
private val DsSecondary = Color(0xFF4EC0B2)
private val DsAccent = Color(0xFFF6C445)
private val DsNeutral = Color(0xFFF8F6EB)
private val DsDark = Color(0xFF2E1F1B)

@Composable
fun HomeHero(
    firstName: String,
    onOpenVetCare: () -> Unit,
    modifier: Modifier = Modifier,
    onOpenSettings: (() -> Unit)? = null,
    onOpenProfile: (() -> Unit)? = null,
    userName: String = firstName,
    userAvatarUrl: String? = null
) {
    val scheme = MaterialTheme.colorScheme
    val isDark = scheme.background.red < 0.25f
    val ink = if (isDark) scheme.onBackground else DsDark
    val heroShape = RoundedCornerShape(bottomStart = 24.dp, bottomEnd = 24.dp)

    Box(
        modifier = modifier
            .fillMaxWidth()
            .height(236.dp)
            .clip(heroShape)
            .background(
                if (isDark) {
                    Brush.verticalGradient(listOf(scheme.surface, scheme.surfaceVariant))
                } else {
                    Brush.verticalGradient(
                        colors = listOf(
                            DsNeutral,
                            DsAccent.copy(alpha = 0.20f),
                            DsSecondary.copy(alpha = 0.16f)
                        )
                    )
                }
            )
            .border(1.dp, ink.copy(alpha = 0.12f), heroShape)
    ) {
        Canvas(modifier = Modifier.fillMaxSize()) {
            val w = size.width
            val h = size.height
            drawIntroSparkle(w * 0.54f, h * 0.30f, 15.dp.toPx(), DsAccent)
            drawIntroSparkle(w * 0.91f, h * 0.32f, 13.dp.toPx(), DsPrimary)
            drawIntroHeart(w * 0.60f, h * 0.52f, 12.dp.toPx(), DsPrimary)
        }

        Column(
            modifier = Modifier
                .fillMaxSize()
                .statusBarsPadding()
                .padding(start = AnimaSpacing.lg, end = AnimaSpacing.lg, top = AnimaSpacing.xs)
        ) {
            GlobalHeader(
                userName = userName,
                userAvatarUrl = userAvatarUrl,
                onNotifications = onOpenVetCare,
                onSettings = onOpenSettings,
                onProfileClick = onOpenProfile
            )

            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .weight(1f)
            ) {
                Column(
                    modifier = Modifier
                        .align(Alignment.TopStart)
                        .padding(top = 6.dp, end = 132.dp),
                    verticalArrangement = Arrangement.spacedBy(5.dp)
                ) {
                    Text(
                        text = "Halo, $firstName",
                        fontSize = AnimaFont.label,
                        fontWeight = FontWeight.Medium,
                        color = ink.copy(alpha = 0.72f)
                    )

                    Text(
                        text = "Together for a\nkinder tomorrow",
                        fontWeight = FontWeight.Bold,
                        fontSize = 22.sp,
                        lineHeight = 27.sp,
                        color = ink
                    )

                    Row(
                        modifier = Modifier.padding(top = 4.dp),
                        horizontalArrangement = Arrangement.spacedBy(6.dp)
                    ) {
                        listOf("Compassion", "Community").forEach { tag ->
                            Box(
                                modifier = Modifier
                                    .clip(CircleShape)
                                    .background(Color.White.copy(alpha = if (isDark) 0.12f else 0.92f))
                                    .border(1.dp, ink.copy(alpha = 0.14f), CircleShape)
                                    .padding(horizontal = 9.dp, vertical = 3.dp)
                            ) {
                                Text(
                                    text = tag,
                                    fontSize = 10.5.sp,
                                    fontWeight = FontWeight.SemiBold,
                                    color = ink.copy(alpha = 0.85f)
                                )
                            }
                        }
                    }
                }

                MascotRemoteImage(
                    url = HOME_MASCOT_URL,
                    contentDescription = "Maskot kucing AnimaUnity",
                    alignment = Alignment.BottomEnd,
                    contentScale = ContentScale.Fit,
                    modifier = Modifier
                        .align(Alignment.BottomEnd)
                        .padding(end = AnimaSpacing.xxs, bottom = 28.dp)
                        .size(width = 136.dp, height = 114.dp)
                ) { }
            }
        }
    }
}
