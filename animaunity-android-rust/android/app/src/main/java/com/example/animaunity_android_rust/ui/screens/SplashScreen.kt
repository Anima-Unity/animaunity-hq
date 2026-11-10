package com.example.animaunity_android_rust.ui.screens

import android.app.Activity
import androidx.compose.animation.AnimatedVisibility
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
import androidx.compose.foundation.Image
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
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.State
import androidx.compose.runtime.getValue
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.drawBehind
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.TransformOrigin
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.graphics.lerp
import androidx.compose.ui.platform.LocalView
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.core.view.WindowCompat
import com.example.animaunity_android_rust.R
import com.example.animaunity_android_rust.ui.theme.CaveatFont
import com.example.animaunity_android_rust.ui.theme.ForestGreen
import kotlin.math.absoluteValue
import kotlinx.coroutines.launch

private data class IntroPage(
    val title: String,
    val subtitle: String? = null,
    val chip: String? = null,
    val cta: String,
    val top: Color,
    val bottom: Color,
    val heart: Color,
    val underline: Color? = null,
    val underlineWidth: Dp = 3.dp
)

private val IntroPages = listOf(
    IntroPage(
        title = "Setiap Hewan\nPunya Cerita",
        subtitle = "Anima Unity menghubungkan hewan, manusia, dan komunitas untuk masa depan yang lebih baik.",
        cta = "Mulai",
        top = Color(0xFFFFD257),
        bottom = Color(0xFFFFCB45),
        heart = IntroPink
    ),
    IntroPage(
        title = "Satu Identitas.\nBanyak\nKemungkinan.",
        chip = "Profil · Rekam Medis · Kepemilikan",
        cta = "Lanjut",
        top = Color(0xFFFCFAF4),
        bottom = Color(0xFFF7F3EA),
        heart = IntroPink
    ),
    IntroPage(
        title = "Rawat dengan\nLebih Baik",
        chip = "Kesehatan dan perawatan dalam satu tempat",
        cta = "Lanjut",
        top = Color(0xFF9DEADC),
        bottom = Color(0xFF7FDACA),
        heart = IntroInk,
        underline = IntroInk
    ),
    IntroPage(
        title = "Lebih Baik\nBersama",
        subtitle = "Bergabung dengan komunitas pecinta hewan untuk berbagi, belajar, dan membuat dampak lebih besar.",
        cta = "Buat Akun",
        top = Color(0xFFFFA8C3),
        bottom = Color(0xFFFFC2D6),
        heart = IntroPink,
        underline = IntroYellow,
        underlineWidth = 8.dp
    )
)

