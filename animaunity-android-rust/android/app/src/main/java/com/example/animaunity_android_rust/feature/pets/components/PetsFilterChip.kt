package com.example.animaunity_android_rust.feature.pets.components

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.animaunity_android_rust.core.designsystem.illustrations.drawIntroPaw
import com.example.animaunity_android_rust.core.designsystem.theme.AccentPink
import com.example.animaunity_android_rust.core.designsystem.theme.BrandGreen
import com.example.animaunity_android_rust.core.designsystem.theme.ForestGreen
import com.example.animaunity_android_rust.feature.pets.CategoryPetPortrait

@Composable
internal fun PetsFilterChipComponent(
    label: String,
    selected: Boolean,
    onClick: () -> Unit,
    modifier: Modifier = Modifier
) {
    val scheme = MaterialTheme.colorScheme

    Row(
        modifier = modifier
            .height(38.dp)
            .clip(CircleShape)
            .background(if (selected) BrandGreen else scheme.surface)
            .border(
                width = 1.dp,
                color = if (selected) BrandGreen else scheme.outline.copy(alpha = 0.7f),
                shape = CircleShape
            )
            .clickable(role = Role.Tab, onClick = onClick)
            .padding(horizontal = 6.dp),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.Center
    ) {
        PetsFilterGlyph(label = label, selected = selected)
        Spacer(Modifier.width(5.dp))
        Text(
            text = label,
            fontSize = 11.5.sp,
            fontWeight = if (selected) FontWeight.Bold else FontWeight.Medium,
            color = if (selected) Color.White else scheme.onSurface,
            maxLines = 1,
            overflow = TextOverflow.Ellipsis
        )
    }
}

@Composable
private fun PetsFilterGlyph(
    label: String,
    selected: Boolean
) {
    val tint = if (selected) Color.White else ForestGreen

    when (label) {
        "Semua" -> Canvas(modifier = Modifier.size(14.dp)) {
            drawIntroPaw(size.width / 2f, size.height / 2f, size.minDimension, tint)
        }

        "Kucing" -> CategoryPetPortrait(
            category = "Kucing",
            accent = AccentPink,
            modifier = Modifier
                .size(18.dp)
                .clip(CircleShape)
        )

        "Anjing" -> CategoryPetPortrait(
            category = "Anjing",
            accent = BrandGreen,
            modifier = Modifier
                .size(18.dp)
                .clip(CircleShape)
        )

        else -> Row(horizontalArrangement = Arrangement.spacedBy(2.dp)) {
            repeat(3) {
                Box(
                    modifier = Modifier
                        .size(3.dp)
                        .clip(CircleShape)
                        .background(tint)
                )
            }
        }
    }
}
