package com.example.animaunity_android_rust.feature.home.components

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.animaunity_android_rust.app.shell.components.GlobalHeader
import com.example.animaunity_android_rust.core.designsystem.theme.AquaTop
import com.example.animaunity_android_rust.core.designsystem.theme.CaveatFont
import com.example.animaunity_android_rust.core.designsystem.theme.InfoBlue
import com.example.animaunity_android_rust.core.designsystem.theme.InkGreen
import com.example.animaunity_android_rust.core.designsystem.theme.Mint

@Composable
fun HomeHero(
    firstName: String,
    onOpenVetCare: () -> Unit,
    modifier: Modifier = Modifier,
    userName: String = firstName,
    userAvatarUrl: String? = null
) {
    Box(modifier = modifier.fillMaxWidth()) {
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .height(186.dp)
                .background(
                    Brush.verticalGradient(
                        colors = listOf(
                            InfoBlue.copy(alpha = 0.14f),
                            AquaTop.copy(alpha = 0.30f),
                            Mint.copy(alpha = 0.58f)
                        )
                    )
                )
                .statusBarsPadding()
                .padding(start = 16.dp, end = 16.dp, top = 4.dp)
        ) {
            GlobalHeader(
                userName = userName,
                userAvatarUrl = userAvatarUrl,
                onNotifications = onOpenVetCare
            )

            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .weight(1f)
                    .padding(top = 14.dp),
                verticalArrangement = androidx.compose.foundation.layout.Arrangement.spacedBy(4.dp)
            ) {
                Text(
                    text = "Selamat Datang\ndi AnimaUnity",
                    fontFamily = CaveatFont,
                    fontWeight = FontWeight.Bold,
                    fontSize = 25.sp,
                    lineHeight = 25.sp,
                    color = InkGreen
                )

                Text(
                    text = "Adopsi • Rawat • Peduli\nuntuk mereka yang butuh cinta",
                    fontSize = 10.sp,
                    lineHeight = 13.sp,
                    color = InkGreen.copy(alpha = 0.85f)
                )
            }
        }
    }
}