@Composable
fun SplashScreen(onFinished: () -> Unit = {}) {
    val pagerState = rememberPagerState(pageCount = { IntroPages.size })
    val scope = rememberCoroutineScope()
    val current = pagerState.currentPage
    val lastIndex = IntroPages.lastIndex

    // Semua slide berlatar terang, jadi ikon status bar dan navigation bar dibuat gelap selama intro.
    val view = LocalView.current
    DisposableEffect(Unit) {
        val window = (view.context as? Activity)?.window
        if (window != null) {
            val controller = WindowCompat.getInsetsController(window, view)
            val previousStatus = controller.isAppearanceLightStatusBars
            val previousNav = controller.isAppearanceLightNavigationBars
            controller.isAppearanceLightStatusBars = true
            controller.isAppearanceLightNavigationBars = true
            onDispose {
                controller.isAppearanceLightStatusBars = previousStatus
                controller.isAppearanceLightNavigationBars = previousNav
            }
        } else {
            onDispose { }
        }
    }

    val transition = rememberInfiniteTransition(label = "float")
    val bob = transition.animateFloat(
        initialValue = 0f,
        targetValue = 1f,
        animationSpec = infiniteRepeatable(
            animation = tween(durationMillis = 2200, easing = FastOutSlowInEasing),
            repeatMode = RepeatMode.Reverse
        ),
        label = "bob"
    )

    Box(
        modifier = Modifier
            .fillMaxSize()
            .drawBehind {
                // Warna latar menyatu mengikuti posisi geser pager.
                val cur = pagerState.currentPage
                val off = pagerState.currentPageOffsetFraction
                val toIndex = (if (off >= 0f) cur + 1 else cur - 1).coerceIn(0, IntroPages.lastIndex)
                val f = off.absoluteValue
                val from = IntroPages[cur]
                val to = IntroPages[toIndex]
                drawRect(
                    Brush.verticalGradient(
                        listOf(lerp(from.top, to.top, f), lerp(from.bottom, to.bottom, f))
                    )
                )
            }
    ) {
        Column(
            modifier = Modifier
                .fillMaxSize()
                .statusBarsPadding()
                .navigationBarsPadding()
        ) {
            Column(modifier = Modifier.padding(horizontal = 24.dp)) {
                AnimatedVisibility(visible = current == 0) {
                    LogoHeader()
                }

                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(top = 14.dp),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Row(
                        modifier = Modifier.weight(1f),
                        horizontalArrangement = Arrangement.spacedBy(6.dp)
                    ) {
                        IntroPages.indices.forEach { i ->
                            ProgressSegment(active = i <= current, modifier = Modifier.weight(1f))
                        }
                    }

                    Spacer(Modifier.width(12.dp))

                    Text(
                        text = "Lewati",
                        style = MaterialTheme.typography.labelLarge,
                        fontWeight = FontWeight.SemiBold,
                        color = IntroInk,
                        modifier = Modifier
                            .clip(RoundedCornerShape(8.dp))
                            .clickable(onClick = onFinished)
                            .padding(horizontal = 8.dp, vertical = 6.dp)
                    )
                }
            }

            HorizontalPager(
                state = pagerState,
                modifier = Modifier
                    .weight(1f)
                    .fillMaxWidth()
            ) { index ->
                IntroPageContent(
                    index = index,
                    page = IntroPages[index],
                    pagerState = pagerState,
                    bob = bob
                )
            }

            Column(
                modifier = Modifier
                    .padding(horizontal = 24.dp)
                    .padding(top = 8.dp, bottom = 16.dp),
                horizontalAlignment = Alignment.CenterHorizontally
            ) {
                CtaButton(
                    label = IntroPages[current].cta,
                    onClick = {
                        if (current < lastIndex) {
                            scope.launch { pagerState.animateScrollToPage(current + 1) }
                        } else {
                            onFinished()
                        }
                    }
                )

                Spacer(Modifier.height(18.dp))

                PageDots(current = current, total = IntroPages.size)
            }
        }
    }
}

@Composable
private fun LogoHeader() {
    Row(
        modifier = Modifier.padding(top = 14.dp),
        verticalAlignment = Alignment.CenterVertically
    ) {
        Image(
            painter = painterResource(R.drawable.ic_logo_mark),
            contentDescription = "Anima Unity",
            modifier = Modifier.size(width = 33.3.dp, height = 34.dp)
        )

        Spacer(Modifier.width(8.dp))

        Text(
            text = "Anima\nUnity",
            style = MaterialTheme.typography.titleMedium,
            fontWeight = FontWeight.Medium,
            lineHeight = 18.sp,
            color = IntroInk
        )
    }
}

@Composable
private fun ProgressSegment(active: Boolean, modifier: Modifier = Modifier) {
    val color by animateColorAsState(
        targetValue = if (active) IntroInk else IntroInk.copy(alpha = 0.18f),
        label = "segment"
    )
    Box(
        modifier = modifier
            .height(4.dp)
            .clip(CircleShape)
            .background(color)
    )
}

