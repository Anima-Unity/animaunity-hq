package com.example.animaunity_android_rust.feature.home.components
import com.example.animaunity_android_rust.core.designsystem.theme.MascotTabbyDark
import com.example.animaunity_android_rust.core.designsystem.theme.MascotTabbyTan
import androidx.compose.material3.MaterialTheme
import com.example.animaunity_android_rust.core.designsystem.theme.ink
import com.example.animaunity_android_rust.core.designsystem.theme.AnimaFont
import com.example.animaunity_android_rust.core.designsystem.theme.AnimaSpacing
import com.example.animaunity_android_rust.core.designsystem.theme.CaveatFont
import com.example.animaunity_android_rust.core.designsystem.theme.ForestGreen
import com.example.animaunity_android_rust.core.designsystem.theme.MintGreen

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.pager.HorizontalPager
import androidx.compose.foundation.pager.rememberPagerState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Surface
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
import com.example.animaunity_android_rust.core.designsystem.theme.AccentPink
import com.example.animaunity_android_rust.core.designsystem.theme.AquaTop
import com.example.animaunity_android_rust.core.designsystem.theme.BrandGreen
import com.example.animaunity_android_rust.core.designsystem.theme.InkGreen
import com.example.animaunity_android_rust.core.designsystem.theme.Mint

private data class PromoSlide(
    val title: String,
    val subtitle: String,
    val ctaLabel: String,
    val startColor: Color,
    val endColor: Color
)

private val PromoSlides = listOf(
    PromoSlide(
        title = "Adopsi Mereka, Ubah\nDunia Mereka",
        subtitle = "Berikan rumah penuh cinta\nuntuk hewan kesayangan.",
        ctaLabel = "Lihat Hewan",
        startColor = Mint,
        endColor = AquaTop.copy(alpha = 0.65f)
    ),
    PromoSlide(
        title = "Vaksin & Cek Rutin\nLebih Mudah",
        subtitle = "Jadwalkan kunjungan dokter\nhewan terpercaya di kotamu.",
        ctaLabel = "Cek Jadwal",
        startColor = AquaTop.copy(alpha = 0.55f),
        endColor = Mint
    ),
    PromoSlide(
        title = "Berbagi Cerita &\nTips Perawatan",
        subtitle = "Terhubung dengan ribuan\npecinta hewan se-Indonesia.",
        ctaLabel = "Gabung Forum",
        startColor = Mint,
        endColor = MintGreen.copy(alpha = 0.6f)
    )
)

