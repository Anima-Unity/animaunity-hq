package com.example.animaunity_android_rust.feature.home.components

import androidx.compose.foundation.BorderStroke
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
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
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
import com.example.animaunity_android_rust.core.designsystem.illustrations.drawIntroSparkle
import com.example.animaunity_android_rust.core.designsystem.theme.AnimaFont
import com.example.animaunity_android_rust.core.designsystem.theme.AnimaSpacing

private val DsPrimary = Color(0xFFE85A3C)
private val DsSecondary = Color(0xFF4EC0B2)
private val DsAccent = Color(0xFFF6C445)
private val DsTertiary = Color(0xFFA97BE5)
private val DsPastel = Color(0xFFD9C6F7)
private val DsDark = Color(0xFF2E1F1B)
private val DsSurface = Color(0xFFFFFFFF)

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
                Canvas(modifier = Modifier.size(16.dp)) {
                    drawIntroSparkle(size.width / 2f, size.height / 2f, size.minDimension, DsPrimary)
                }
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
    val isDark = scheme.background.red < 0.25f
    val ink = if (isDark) scheme.onBackground else DsDark
    val cardBg = if (isDark) scheme.surface else DsSurface
    val badgeBg = when (item.key) {
        "adopt" -> DsAccent.copy(alpha = 0.28f)
        "consult" -> DsSecondary.copy(alpha = 0.24f)
        "medical" -> DsPrimary.copy(alpha = 0.20f)
        "donate" -> DsAccent.copy(alpha = 0.34f)
        "community" -> DsPastel.copy(alpha = 0.55f)
        else -> DsSecondary.copy(alpha = 0.24f)
    }

    Surface(
        modifier = modifier
            .height(66.dp)
            .clip(RoundedCornerShape(16.dp))
            .clickable(role = Role.Button, onClick = onClick),
        shape = RoundedCornerShape(16.dp),
        color = cardBg,
        border = BorderStroke(1.dp, ink.copy(alpha = 0.12f)),
        shadowElevation = 2.dp
    ) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .padding(horizontal = AnimaSpacing.md, vertical = AnimaSpacing.sm),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(10.dp)
        ) {
            Box(
                modifier = Modifier
                    .size(40.dp)
                    .clip(RoundedCornerShape(12.dp))
                    .background(badgeBg)
                    .border(1.2.dp, ink, RoundedCornerShape(12.dp)),
                contentAlignment = Alignment.Center
            ) {
                RetroOutlinedFeatureIcon(key = item.key)
            }

            Text(
                text = item.title,
                modifier = Modifier.weight(1f),
                fontSize = AnimaFont.body,
                lineHeight = 15.sp,
                fontWeight = FontWeight.SemiBold,
                color = ink,
                maxLines = 2
            )

            VectorSymbol(
                symbol = UiSymbol.ArrowRight,
                tint = ink.copy(alpha = 0.45f),
                size = 13.dp
            )
        }
    }
}

@Composable
private fun RetroOutlinedFeatureIcon(key: String) {
    Canvas(modifier = Modifier.size(22.dp)) {
        val w = size.width
        val h = size.height
        val stroke = Stroke(width = 1.6.dp.toPx(), cap = StrokeCap.Round, join = StrokeJoin.Round)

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
                drawPath(house, DsAccent)
                drawPath(house, DsDark, style = stroke)
                drawIntroHeart(w * 0.50f, h * 0.62f, w * 0.28f, DsPrimary)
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
                drawPath(bubble, Color.White)
                drawPath(bubble, DsDark, style = stroke)
                listOf(0.36f, 0.50f, 0.64f).forEach { xf ->
                    drawCircle(DsSecondary, 1.6.dp.toPx(), Offset(w * xf, h * 0.45f))
                }
            }

            "medical" -> {
                val cross = Path().apply {
                    moveTo(w * 0.38f, h * 0.16f)
                    lineTo(w * 0.62f, h * 0.16f)
                    lineTo(w * 0.62f, h * 0.38f)
                    lineTo(w * 0.84f, h * 0.38f)
                    lineTo(w * 0.84f, h * 0.62f)
                    lineTo(w * 0.62f, h * 0.62f)
                    lineTo(w * 0.62f, h * 0.84f)
                    lineTo(w * 0.38f, h * 0.84f)
                    lineTo(w * 0.38f, h * 0.62f)
                    lineTo(w * 0.16f, h * 0.62f)
                    lineTo(w * 0.16f, h * 0.38f)
                    lineTo(w * 0.38f, h * 0.38f)
                    close()
                }
                drawPath(cross, DsPrimary)
                drawPath(cross, DsDark, style = stroke)
            }

            "donate" -> {
                drawRect(DsAccent, topLeft = Offset(w * 0.22f, h * 0.42f), size = Size(w * 0.56f, h * 0.42f))
                drawRect(DsDark, topLeft = Offset(w * 0.22f, h * 0.42f), size = Size(w * 0.56f, h * 0.42f), style = stroke)
                drawRect(DsPrimary, topLeft = Offset(w * 0.18f, h * 0.28f), size = Size(w * 0.64f, h * 0.16f))
                drawRect(DsDark, topLeft = Offset(w * 0.18f, h * 0.28f), size = Size(w * 0.64f, h * 0.16f), style = stroke)
                drawLine(DsPrimary, Offset(w * 0.50f, h * 0.28f), Offset(w * 0.50f, h * 0.84f), strokeWidth = 2.4.dp.toPx())
            }

            "community" -> {
                drawCircle(DsTertiary, w * 0.15f, Offset(w * 0.50f, h * 0.32f))
                drawCircle(DsDark, w * 0.15f, Offset(w * 0.50f, h * 0.32f), style = stroke)
                drawArc(
                    color = DsTertiary,
                    startAngle = 180f,
                    sweepAngle = 180f,
                    useCenter = true,
                    topLeft = Offset(w * 0.24f, h * 0.50f),
                    size = Size(w * 0.52f, h * 0.56f)
                )
                drawArc(
                    color = DsDark,
                    startAngle = 180f,
                    sweepAngle = 180f,
                    useCenter = true,
                    topLeft = Offset(w * 0.24f, h * 0.50f),
                    size = Size(w * 0.52f, h * 0.56f),
                    style = stroke
                )
            }

            else -> {
                val tube = Path().apply {
                    moveTo(w * 0.26f, h * 0.22f)
                    lineTo(w * 0.26f, h * 0.44f)
                    cubicTo(w * 0.26f, h * 0.64f, w * 0.54f, h * 0.64f, w * 0.54f, h * 0.44f)
                    lineTo(w * 0.54f, h * 0.22f)
                }
                drawPath(tube, DsDark, style = stroke)
                val tail = Path().apply {
                    moveTo(w * 0.40f, h * 0.59f)
                    lineTo(w * 0.40f, h * 0.72f)
                    cubicTo(w * 0.40f, h * 0.86f, w * 0.74f, h * 0.86f, w * 0.74f, h * 0.68f)
                    lineTo(w * 0.74f, h * 0.54f)
                }
                drawPath(tail, DsDark, style = stroke)
                drawCircle(DsSecondary, w * 0.11f, Offset(w * 0.74f, h * 0.46f))
                drawCircle(DsDark, w * 0.11f, Offset(w * 0.74f, h * 0.46f), style = stroke)
            }
        }
    }
}