@Composable
private fun IntroPageContent(
    index: Int,
    page: IntroPage,
    pagerState: PagerState,
    bob: State<Float>
) {
    val underline = page.underline
    val underlineWidth = page.underlineWidth

    Column(
        modifier = Modifier
            .fillMaxSize()
            .padding(horizontal = 24.dp)
            .graphicsLayer {
                val distance =
                    ((pagerState.currentPage - index) + pagerState.currentPageOffsetFraction).absoluteValue
                alpha = 1f - 0.7f * distance.coerceIn(0f, 1f)
            }
    ) {
        Spacer(Modifier.height(18.dp))

        Row(verticalAlignment = Alignment.Top) {
            Text(
                text = page.title,
                fontFamily = CaveatFont,
                fontWeight = FontWeight.Bold,
                fontSize = 46.sp,
                lineHeight = 46.sp,
                color = IntroInk,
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
                drawIntroHeart(size.width / 2f, size.height / 2f, size.minDimension, page.heart)
            }
        }

        page.subtitle?.let { text ->
            Spacer(Modifier.height(14.dp))
            Text(
                text = text,
                style = MaterialTheme.typography.bodyMedium,
                color = IntroInk.copy(alpha = 0.85f),
                modifier = Modifier.fillMaxWidth(0.92f)
            )
        }

        Box(
            modifier = Modifier
                .weight(1f)
                .fillMaxWidth()
        ) {
            IntroArt(index = index, bob = bob, modifier = Modifier.fillMaxSize())
        }

        page.chip?.let { text ->
            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(bottom = 4.dp)
                    .graphicsLayer { rotationZ = -2f }
                    .clip(RoundedCornerShape(18.dp))
                    .background(Color(0xFFBFEBD6).copy(alpha = 0.8f))
                    .padding(horizontal = 18.dp, vertical = 12.dp),
                contentAlignment = Alignment.Center
            ) {
                Text(
                    text = text,
                    fontFamily = CaveatFont,
                    fontWeight = FontWeight.SemiBold,
                    fontSize = 20.sp,
                    color = IntroInk,
                    textAlign = TextAlign.Center
                )
            }
        }
    }
}

@Composable
private fun CtaButton(label: String, onClick: () -> Unit) {
    Box(
        modifier = Modifier
            .fillMaxWidth()
            .height(56.dp)
            .clip(CircleShape)
            .background(ForestGreen)
            .clickable(onClick = onClick),
        contentAlignment = Alignment.Center
    ) {
        Row(
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(10.dp)
        ) {
            Crossfade(targetState = label, label = "ctaLabel") { text ->
                Text(
                    text = text,
                    color = Color.White,
                    fontWeight = FontWeight.SemiBold,
                    fontSize = 16.sp
                )
            }

            Canvas(Modifier.size(18.dp)) {
                val w = size.width
                val h = size.height
                val sw = 2.dp.toPx()
                drawLine(Color.White, Offset(w * 0.12f, h * 0.5f), Offset(w * 0.88f, h * 0.5f), strokeWidth = sw, cap = StrokeCap.Round)
                drawLine(Color.White, Offset(w * 0.55f, h * 0.17f), Offset(w * 0.88f, h * 0.5f), strokeWidth = sw, cap = StrokeCap.Round)
                drawLine(Color.White, Offset(w * 0.55f, h * 0.83f), Offset(w * 0.88f, h * 0.5f), strokeWidth = sw, cap = StrokeCap.Round)
            }
        }
    }
}

@Composable
private fun PageDots(current: Int, total: Int) {
    Row(
        horizontalArrangement = Arrangement.spacedBy(8.dp),
        verticalAlignment = Alignment.CenterVertically
    ) {
        repeat(total) { i ->
            val active = i == current
            val dotWidth by animateDpAsState(
                targetValue = if (active) 22.dp else 8.dp,
                label = "dotWidth"
            )
            val dotColor by animateColorAsState(
                targetValue = if (active) IntroInk else IntroInk.copy(alpha = 0.22f),
                label = "dotColor"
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
