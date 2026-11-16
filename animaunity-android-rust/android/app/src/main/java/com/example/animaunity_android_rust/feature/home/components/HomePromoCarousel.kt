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


                    Column(
                        modifier = Modifier
                            .align(Alignment.CenterStart)
                            .padding(start = AnimaSpacing.lg, end = AnimaSpacing.lg, top = AnimaSpacing.md, bottom = AnimaSpacing.md),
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
