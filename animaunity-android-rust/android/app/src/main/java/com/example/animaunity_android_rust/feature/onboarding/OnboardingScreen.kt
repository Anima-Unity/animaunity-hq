package com.example.animaunity_android_rust.feature.onboarding

import androidx.compose.animation.Crossfade
import androidx.compose.animation.animateColorAsState
import androidx.compose.animation.core.FastOutSlowInEasing
import androidx.compose.animation.core.RepeatMode
import androidx.compose.animation.core.animateDpAsState
import androidx.compose.animation.core.animateFloat
import androidx.compose.animation.core.infiniteRepeatable
import androidx.compose.animation.core.rememberInfiniteTransition
import androidx.compose.animation.core.tween
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.pager.HorizontalPager
import androidx.compose.foundation.pager.PagerState
import androidx.compose.foundation.pager.rememberPagerState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.State
import androidx.compose.runtime.getValue
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.animaunity_android_rust.core.designsystem.illustrations.GroovyBackdropStyle
import com.example.animaunity_android_rust.core.designsystem.illustrations.RetroGroovyCompactBackground
import com.example.animaunity_android_rust.core.designsystem.theme.CreamBottom
import com.example.animaunity_android_rust.core.designsystem.theme.CreamTop
import com.example.animaunity_android_rust.core.designsystem.theme.RetroDarkBrown
import com.example.animaunity_android_rust.core.designsystem.theme.RetroOrange
import com.example.animaunity_android_rust.core.designsystem.theme.RetroYellow
import kotlin.math.absoluteValue
import kotlinx.coroutines.launch

private data class RetroOnboardingPage(
    val title: String,
    val subtitle: String,
    val cta: String
)

private val RetroOnboardingPages = listOf(
    RetroOnboardingPage(
        title = "Small Actions,\nBig Impact",
        subtitle = "Bantu hewan yang membutuhkan, mulai dari laporan hingga adopsi.",
        cta = "Lanjut"
    ),
    RetroOnboardingPage(
        title = "Adopt, Donate,\nBe the Hero",
        subtitle = "Temukan hewan kesayangan, berikan donasi, dan dukung kesejahteraan mereka.",
        cta = "Lanjut"
    ),
    RetroOnboardingPage(
        title = "A Kinder\nWorld Together",
        subtitle = "Bersama Anima Unity, kita wujudkan dunia yang lebih baik untuk hewan.",
        cta = "Mulai"
    )
)

@Composable
fun OnboardingScreen(
    onSkip: () -> Unit = {},
    onFinished: () -> Unit = {}
) {
    val scheme = MaterialTheme.colorScheme
    val isDark = scheme.background.red < 0.25f
    val bgTop = if (isDark) scheme.background else CreamTop
    val bgBottom = if (isDark) scheme.surface else CreamBottom
    val inkColor = if (isDark) scheme.onBackground else RetroDarkBrown

    val pagerState = rememberPagerState(pageCount = { RetroOnboardingPages.size })
    val scope = rememberCoroutineScope()
    val current = pagerState.currentPage
    val lastIndex = RetroOnboardingPages.lastIndex

    val transition = rememberInfiniteTransition(label = "onboarding_float")
    val bob = transition.animateFloat(
        initialValue = 0f,
        targetValue = 1f,
        animationSpec = infiniteRepeatable(
            animation = tween(durationMillis = 2200, easing = FastOutSlowInEasing),
            repeatMode = RepeatMode.Reverse
        ),
        label = "bob"
    )

    RetroGroovyCompactBackground(
        style = GroovyBackdropStyle.CompactFull
    ) {
        Column(
            modifier = Modifier
                .fillMaxSize()
                .statusBarsPadding()
                .navigationBarsPadding()
        ) {
            HorizontalPager(
                state = pagerState,
                modifier = Modifier
                    .weight(1f)
                    .fillMaxWidth()
            ) { index ->
                RetroOnboardingPageContent(
                    index = index,
                    page = RetroOnboardingPages[index],
                    pagerState = pagerState,
                    bob = bob,
                    inkColor = inkColor
                )
            }

            // Bottom area: Dots indikator di atas, lalu "Lewati" + Pill CTA "Lanjut ->" / "Mulai ->"
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(horizontal = 24.dp)
                    .padding(top = 6.dp, bottom = 18.dp),
                horizontalAlignment = Alignment.CenterHorizontally,
                verticalArrangement = Arrangement.spacedBy(16.dp)
            ) {
                PageDots(
                    current = current,
                    total = RetroOnboardingPages.size,
                    activeColor = RetroOrange,
                    inactiveColor = inkColor.copy(alpha = 0.22f)
                )

                Row(
                    modifier = Modifier.fillMaxWidth(),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.SpaceBetween
                ) {
                    Text(
                        text = "Lewati",
                        style = MaterialTheme.typography.titleSmall,
                        fontWeight = FontWeight.SemiBold,
                        color = inkColor.copy(alpha = 0.85f),
                        modifier = Modifier
                            .clip(RoundedCornerShape(12.dp))
                            .clickable(role = Role.Button, onClick = onSkip)
                            .padding(horizontal = 12.dp, vertical = 12.dp)
                    )

                    RetroPillCtaButton(
                        label = RetroOnboardingPages[current].cta,
                        onClick = {
                            if (current < lastIndex) {
                                scope.launch { pagerState.animateScrollToPage(current + 1) }
                            } else {
                                onFinished()
                            }
                        }
                    )
                }
            }
        }
    }
}

