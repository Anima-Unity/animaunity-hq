package com.example.animaunity_android_rust.feature.auth.components

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ColumnScope
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.imePadding
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.drawBehind
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.TransformOrigin
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.animaunity_android_rust.R
import com.example.animaunity_android_rust.core.designsystem.illustrations.drawIntroHeart
import com.example.animaunity_android_rust.core.designsystem.illustrations.drawIntroPaw
import com.example.animaunity_android_rust.core.designsystem.illustrations.drawIntroSparkle
import com.example.animaunity_android_rust.core.designsystem.theme.AccentPink
import com.example.animaunity_android_rust.core.designsystem.theme.AccentYellow
import com.example.animaunity_android_rust.core.designsystem.theme.AquaBottom
import com.example.animaunity_android_rust.core.designsystem.theme.AquaTop
import com.example.animaunity_android_rust.core.designsystem.theme.BubblegumBottom
import com.example.animaunity_android_rust.core.designsystem.theme.BubblegumTop
import com.example.animaunity_android_rust.core.designsystem.theme.CaveatFont
import com.example.animaunity_android_rust.core.designsystem.theme.InkGreen
import com.example.animaunity_android_rust.core.designsystem.theme.SunnyBottom
import com.example.animaunity_android_rust.core.designsystem.theme.SunnyTop

internal data class AuthHeaderStyle(
    val top: Color,
    val bottom: Color,
    val accent: Color,
    val underline: Color? = null,
    val underlineWidth: Dp = 3.dp
)

/** Kuning, sama dengan slide 1 onboarding. */
internal val SunnyHeader = AuthHeaderStyle(
    top = SunnyTop,
    bottom = SunnyBottom,
    accent = InkGreen
)

/** Pink dengan swoosh kuning, sama dengan slide "Buat Akun". */
internal val BubblegumHeader = AuthHeaderStyle(
    top = BubblegumTop,
    bottom = BubblegumBottom,
    accent = AccentYellow,
    underline = AccentYellow,
    underlineWidth = 8.dp
)

/**
 * Kerangka layar auth: header pastel ala onboarding + sheet bersudut membulat berisi form.
 * Seluruh halaman scroll, jadi aman saat keyboard terbuka.
 */
@Composable
internal fun AuthScaffold(
    title: String,
    subtitle: String,
    style: AuthHeaderStyle,
    content: @Composable ColumnScope.() -> Unit
) {
    val scheme = MaterialTheme.colorScheme

    Box(
        modifier = Modifier
            .fillMaxSize()
            .background(scheme.surface)
    ) {
        Box(
            modifier = Modifier
                .fillMaxWidth()
                .fillMaxHeight(0.55f)
                .background(Brush.verticalGradient(listOf(style.top, style.bottom)))
        )

        Column(
            modifier = Modifier
                .fillMaxSize()
                .statusBarsPadding()
                .imePadding()
                .verticalScroll(rememberScrollState())
        ) {
            AuthHeader(title = title, subtitle = subtitle, style = style)

            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .clip(RoundedCornerShape(topStart = 32.dp, topEnd = 32.dp))
                    .background(scheme.surface)
                    .padding(start = 24.dp, end = 24.dp, top = 28.dp)
                    .navigationBarsPadding()
                    .padding(bottom = 24.dp),
                verticalArrangement = Arrangement.spacedBy(16.dp),
                content = content
            )
        }
    }
}

@Composable
private fun AuthHeader(title: String, subtitle: String, style: AuthHeaderStyle) {
    val underline = style.underline
    val underlineWidth = style.underlineWidth

    Box(modifier = Modifier.fillMaxWidth()) {
        Canvas(
            modifier = Modifier
                .align(Alignment.TopEnd)
                .padding(top = 14.dp, end = 24.dp)
                .size(width = 96.dp, height = 56.dp)
        ) {
            drawIntroSparkle(size.width * 0.16f, size.height * 0.30f, 22.dp.toPx(), style.accent)
            drawIntroPaw(size.width * 0.66f, size.height * 0.58f, 34.dp.toPx(), Color.White.copy(alpha = 0.9f))
            drawIntroSparkle(size.width * 0.94f, size.height * 0.16f, 14.dp.toPx(), Color.White)
        }

        Column(
            modifier = Modifier
                .fillMaxWidth()
                .padding(start = 24.dp, end = 24.dp, top = 14.dp, bottom = 28.dp)
        ) {
            Row(verticalAlignment = Alignment.CenterVertically) {
                Image(
                    painter = painterResource(R.drawable.ic_logo_mark),
                    contentDescription = "Anima Unity",
                    modifier = Modifier.size(width = 33.3.dp, height = 34.dp)
                )
                Spacer(Modifier.width(8.dp))
                Text(
                    text = "Anima\nUnity",
                    style = MaterialTheme.typography.titleMedium,
                    lineHeight = 18.sp,
                    color = InkGreen
                )
            }

            Spacer(Modifier.height(22.dp))

            Row(verticalAlignment = Alignment.Top) {
                Text(
                    text = title,
                    fontFamily = CaveatFont,
                    fontWeight = FontWeight.Bold,
                    fontSize = 46.sp,
                    lineHeight = 46.sp,
                    color = InkGreen,
                    modifier = Modifier
                        .weight(1f, fill = false)
                        .graphicsLayer {
                            rotationZ = -4f
                            transformOrigin = TransformOrigin(0f, 0.5f)
                        }
                        .drawBehind {
                            if (underline != null) {
                                val y = size.height - 2.dp.toPx()
                                val swoosh = Path().apply {
                                    moveTo(size.width * 0.04f, y)
                                    cubicTo(
                                        size.width * 0.30f, y - 7.dp.toPx(),
                                        size.width * 0.62f, y + 3.dp.toPx(),
                                        size.width * 0.96f, y - 4.dp.toPx()
                                    )
                                }
                                drawPath(
                                    path = swoosh,
                                    color = underline,
                                    style = Stroke(width = underlineWidth.toPx(), cap = StrokeCap.Round)
                                )
                            }
                        }
                )

                Spacer(Modifier.width(8.dp))

                Canvas(
                    modifier = Modifier
                        .padding(top = 4.dp)
                        .size(28.dp)
                ) {
                    drawIntroHeart(size.width / 2f, size.height / 2f, size.minDimension, AccentPink)
                }
            }

            Spacer(Modifier.height(14.dp))

            Text(
                text = subtitle,
                style = MaterialTheme.typography.bodyMedium,
                color = InkGreen.copy(alpha = 0.85f),
                modifier = Modifier.fillMaxWidth(0.92f)
            )
        }
    }
}

/** Teal dengan garis bawah hijau tua, sama dengan slide "Rawat dengan Lebih Baik". */
internal val AquaHeader = AuthHeaderStyle(
    top = AquaTop,
    bottom = AquaBottom,
    accent = AccentYellow,
    underline = InkGreen,
    underlineWidth = 3.dp
)
