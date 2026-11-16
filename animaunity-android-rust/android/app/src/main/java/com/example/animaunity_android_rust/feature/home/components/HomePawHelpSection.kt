package com.example.animaunity_android_rust.feature.home.components
import com.example.animaunity_android_rust.core.designsystem.theme.AnimaFont
import com.example.animaunity_android_rust.core.designsystem.theme.AnimaSpacing
import com.example.animaunity_android_rust.core.designsystem.theme.CaveatFont
import com.example.animaunity_android_rust.core.designsystem.theme.ForestGreen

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
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.animaunity_android_rust.core.designsystem.components.UiSymbol
import com.example.animaunity_android_rust.core.designsystem.components.VectorSymbol
import com.example.animaunity_android_rust.core.designsystem.theme.AccentYellow
import com.example.animaunity_android_rust.core.designsystem.theme.BrandGreen
import com.example.animaunity_android_rust.core.designsystem.theme.CreamBottom
import com.example.animaunity_android_rust.core.designsystem.theme.InkGreen

@Composable
internal fun HomePawHelpSection(
    onClick: () -> Unit,
    modifier: Modifier = Modifier
) {
    val scheme = MaterialTheme.colorScheme

    Column(
        modifier = modifier,
        verticalArrangement = Arrangement.spacedBy(6.dp)
    ) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.SpaceBetween
        ) {
            Row(
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(AnimaSpacing.xs)
            ) {
                VectorSymbol(
                    symbol = UiSymbol.HeartFilled,
                    tint = AccentYellow,
                    size = 13.dp
                )
                Text(
                    text = "PawHelp",
                    fontFamily = CaveatFont,
                    fontSize = 20.sp,
                    fontWeight = FontWeight.Bold,
                    color = scheme.onSurface
                )
            }

            Row(
                modifier = Modifier
                    .clip(CircleShape)
                    .clickable(role = Role.Button, onClick = onClick)
                    .padding(horizontal = 6.dp, vertical = AnimaSpacing.xs),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(3.dp)
            ) {
                Text(
                    text = "Kampanye",
                    fontSize = AnimaFont.caption,
                    fontWeight = FontWeight.SemiBold,
                    color = scheme.primary
                )
                VectorSymbol(
                    symbol = UiSymbol.ChevronRight,
                    tint = scheme.primary,
                    size = 11.dp
                )
            }
        }

        Box(
            modifier = Modifier
                .fillMaxWidth()
                .weight(1f)
                .clip(RoundedCornerShape(14.dp))
                .background(CreamBottom.copy(alpha = 0.72f))
                .border(1.dp, scheme.outline, RoundedCornerShape(14.dp))
                .clickable(role = Role.Button, onClick = onClick)
                .padding(9.dp)
        ) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(AnimaSpacing.sm)
            ) {
                Column(
                    modifier = Modifier.weight(1f),
                    verticalArrangement = Arrangement.spacedBy(6.dp)
                ) {
                    Text(
                        text = "Bantu Perawatan\nHewan Terlantar",
                        fontSize = AnimaFont.small,
                        lineHeight = 13.sp,
                        fontWeight = FontWeight.Bold,
                        color = InkGreen
                    )

                    Box(
                        modifier = Modifier
                            .fillMaxWidth()
                            .height(5.dp)
                            .clip(CircleShape)
                            .background(InkGreen.copy(alpha = 0.14f))
                    ) {
                        Box(
                            modifier = Modifier
                                .fillMaxWidth(0.62f)
                                .fillMaxHeight()
                                .clip(CircleShape)
                                .background(ForestGreen)
                        )
                    }

                    Column(verticalArrangement = Arrangement.spacedBy(1.dp)) {
                        Text(
                            text = "Rp 12.500.000",
                            fontSize = AnimaFont.small,
                            fontWeight = FontWeight.Bold,
                            color = InkGreen
                        )
                        Text(
                            text = "dari Rp 20.000.000 (62%)",
                            fontSize = AnimaFont.micro,
                            color = InkGreen.copy(alpha = 0.78f),
                            maxLines = 1
                        )
                    }
                }

                Box(
                    modifier = Modifier
                        .size(54.dp)
                        .clip(CircleShape)
                        .background(AccentYellow.copy(alpha = 0.28f)),
                    contentAlignment = Alignment.Center
                ) {
                    VectorSymbol(
                        symbol = UiSymbol.HeartFilled,
                        tint = ForestGreen,
                        size = 27.dp
                    )
                }
            }
        }
    }
}