@Composable
private fun RetroOnboardingPageContent(
    index: Int,
    page: RetroOnboardingPage,
    pagerState: PagerState,
    bob: State<Float>,
    inkColor: Color
) {
    Column(
        modifier = Modifier
            .fillMaxSize()
            .padding(horizontal = 24.dp)
            .graphicsLayer {
                val distance =
                    ((pagerState.currentPage - index) + pagerState.currentPageOffsetFraction).absoluteValue
                alpha = 1f - 0.65f * distance.coerceIn(0f, 1f)
            }
    ) {
        Spacer(Modifier.height(34.dp))

        Row(
            modifier = Modifier.fillMaxWidth(),
            verticalAlignment = Alignment.Top,
            horizontalArrangement = Arrangement.SpaceBetween
        ) {
            Text(
                text = page.title,
                fontSize = 31.sp,
                lineHeight = 35.sp,
                fontWeight = FontWeight.ExtraBold,
                letterSpacing = (-0.7).sp,
                color = inkColor,
                modifier = Modifier
                    .weight(1f)
                    .graphicsLayer { rotationZ = -2.5f }
            )

            // 3 garis sinar retro kuning di kanan judul (sesuai referensi)
            Canvas(
                modifier = Modifier
                    .padding(top = 4.dp, start = 6.dp)
                    .size(28.dp)
            ) {
                val sw = 3.2.dp.toPx()
                drawLine(
                    color = RetroYellow,
                    start = Offset(size.width * 0.15f, size.height * 0.35f),
                    end = Offset(size.width * 0.65f, size.height * 0.08f),
                    strokeWidth = sw,
                    cap = StrokeCap.Round
                )
                drawLine(
                    color = RetroYellow,
                    start = Offset(size.width * 0.25f, size.height * 0.58f),
                    end = Offset(size.width * 0.88f, size.height * 0.45f),
                    strokeWidth = sw,
                    cap = StrokeCap.Round
                )
                drawLine(
                    color = RetroYellow,
                    start = Offset(size.width * 0.22f, size.height * 0.80f),
                    end = Offset(size.width * 0.78f, size.height * 0.86f),
                    strokeWidth = sw,
                    cap = StrokeCap.Round
                )
            }
        }

        Spacer(Modifier.height(14.dp))

        Text(
            text = page.subtitle,
            style = MaterialTheme.typography.bodyLarge,
            lineHeight = 22.sp,
            color = inkColor.copy(alpha = 0.84f),
            modifier = Modifier.fillMaxWidth(0.92f)
        )

        Spacer(Modifier.height(12.dp))

        Box(
            modifier = Modifier
                .weight(1f)
                .fillMaxWidth()
        ) {
            IntroArt(
                index = index,
                bob = bob,
                modifier = Modifier.fillMaxSize()
            )
        }
    }
}

@Composable
private fun RetroPillCtaButton(
    label: String,
    onClick: () -> Unit
) {
    Box(
        modifier = Modifier
            .height(50.dp)
            .clip(CircleShape)
            .background(RetroOrange)
            .clickable(role = Role.Button, onClick = onClick)
            .padding(horizontal = 28.dp),
        contentAlignment = Alignment.Center
    ) {
        Row(
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(10.dp)
        ) {
            Crossfade(targetState = label, label = "cta_label") { text ->
                Text(
                    text = text,
                    color = Color.White,
                    fontWeight = FontWeight.Bold,
                    fontSize = 15.sp
                )
            }

            Canvas(Modifier.size(16.dp)) {
                val w = size.width
                val h = size.height
                val sw = 2.dp.toPx()
                drawLine(Color.White, Offset(w * 0.12f, h * 0.5f), Offset(w * 0.88f, h * 0.5f), strokeWidth = sw, cap = StrokeCap.Round)
                drawLine(Color.White, Offset(w * 0.55f, h * 0.18f), Offset(w * 0.88f, h * 0.5f), strokeWidth = sw, cap = StrokeCap.Round)
                drawLine(Color.White, Offset(w * 0.55f, h * 0.82f), Offset(w * 0.88f, h * 0.5f), strokeWidth = sw, cap = StrokeCap.Round)
            }
        }
    }
}

@Composable
private fun PageDots(
    current: Int,
    total: Int,
    activeColor: Color,
    inactiveColor: Color
) {
    Row(
        horizontalArrangement = Arrangement.spacedBy(8.dp),
        verticalAlignment = Alignment.CenterVertically
    ) {
        repeat(total) { i ->
            val active = i == current
            val dotWidth by animateDpAsState(
                targetValue = if (active) 20.dp else 8.dp,
                label = "dot_width"
            )
            val dotColor by animateColorAsState(
                targetValue = if (active) activeColor else inactiveColor,
                label = "dot_color"
            )
            Box(
                modifier = Modifier
                    .size(width = dotWidth, height = 8.dp)
                    .clip(CircleShape)
                    .background(dotColor)
            )
        }
    }
}
