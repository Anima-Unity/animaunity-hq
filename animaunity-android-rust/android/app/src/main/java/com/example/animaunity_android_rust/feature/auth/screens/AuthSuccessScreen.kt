package com.example.animaunity_android_rust.feature.auth.screens

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.animaunity_android_rust.core.designsystem.components.AnimaPrimaryButton
import com.example.animaunity_android_rust.core.designsystem.components.PerformanceConfetti
import com.example.animaunity_android_rust.core.designsystem.theme.RetroDarkBrown
import com.example.animaunity_android_rust.feature.auth.components.AuthAssets
import com.example.animaunity_android_rust.feature.auth.components.CoilHeroIllustration
import com.example.animaunity_android_rust.feature.auth.components.RetroAuthScaffold
import com.example.animaunity_android_rust.feature.auth.components.drawAuthSuccessIllustration

@Composable
fun AuthSuccessScreen(
    userName: String = "",
    onContinueToHome: () -> Unit
) {
    val scheme = MaterialTheme.colorScheme
    val isDark = scheme.background.red < 0.25f
    val inkColor = if (isDark) scheme.onBackground else RetroDarkBrown

    RetroAuthScaffold(
        showBackButton = false,
        showBottomCornerDecorations = true,
        scrollable = false
    ) {
        Spacer(modifier = Modifier.weight(0.16f))

        CoilHeroIllustration(
            imageUrl = AuthAssets.AUTH_SUCCESS_CAT_URL,
            contentDescription = "Welcome Back Mascot",
            modifier = Modifier
                .fillMaxWidth()
                .height(250.dp)
        ) {
            Canvas(modifier = Modifier.fillMaxSize()) {
                drawAuthSuccessIllustration(inkColor = inkColor)
            }
        }

        Spacer(modifier = Modifier.height(16.dp))

        Text(
            text = "Welcome Back!",
            fontSize = 30.sp,
            fontWeight = FontWeight.ExtraBold,
            letterSpacing = (-0.6).sp,
            color = inkColor,
            textAlign = TextAlign.Center
        )

        Spacer(modifier = Modifier.height(10.dp))

        Text(
            text = if (userName.isNotBlank()) {
                "You're all set, $userName. Let's continue\nour journey together."
            } else {
                "You're all set. Let's continue\nour journey together."
            },
            style = MaterialTheme.typography.bodyLarge,
            lineHeight = 22.sp,
            color = inkColor.copy(alpha = 0.82f),
            textAlign = TextAlign.Center,
            modifier = Modifier.padding(horizontal = 12.dp)
        )

        Spacer(modifier = Modifier.height(26.dp))

        AnimaPrimaryButton(
            label = "Continue to Home",
            onClick = onContinueToHome,
            showArrow = false
        )

        Spacer(modifier = Modifier.weight(0.24f))
    }

    PerformanceConfetti(
        modifier = Modifier.fillMaxSize(),
        particleCount = 65,
        durationMs = 2400L
    )
}
