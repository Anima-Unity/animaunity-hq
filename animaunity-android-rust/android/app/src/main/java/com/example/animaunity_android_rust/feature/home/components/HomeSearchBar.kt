package com.example.animaunity_android_rust.feature.home.components

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.BasicTextField
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.SolidColor
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import com.example.animaunity_android_rust.core.designsystem.components.UiSymbol
import com.example.animaunity_android_rust.core.designsystem.components.VectorSymbol
import com.example.animaunity_android_rust.core.designsystem.theme.AnimaFont
import com.example.animaunity_android_rust.core.designsystem.theme.AnimaSpacing

private val DsPrimary = Color(0xFFE85A3C)
private val DsNeutral = Color(0xFFF8F6EB)
private val DsDark = Color(0xFF2E1F1B)
private val DsSurface = Color(0xFFFFFFFF)

@Composable
fun HomeSearchBar(
    query: String,
    onQueryChange: (String) -> Unit,
    modifier: Modifier = Modifier,
    onFilterClick: () -> Unit = {}
) {
    val scheme = MaterialTheme.colorScheme
    val isDark = scheme.background.red < 0.25f
    val ink = if (isDark) scheme.onBackground else DsDark
    val cardBg = if (isDark) scheme.surface else DsSurface

    Surface(
        modifier = modifier
            .fillMaxWidth()
            .height(50.dp),
        shape = RoundedCornerShape(16.dp),
        color = cardBg,
        border = BorderStroke(1.dp, ink.copy(alpha = 0.16f)),
        shadowElevation = 4.dp
    ) {
        Row(
            modifier = Modifier
                .fillMaxSize()
                .padding(start = AnimaSpacing.lg, end = 8.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(10.dp)
        ) {
            VectorSymbol(
                symbol = UiSymbol.Search,
                tint = ink.copy(alpha = 0.72f),
                size = 19.dp
            )

            Box(
                modifier = Modifier.weight(1f),
                contentAlignment = Alignment.CenterStart
            ) {
                if (query.isEmpty()) {
                    Text(
                        text = "Cari hewan, klinik, komunitas...",
                        color = ink.copy(alpha = 0.50f),
                        fontSize = AnimaFont.body,
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis
                    )
                }

                BasicTextField(
                    value = query,
                    onValueChange = onQueryChange,
                    singleLine = true,
                    textStyle = MaterialTheme.typography.bodyMedium.copy(
                        color = ink,
                        fontSize = AnimaFont.bodyLg
                    ),
                    cursorBrush = SolidColor(DsPrimary),
                    modifier = Modifier.fillMaxWidth()
                )
            }

            if (query.isNotEmpty()) {
                Box(
                    modifier = Modifier
                        .clip(RoundedCornerShape(10.dp))
                        .background(DsNeutral)
                        .clickable(role = Role.Button, onClick = { onQueryChange("") })
                        .padding(horizontal = AnimaSpacing.sm, vertical = AnimaSpacing.xs),
                    contentAlignment = Alignment.Center
                ) {
                    Text(
                        text = "Hapus",
                        color = ink,
                        fontWeight = FontWeight.SemiBold,
                        fontSize = AnimaFont.small
                    )
                }
            }

            Box(
                modifier = Modifier
                    .size(34.dp)
                    .clip(RoundedCornerShape(12.dp))
                    .background(DsPrimary)
                    .semantics { contentDescription = "Filter pencarian" }
                    .clickable(role = Role.Button, onClick = onFilterClick),
                contentAlignment = Alignment.Center
            ) {
                VectorSymbol(
                    symbol = UiSymbol.Sliders,
                    tint = Color.White,
                    size = 17.dp
                )
            }
        }
    }
}
