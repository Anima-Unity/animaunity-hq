package com.example.animaunity_android_rust.feature.home.components
import com.example.animaunity_android_rust.core.designsystem.theme.inkStrong
import com.example.animaunity_android_rust.core.designsystem.theme.AnimaFont
import com.example.animaunity_android_rust.core.designsystem.theme.AnimaSpacing

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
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
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.StrokeJoin
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.animaunity_android_rust.core.designsystem.components.UiSymbol
import com.example.animaunity_android_rust.core.designsystem.components.VectorSymbol
import com.example.animaunity_android_rust.core.designsystem.illustrations.drawIntroHeart
import com.example.animaunity_android_rust.core.designsystem.theme.BrandGreen
import com.example.animaunity_android_rust.core.designsystem.theme.ForestGreen
import com.example.animaunity_android_rust.core.designsystem.theme.InkGreen

internal data class HomeFeatureItem(
    val key: String,
    val title: String,
    val startColor: Color,
    val endColor: Color
)

@Composable
internal fun HomeFeatureGrid(
    features: List<HomeFeatureItem>,
    onFeatureClick: (String) -> Unit,
    onSeeAll: () -> Unit,
    modifier: Modifier = Modifier
) {
    Column(
        modifier = modifier,
        verticalArrangement = Arrangement.spacedBy(10.dp)
    ) {
        HomeSectionHeader(
            title = "Fitur Utama",
            actionLabel = "Lihat Semua",
            onAction = onSeeAll,
            leadingIcon = {
                VectorSymbol(
                    symbol = UiSymbol.Grid,
                    tint = androidx.compose.material3.MaterialTheme.colorScheme.inkStrong,
                    size = 17.dp
                )
            }
        )

        features.chunked(2).forEach { rowItems ->
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(10.dp)
            ) {
                rowItems.forEach { item ->
                    FeatureCard(
                        item = item,
                        onClick = { onFeatureClick(item.key) },
                        modifier = Modifier.weight(1f)
                    )
                }

                if (rowItems.size == 1) {
                    Spacer(Modifier.weight(1f))
                }
            }
        }
    }
}

@Composable
private fun FeatureCard(
    item: HomeFeatureItem,
    onClick: () -> Unit,
    modifier: Modifier = Modifier
) {
    val scheme = MaterialTheme.colorScheme
    val shape = MaterialTheme.shapes.medium

    Row(
        modifier = modifier
            .height(64.dp)
            .clip(shape)
            .background(
                Brush.horizontalGradient(
                    colors = listOf(item.startColor, item.endColor)
                )
            )
            .border(
                width = 1.dp,
                color = scheme.outline.copy(alpha = 0.45f),
                shape = shape
            )
            .clickable(
                role = Role.Button,
                onClick = onClick
            )
            .padding(horizontal = AnimaSpacing.md, vertical = AnimaSpacing.sm),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.spacedBy(10.dp)
    ) {
        Box(
            modifier = Modifier
                .size(38.dp)
                .clip(CircleShape)
                .background(Color.White.copy(alpha = 0.85f)),
            contentAlignment = Alignment.Center
        ) {
            FeatureGlyph(key = item.key)
        }

        Text(
            text = item.title,
            modifier = Modifier.weight(1f),
            fontSize = AnimaFont.body,
            lineHeight = 15.sp,
            fontWeight = FontWeight.SemiBold,
            color = InkGreen,
            maxLines = 2
        )

        VectorSymbol(
            symbol = UiSymbol.ArrowRight,
            tint = InkGreen,
            size = 14.dp
        )
    }
}

