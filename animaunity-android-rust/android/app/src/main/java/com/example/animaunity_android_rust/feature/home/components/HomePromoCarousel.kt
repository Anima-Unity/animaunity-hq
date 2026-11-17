package com.example.animaunity_android_rust.feature.home.components

import androidx.compose.foundation.BorderStroke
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
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.pager.HorizontalPager
import androidx.compose.foundation.pager.rememberPagerState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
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
private val DsNeutral = Color(0xFFF8F6EB)
private val DsDark = Color(0xFF2E1F1B)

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
        subtitle = "Berikan rumah penuh cinta untuk hewan kesayangan.",
        ctaLabel = "Lihat Hewan",
        startColor = DsNeutral,
        endColor = DsAccent.copy(alpha = 0.28f)
    ),
    PromoSlide(
        title = "Vaksin & Cek Rutin\nLebih Mudah",
        subtitle = "Jadwalkan kunjungan dokter hewan terpercaya di kotamu.",
        ctaLabel = "Cek Jadwal",
        startColor = DsNeutral,
        endColor = DsSecondary.copy(alpha = 0.24f)
    ),
    PromoSlide(
        title = "Bantu Hewan yang\nMembutuhkan!",
        subtitle = "Rp 12.500.000 terkumpul dari target Rp 18.000.000.",
        ctaLabel = "Donasi Sekarang",
        startColor = DsNeutral,
        endColor = DsTertiary.copy(alpha = 0.22f)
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
    val scheme = MaterialTheme.colorScheme
    val isDark = scheme.background.red < 0.25f
    val ink = if (isDark) scheme.onBackground else DsDark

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
                    .clip(RoundedCornerShape(16.dp))
                    .clickable(role = Role.Button, onClick = action),
                shape = RoundedCornerShape(16.dp),
                border = BorderStroke(1.dp, ink.copy(alpha = 0.14f)),
                shadowElevation = 3.dp
            ) {
                Box(
                    modifier = Modifier
                        .fillMaxSize()
                        .background(
                            if (isDark) {
                                Brush.horizontalGradient(listOf(scheme.surface, scheme.surfaceVariant))
                            } else {
                                Brush.horizontalGradient(colors = listOf(slide.startColor, slide.endColor))
                            }
                        )
                ) {
                    Canvas(modifier = Modifier.fillMaxSize()) {
                        val w = size.width
                        val h = size.height
                        drawIntroSparkle(w * 0.86f, h * 0.28f, 16.dp.toPx(), DsAccent)
                        drawIntroSparkle(w * 0.78f, h * 0.72f, 12.dp.toPx(), DsSecondary)
                        drawIntroHeart(w * 0.89f, h * 0.64f, 16.dp.toPx(), DsPrimary)
                    }

                    Column(
                        modifier = Modifier
                            .align(Alignment.CenterStart)
                            .padding(
                                start = AnimaSpacing.lg,
                                end = 72.dp,
                                top = AnimaSpacing.md,
                                bottom = AnimaSpacing.md
                            ),
                        verticalArrangement = Arrangement.spacedBy(6.dp)
                    ) {
                        Text(
                            text = slide.title,
                            fontSize = 18.sp,
                            lineHeight = 22.sp,
                            fontWeight = FontWeight.Bold,
                            color = ink
                        )

                        Text(
                            text = slide.subtitle,
                            fontSize = AnimaFont.small,
                            lineHeight = 14.sp,
                            color = ink.copy(alpha = 0.76f)
                        )

                        Row(
                            modifier = Modifier
                                .padding(top = 2.dp)
                                .clip(CircleShape)
                                .background(DsPrimary)
                                .padding(horizontal = 14.dp, vertical = 6.dp),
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
                        .width(if (active) 16.dp else 6.dp)
                        .clip(CircleShape)
                        .background(if (active) DsPrimary else ink.copy(alpha = 0.22f))
                )
            }
        }
    }
}
