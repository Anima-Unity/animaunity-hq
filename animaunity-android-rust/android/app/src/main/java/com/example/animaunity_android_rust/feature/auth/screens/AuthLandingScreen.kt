package com.example.animaunity_android_rust.feature.auth.screens

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.animaunity_android_rust.core.designsystem.components.AnimaPrimaryButton
import com.example.animaunity_android_rust.core.designsystem.illustrations.drawIntroHeart
import com.example.animaunity_android_rust.core.designsystem.illustrations.drawIntroSparkle
import com.example.animaunity_android_rust.core.designsystem.theme.RetroDarkBrown
import com.example.animaunity_android_rust.core.designsystem.theme.RetroLavender
import com.example.animaunity_android_rust.core.designsystem.theme.RetroMint
import com.example.animaunity_android_rust.core.designsystem.theme.RetroOrange
import com.example.animaunity_android_rust.core.designsystem.theme.RetroPink
import com.example.animaunity_android_rust.core.designsystem.theme.RetroYellow
import com.example.animaunity_android_rust.feature.auth.components.AuthAssets
import com.example.animaunity_android_rust.feature.auth.components.CoilHeroIllustration
import com.example.animaunity_android_rust.feature.auth.components.RetroAuthScaffold
import com.example.animaunity_android_rust.feature.auth.components.RetroBrandHeader
import com.example.animaunity_android_rust.feature.auth.components.RetroGooglePillButton
import com.example.animaunity_android_rust.feature.auth.components.RetroOrContinueWithDivider
import com.example.animaunity_android_rust.feature.auth.components.RetroOutlinePillButton
import com.example.animaunity_android_rust.feature.onboarding.drawRetroDaisy

@Composable
fun AuthLandingScreen(
    onLoginClick: () -> Unit,
    onRegisterClick: () -> Unit,
    onGoogleSignIn: () -> Unit
) {
    val scheme = MaterialTheme.colorScheme
    val isDark = scheme.background.red < 0.25f
    val inkColor = if (isDark) scheme.onBackground else RetroDarkBrown

    RetroAuthScaffold(
        showBackButton = false,
        showBottomCornerDecorations = true,
        scrollable = false
    ) {
        Spacer(modifier = Modifier.height(14.dp))

        RetroBrandHeader(
            inkColor = inkColor,
            logoSize = 62.dp,
            titleSize = 25
        )

        Spacer(modifier = Modifier.height(10.dp))

        Text(
            text = "Together for\na kinder tomorrow",
            fontSize = 14.sp,
            lineHeight = 18.sp,
            fontWeight = FontWeight.SemiBold,
            color = inkColor,
            textAlign = TextAlign.Center
        )
        Canvas(modifier = Modifier.padding(top = 2.dp).size(14.dp)) {
            drawIntroHeart(size.width / 2f, size.height / 2f, size.minDimension, RetroOrange)
        }

        // Hero illustration (Coil placeholder + fallback pelangi & awan)
        CoilHeroIllustration(
            imageUrl = AuthAssets.AUTH_LANDING_HERO_URL,
            contentDescription = "Anima Unity Pets",
            modifier = Modifier
                .fillMaxWidth()
                .weight(1f)
                .padding(vertical = 6.dp)
        ) {
            Canvas(modifier = Modifier.fillMaxWidth().height(210.dp)) {
                val w = size.width
                val h = size.height
                val arcCenter = Offset(w * 0.42f, h * 0.86f)
                listOf(RetroOrange, RetroYellow, RetroMint, RetroLavender).forEachIndexed { idx, c ->
                    val r = w * (0.48f - idx * 0.055f)
                    drawArc(
                        color = c,
                        startAngle = 185f,
                        sweepAngle = 155f,
                        useCenter = false,
                        topLeft = Offset(arcCenter.x - r, arcCenter.y - r),
                        size = Size(r * 2f, r * 2f),
                        style = Stroke(width = 13.dp.toPx(), cap = StrokeCap.Round)
                    )
                }
                drawIntroSparkle(w * 0.16f, h * 0.24f, 18.dp.toPx(), RetroYellow)
                drawIntroSparkle(w * 0.84f, h * 0.34f, 20.dp.toPx(), RetroYellow)
                drawRetroDaisy(Offset(w * 0.82f, h * 0.56f), 14.dp.toPx(), RetroOrange, RetroYellow, inkColor)
                drawRetroDaisy(Offset(w * 0.16f, h * 0.68f), 12.dp.toPx(), RetroPink, RetroYellow, inkColor)

                val cloudColor = Color(0xFFFFFDF7)
                drawCircle(cloudColor, radius = w * 0.18f, center = Offset(w * 0.24f, h * 0.88f))
                drawCircle(cloudColor, radius = w * 0.22f, center = Offset(w * 0.50f, h * 0.85f))
                drawCircle(cloudColor, radius = w * 0.19f, center = Offset(w * 0.76f, h * 0.88f))
            }
        }

        Column(
            modifier = Modifier.fillMaxWidth(),
            horizontalAlignment = Alignment.CenterHorizontally,
            verticalArrangement = Arrangement.spacedBy(10.dp)
        ) {
            AnimaPrimaryButton(
                label = "Login",
                onClick = onLoginClick,
                showArrow = true
            )

            RetroOutlinePillButton(
                label = "Register",
                onClick = onRegisterClick
            )

            RetroOrContinueWithDivider()

            RetroGooglePillButton(
                label = "Continue with Google",
                onClick = onGoogleSignIn
            )

        }
    }
}