@Composable
private fun FeatureGlyph(key: String) {
    Canvas(modifier = Modifier.size(22.dp)) {
        val w = size.width
        val h = size.height
        val sw = 1.8.dp.toPx()
        val stroke = Stroke(width = sw, cap = StrokeCap.Round, join = StrokeJoin.Round)

        when (key) {
            "adopt" -> {
                val house = Path().apply {
                    moveTo(w * 0.50f, h * 0.14f)
                    lineTo(w * 0.88f, h * 0.46f)
                    lineTo(w * 0.78f, h * 0.46f)
                    lineTo(w * 0.78f, h * 0.86f)
                    lineTo(w * 0.22f, h * 0.86f)
                    lineTo(w * 0.22f, h * 0.46f)
                    lineTo(w * 0.12f, h * 0.46f)
                    close()
                }
                drawPath(house, ForestGreen)
                drawIntroHeart(w * 0.50f, h * 0.60f, w * 0.30f, Color.White)
            }

            "consult" -> {
                val bubble = Path().apply {
                    moveTo(w * 0.18f, h * 0.22f)
                    lineTo(w * 0.82f, h * 0.22f)
                    lineTo(w * 0.82f, h * 0.68f)
                    lineTo(w * 0.42f, h * 0.68f)
                    lineTo(w * 0.24f, h * 0.84f)
                    lineTo(w * 0.24f, h * 0.68f)
                    lineTo(w * 0.18f, h * 0.68f)
                    close()
                }
                drawPath(bubble, InkGreen, style = stroke)
                listOf(0.36f, 0.50f, 0.64f).forEach { xf ->
                    drawCircle(InkGreen, 1.4.dp.toPx(), Offset(w * xf, h * 0.45f))
                }
            }

            "medical" -> {
                drawCircle(BrandGreen, radius = w * 0.42f, center = Offset(w * 0.50f, h * 0.50f))
                drawRect(
                    color = Color.White,
                    topLeft = Offset(w * 0.43f, h * 0.28f),
                    size = Size(w * 0.14f, h * 0.44f)
                )
                drawRect(
                    color = Color.White,
                    topLeft = Offset(w * 0.28f, h * 0.43f),
                    size = Size(w * 0.44f, h * 0.14f)
                )
            }

            "donate" -> {
                drawIntroHeart(w * 0.52f, h * 0.34f, w * 0.34f, ForestGreen)
                val hand = Path().apply {
                    moveTo(w * 0.16f, h * 0.66f)
                    lineTo(w * 0.44f, h * 0.66f)
                    quadraticTo(w * 0.58f, h * 0.66f, w * 0.78f, h * 0.58f)
                    lineTo(w * 0.84f, h * 0.68f)
                    quadraticTo(w * 0.60f, h * 0.82f, w * 0.34f, h * 0.82f)
                    lineTo(w * 0.16f, h * 0.82f)
                    close()
                }
                drawPath(hand, ForestGreen)
            }

            "community" -> {
                drawCircle(InkGreen, w * 0.13f, Offset(w * 0.50f, h * 0.32f))
                drawArc(
                    color = InkGreen,
                    startAngle = 180f,
                    sweepAngle = 180f,
                    useCenter = true,
                    topLeft = Offset(w * 0.26f, h * 0.50f),
                    size = Size(w * 0.48f, h * 0.56f)
                )
                drawCircle(InkGreen.copy(alpha = 0.8f), w * 0.10f, Offset(w * 0.24f, h * 0.38f))
                drawCircle(InkGreen.copy(alpha = 0.8f), w * 0.10f, Offset(w * 0.76f, h * 0.38f))
            }

            else -> {
                val tube = Path().apply {
                    moveTo(w * 0.26f, h * 0.22f)
                    lineTo(w * 0.26f, h * 0.44f)
                    cubicTo(w * 0.26f, h * 0.64f, w * 0.54f, h * 0.64f, w * 0.54f, h * 0.44f)
                    lineTo(w * 0.54f, h * 0.22f)
                }
                drawPath(tube, ForestGreen, style = stroke)
                val tail = Path().apply {
                    moveTo(w * 0.40f, h * 0.59f)
                    lineTo(w * 0.40f, h * 0.72f)
                    cubicTo(w * 0.40f, h * 0.86f, w * 0.74f, h * 0.86f, w * 0.74f, h * 0.68f)
                    lineTo(w * 0.74f, h * 0.54f)
                }
                drawPath(tail, ForestGreen, style = stroke)
                drawCircle(ForestGreen, w * 0.09f, Offset(w * 0.74f, h * 0.48f))
            }
        }
    }
}