@Composable
internal fun HomePromoCarousel(
    onOpenPets: () -> Unit,
    onOpenVetCare: () -> Unit,
    onOpenCommunity: () -> Unit,
    modifier: Modifier = Modifier
) {
    val pagerState = rememberPagerState(pageCount = { PromoSlides.size })

    Column(
        modifier = modifier.fillMaxWidth(),
        horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.spacedBy(AnimaSpacing.sm)
    ) {
        HorizontalPager(
            state = pagerState,
            modifier = Modifier.fillMaxWidth()
        ) { page ->
            val slide = PromoSlides[page]
            val action = when (page) {
                0 -> onOpenPets
                1 -> onOpenVetCare
                else -> onOpenCommunity
            }

            Surface(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(horizontal = AnimaSpacing.lg)
                    .height(152.dp)
                    .clip(MaterialTheme.shapes.large)
                    .clickable(role = Role.Button, onClick = action),
                shape = MaterialTheme.shapes.large,
                shadowElevation = 2.dp
            ) {
                Box(
                    modifier = Modifier
                        .fillMaxSize()
                        .background(
                            Brush.horizontalGradient(
                                colors = listOf(slide.startColor, slide.endColor)
                            )
                        )
                ) {
                    Canvas(modifier = Modifier.fillMaxSize()) {
                        drawCircle(
                            color = ForestGreen.copy(alpha = 0.08f),
                            radius = size.height * 0.65f,
                            center = Offset(size.width * 0.82f, size.height * 0.45f)
                        )
                        drawIntroHeart(
                            cx = size.width * 0.54f,
                            cy = size.height * 0.22f,
                            s = 13.dp.toPx(),
                            color = AccentPink
                        )
                        drawIntroHeart(
                            cx = size.width * 0.48f,
                            cy = size.height * 0.46f,
                            s = 12.dp.toPx(),
                            color = AccentPink
                        )
                    }

                    WavingKittenIllustration(
                        modifier = Modifier
                            .align(Alignment.BottomEnd)
                            .padding(end = 6.dp)
                            .size(width = 138.dp, height = 136.dp)
                    )

                    Column(
                        modifier = Modifier
                            .align(Alignment.CenterStart)
                            .padding(start = AnimaSpacing.lg, end = 126.dp, top = AnimaSpacing.md, bottom = AnimaSpacing.md),
                        verticalArrangement = Arrangement.spacedBy(6.dp)
                    ) {
                        Text(
                            text = slide.title,
                            fontFamily = CaveatFont,
                            fontSize = 22.sp,
                            lineHeight = 24.sp,
                            fontWeight = FontWeight.Bold,
                            color = InkGreen
                        )

                        Text(
                            text = slide.subtitle,
                            fontSize = AnimaFont.small,
                            lineHeight = 13.5.sp,
                            color = InkGreen.copy(alpha = 0.82f)
                        )

                        Row(
                            modifier = Modifier
                                .padding(top = AnimaSpacing.xxs)
                                .clip(CircleShape)
                                .background(InkGreen)
                                .padding(horizontal = AnimaSpacing.md, vertical = 6.dp),
                            verticalAlignment = Alignment.CenterVertically,
                            horizontalArrangement = Arrangement.spacedBy(5.dp)
                        ) {
                            Text(
                                text = slide.ctaLabel,
                                fontSize = AnimaFont.label,
                                fontWeight = FontWeight.SemiBold,
                                color = Color.White
                            )
                            VectorSymbol(
                                symbol = UiSymbol.ArrowRight,
                                tint = Color.White,
                                size = 11.dp
                            )
                        }
                    }
                }
            }
        }

        Row(
            horizontalArrangement = Arrangement.spacedBy(5.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            repeat(PromoSlides.size) { index ->
                val active = pagerState.currentPage == index
                Box(
                    modifier = Modifier
                        .height(6.dp)
                        .width(if (active) 14.dp else 6.dp)
                        .clip(CircleShape)
                        .background(
                            if (active) androidx.compose.material3.MaterialTheme.colorScheme.ink else androidx.compose.material3.MaterialTheme.colorScheme.ink.copy(alpha = 0.25f)
                        )
                )
            }
        }
    }
}

@Composable
private fun WavingKittenIllustration(modifier: Modifier = Modifier) {
    Canvas(modifier = modifier) {
        val w = size.width
        val h = size.height
        val tabbyTan = MascotTabbyTan
        val tabbyDark = MascotTabbyDark
        val stroke = Stroke(width = 1.6.dp.toPx(), cap = StrokeCap.Round, join = StrokeJoin.Round)

        val headCx = w * 0.64f
        val headCy = h * 0.42f
        val headR = w * 0.23f

        drawOval(
            color = tabbyTan,
            topLeft = Offset(headCx - headR * 0.95f, headCy + headR * 0.65f),
            size = Size(headR * 1.9f, h * 0.45f)
        )

        val raisedPaw = Path().apply {
            moveTo(headCx - headR * 0.85f, headCy + headR * 0.90f)
            lineTo(w * 0.22f, h * 0.34f)
            quadraticTo(w * 0.16f, h * 0.24f, w * 0.27f, h * 0.22f)
            lineTo(headCx - headR * 0.42f, headCy + headR * 0.55f)
            close()
        }
        drawPath(raisedPaw, tabbyTan)
        drawPath(raisedPaw, tabbyDark, style = stroke)
        drawCircle(AccentPink.copy(alpha = 0.85f), 4.5.dp.toPx(), Offset(w * 0.25f, h * 0.30f))

        val leftEar = Path().apply {
            moveTo(headCx - headR * 0.82f, headCy - headR * 0.32f)
            lineTo(headCx - headR * 0.72f, headCy - headR * 1.25f)
            lineTo(headCx - headR * 0.15f, headCy - headR * 0.78f)
            close()
        }
        val rightEar = Path().apply {
            moveTo(headCx + headR * 0.82f, headCy - headR * 0.32f)
            lineTo(headCx + headR * 0.72f, headCy - headR * 1.25f)
            lineTo(headCx + headR * 0.15f, headCy - headR * 0.78f)
            close()
        }
        drawPath(leftEar, tabbyTan)
        drawPath(rightEar, tabbyTan)
        drawPath(leftEar, tabbyDark, style = stroke)
        drawPath(rightEar, tabbyDark, style = stroke)

        drawCircle(tabbyTan, headR, Offset(headCx, headCy))
        drawCircle(Color.White.copy(alpha = 0.75f), headR * 0.48f, Offset(headCx, headCy + headR * 0.25f))
        drawCircle(tabbyDark, headR, Offset(headCx, headCy), style = stroke)

        listOf(headCx - headR * 0.36f, headCx + headR * 0.36f).forEach { ex ->
            drawCircle(InkGreen, headR * 0.17f, Offset(ex, headCy - headR * 0.05f))
            drawCircle(Color.White, headR * 0.06f, Offset(ex + headR * 0.05f, headCy - headR * 0.11f))
        }

        drawCircle(AccentPink, 2.4.dp.toPx(), Offset(headCx, headCy + headR * 0.18f))
        val smile = Path().apply {
            moveTo(headCx - headR * 0.16f, headCy + headR * 0.30f)
            quadraticTo(headCx, headCy + headR * 0.44f, headCx + headR * 0.16f, headCy + headR * 0.30f)
        }
        drawPath(smile, tabbyDark, style = stroke)
    }
}
