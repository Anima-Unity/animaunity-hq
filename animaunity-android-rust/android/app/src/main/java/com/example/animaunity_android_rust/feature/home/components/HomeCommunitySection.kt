package com.example.animaunity_android_rust.feature.home.components

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.animaunity_android_rust.core.designsystem.components.InitialAvatar
import com.example.animaunity_android_rust.core.designsystem.components.UiSymbol
import com.example.animaunity_android_rust.core.designsystem.components.VectorSymbol
import com.example.animaunity_android_rust.core.designsystem.illustrations.CutePetPortrait
import com.example.animaunity_android_rust.core.designsystem.theme.AccentYellow
import com.example.animaunity_android_rust.core.designsystem.theme.BrandGreen

@Composable
internal fun HomeCommunitySection(
    author: String,
    time: String,
    snippet: String,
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
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Row(
                modifier = Modifier.weight(1f),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(4.dp)
            ) {
                VectorSymbol(
                    symbol = UiSymbol.Megaphone,
                    tint = BrandGreen,
                    size = 13.dp
                )
                Text(
                    text = "Aktivitas Komunitas",
                    fontSize = 10.5.sp,
                    fontWeight = FontWeight.Bold,
                    color = scheme.onBackground,
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis
                )
            }

            Row(
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(2.dp)
            ) {
                Text(
                    text = "Semua",
                    fontSize = 9.sp,
                    fontWeight = FontWeight.SemiBold,
                    color = BrandGreen
                )
                VectorSymbol(
                    symbol = UiSymbol.ArrowRight,
                    tint = BrandGreen,
                    size = 9.dp
                )
            }
        }

        Surface(
            onClick = onClick,
            shape = RoundedCornerShape(14.dp),
            color = scheme.surface,
            border = BorderStroke(1.dp, scheme.outline),
            shadowElevation = 1.dp,
            modifier = Modifier.fillMaxWidth()
        ) {
            Column(
                modifier = Modifier
                    .fillMaxSize()
                    .padding(8.dp),
                verticalArrangement = Arrangement.SpaceBetween
            ) {
                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(5.dp)
                ) {
                    InitialAvatar(
                        name = author,
                        diameter = 20.dp
                    )

                    Column {
                        Text(
                            text = author,
                            fontSize = 9.sp,
                            fontWeight = FontWeight.Bold,
                            color = scheme.onSurface,
                            maxLines = 1
                        )
                        Text(
                            text = time,
                            fontSize = 7.8.sp,
                            color = scheme.onSurfaceVariant,
                            maxLines = 1
                        )
                    }
                }

                Spacer(Modifier.height(5.dp))

                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(5.dp)
                ) {
                    Text(
                        text = snippet,
                        fontSize = 9.sp,
                        lineHeight = 11.5.sp,
                        color = scheme.onSurface,
                        maxLines = 3,
                        overflow = TextOverflow.Ellipsis,
                        modifier = Modifier.weight(1f)
                    )

                    CutePetPortrait(
                        kind = "Kucing",
                        accent = AccentYellow,
                        modifier = Modifier
                            .size(40.dp)
                            .clip(RoundedCornerShape(8.dp))
                    )
                }

                Spacer(Modifier.height(6.dp))

                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Row(
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.spacedBy(6.dp)
                    ) {
                        Row(
                            verticalAlignment = Alignment.CenterVertically,
                            horizontalArrangement = Arrangement.spacedBy(2.dp)
                        ) {
                            VectorSymbol(
                                symbol = UiSymbol.HeartOutline,
                                tint = scheme.onSurfaceVariant,
                                size = 10.dp
                            )
                            Text(
                                text = "1.2K",
                                fontSize = 8.sp,
                                color = scheme.onSurfaceVariant
                            )
                        }

                        Row(
                            verticalAlignment = Alignment.CenterVertically,
                            horizontalArrangement = Arrangement.spacedBy(2.dp)
                        ) {
                            VectorSymbol(
                                symbol = UiSymbol.Comment,
                                tint = scheme.onSurfaceVariant,
                                size = 10.dp
                            )
                            Text(
                                text = "246",
                                fontSize = 8.sp,
                                color = scheme.onSurfaceVariant
                            )
                        }
                    }

                    VectorSymbol(
                        symbol = UiSymbol.Bookmark,
                        tint = scheme.onSurfaceVariant,
                        size = 10.dp
                    )
                }
            }
        }
    }
}
