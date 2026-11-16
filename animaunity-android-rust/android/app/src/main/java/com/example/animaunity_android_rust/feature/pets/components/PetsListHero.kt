package com.example.animaunity_android_rust.feature.pets.components

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.offset
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.ui.zIndex
import com.example.animaunity_android_rust.app.shell.components.GlobalHeader
import com.example.animaunity_android_rust.core.designsystem.illustrations.drawIntroHeart
import com.example.animaunity_android_rust.core.designsystem.illustrations.drawIntroPaw
import com.example.animaunity_android_rust.core.designsystem.theme.AccentPink
import com.example.animaunity_android_rust.core.designsystem.theme.BrandGreen
import com.example.animaunity_android_rust.core.designsystem.theme.CaveatFont
import com.example.animaunity_android_rust.core.designsystem.theme.InkGreen
import com.example.animaunity_android_rust.feature.pets.PeekingPetsMascot

@Composable
internal fun PetsListHeroComponent(
    userName: String,
    userAvatarUrl: String?,
    onNotifications: () -> Unit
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
            onNotifications = onNotifications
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
                    .padding(bottom = 14.dp),
                verticalArrangement = Arrangement.spacedBy(4.dp)
            ) {
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Text(
                        text = "Pets",
                        fontFamily = CaveatFont,
                        fontWeight = FontWeight.Bold,
                        fontSize = 36.sp,
                        lineHeight = 38.sp,
                        color = InkGreen
                    )
                    Spacer(Modifier.width(6.dp))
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
                        lineHeight = 15.sp,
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

            PeekingPetsMascot(
                modifier = Modifier
                    .weight(0.46f)
                    .fillMaxHeight()
                    .offset(y = 8.dp)
            )
        }
    }
}
