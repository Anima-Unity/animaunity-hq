package com.example.animaunity_android_rust.core.designsystem.components

import androidx.compose.animation.animateColorAsState
import androidx.compose.animation.core.Spring
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.spring
import androidx.compose.animation.core.tween
import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.interaction.collectIsPressedAsState
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ColumnScope
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.remember
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.scale
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Shape
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import com.example.animaunity_android_rust.core.designsystem.theme.AnimaMotion
import com.example.animaunity_android_rust.core.designsystem.theme.AnimaTheme

enum class AnimaCardVariant {
    Elevated,
    Outlined,
    Glass,
    Tonal,
    Accent
}

/**
 * Kartu AnimaUnity bergaya Vintage Modern dengan warm paper surface,
 * crisp retro hairline border, dan micro-interaction pegas.
 */
@Composable
fun AnimaCard(
    modifier: Modifier = Modifier,
    onClick: (() -> Unit)? = null,
    containerColor: Color = Color.Unspecified,
    variant: AnimaCardVariant = AnimaCardVariant.Elevated,
    shape: Shape = MaterialTheme.shapes.large,
    elevation: Dp = Dp.Unspecified,
    highlighted: Boolean = false,
    content: @Composable ColumnScope.() -> Unit
) {
    val scheme = MaterialTheme.colorScheme
    val extended = AnimaTheme.colors
    val interactionSource = remember { MutableInteractionSource() }
    val isPressed by interactionSource.collectIsPressedAsState()

    val scale by animateFloatAsState(
        targetValue = if (onClick != null && isPressed) 0.985f else 1f,
        animationSpec = spring(
            dampingRatio = Spring.DampingRatioMediumBouncy,
            stiffness = Spring.StiffnessMediumLow
        ),
        label = "card_press_scale"
    )

    val resolvedContainer = when {
        containerColor != Color.Unspecified -> containerColor
        variant == AnimaCardVariant.Glass -> extended.surfaceGlass
        variant == AnimaCardVariant.Tonal -> scheme.surfaceVariant.copy(alpha = 0.72f)
        variant == AnimaCardVariant.Accent -> extended.accentSoft
        variant == AnimaCardVariant.Outlined -> scheme.surface
        else -> extended.surfaceElevated
    }

    val resolvedElevation = when {
        elevation != Dp.Unspecified -> elevation
        variant == AnimaCardVariant.Elevated -> if (onClick != null) 2.dp else 1.dp
        variant == AnimaCardVariant.Glass -> 1.5.dp
        else -> 0.dp
    }

    val targetBorderColor = when {
        highlighted || isPressed -> scheme.primary
        variant == AnimaCardVariant.Outlined -> scheme.onBackground.copy(alpha = 0.75f)
        variant == AnimaCardVariant.Glass -> extended.borderGlow
        variant == AnimaCardVariant.Accent -> scheme.outline
        else -> scheme.outline.copy(alpha = 0.85f)
    }

    val borderColor by animateColorAsState(
        targetValue = targetBorderColor,
        animationSpec = tween(durationMillis = AnimaMotion.cardHover),
        label = "card_border_color"
    )

    val border = BorderStroke(
        width = if (highlighted || isPressed || variant == AnimaCardVariant.Outlined) 1.25.dp else 1.dp,
        color = borderColor
    )

    val cardModifier = modifier.scale(scale)

    if (onClick != null) {
        Surface(
            onClick = onClick,
            modifier = cardModifier,
            shape = shape,
            color = resolvedContainer,
            border = border,
            shadowElevation = resolvedElevation,
            interactionSource = interactionSource
        ) {
            CardInnerContainer(variant = variant, content = content)
        }
    } else {
        Surface(
            modifier = cardModifier,
            shape = shape,
            color = resolvedContainer,
            border = border,
            shadowElevation = resolvedElevation
        ) {
            CardInnerContainer(variant = variant, content = content)
        }
    }
}

@Composable
private fun CardInnerContainer(
    variant: AnimaCardVariant,
    content: @Composable ColumnScope.() -> Unit
) {
    val extended = AnimaTheme.colors
    if (variant == AnimaCardVariant.Accent) {
        Column(
            modifier = Modifier.background(
                Brush.linearGradient(
                    colors = listOf(
                        extended.accentSoft,
                        extended.surfaceElevated
                    )
                )
            ),
            content = content
        )
    } else {
        Column(content = content)
    }
}
