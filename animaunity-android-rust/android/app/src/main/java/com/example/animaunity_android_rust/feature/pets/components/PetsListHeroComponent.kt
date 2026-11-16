package com.example.animaunity_android_rust.feature.pets.components

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.offset
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.foundation.layout.width
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.font.FontStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.zIndex
import com.example.animaunity_android_rust.app.shell.components.GlobalHeader
import com.example.animaunity_android_rust.core.designsystem.components.MascotRemoteImage
import com.example.animaunity_android_rust.core.designsystem.illustrations.drawIntroHeart
import com.example.animaunity_android_rust.core.designsystem.illustrations.drawIntroPaw
import com.example.animaunity_android_rust.core.designsystem.theme.AccentPink
import com.example.animaunity_android_rust.core.designsystem.theme.BrandGreen
import com.example.animaunity_android_rust.core.designsystem.theme.InkGreen
import com.example.animaunity_android_rust.feature.pets.PeekingPetsMascot

private const val PETS_MASCOT_URL =
    "https://i.supaimg.com/bffacf42-0e07-4b00-af45-123648e402b8/ff1ca728-5cfe-444d-8633-eb3cf2c56fe4.png"

@Composable
internal fun PetsListHeroComponent(
    userName: String,
    userAvatarUrl: String?,
    onNotifications: () -> Unit,
    onSettings: (() -> Unit)? = null
) {
    Column(
        modifier = Modifier
            .fillMaxWidth()
            .zIndex(1f)
            .statusBarsPadding()
            .padding(start = 16.dp, end = 16.dp, top = 4.dp)
    ) {
        GlobalHeader(
            userName = userName,
            userAvatarUrl = userAvatarUrl,
            onNotifications = onNotifications,
            showProfileAvatar = false,
            onSettings = onSettings
        )

        Row(
            modifier = Modifier
                .fillMaxWidth()
                .height(104.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            Column(
                modifier = Modifier
                    .weight(0.54f)
                    .padding(bottom = 12.dp),
                verticalArrangement = Arrangement.spacedBy(5.dp)
            ) {
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Text(
                        text = "Pets",
                        fontWeight = FontWeight.ExtraBold,
                        fontStyle = FontStyle.Italic,
                        fontSize = 28.sp,
                        lineHeight = 31.sp,
                        letterSpacing = (-0.4).sp,
                        color = InkGreen
                    )
                    Spacer(Modifier.width(7.dp))
                    Canvas(modifier = Modifier.size(20.dp)) {
                        drawIntroHeart(
                            size.width / 2f,
                            size.height / 2f,
                            size.minDimension,
                            AccentPink
                        )
                    }
                }

                Row(verticalAlignment = Alignment.CenterVertically) {
                    Text(
                        text = "Kelola hewan kesayanganmu\ndengan penuh cinta",
                        fontSize = 11.5.sp,
                        lineHeight = 15.5.sp,
                        fontWeight = FontWeight.Medium,
                        color = InkGreen.copy(alpha = 0.85f)
                    )
                    Spacer(Modifier.width(4.dp))
                    Canvas(
                        modifier = Modifier
                            .align(Alignment.Bottom)
                            .size(13.dp)
                    ) {
                        drawIntroPaw(
                            size.width / 2f,
                            size.height / 2f,
                            size.minDimension,
                            BrandGreen
                        )
                    }
                }
            }

            MascotRemoteImage(
                url = PETS_MASCOT_URL,
                contentDescription = "Maskot pets AnimaUnity",
                alignment = Alignment.BottomEnd,
                contentScale = ContentScale.Fit,
                modifier = Modifier
                    .weight(0.46f)
                    .fillMaxHeight()
                    .offset(y = 8.dp)
            ) {
                PeekingPetsMascot(modifier = Modifier.fillMaxSize())
            }
        }
    }
}
