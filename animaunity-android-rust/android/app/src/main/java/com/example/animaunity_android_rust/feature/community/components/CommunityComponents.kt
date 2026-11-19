package com.example.animaunity_android_rust.feature.community.components

import androidx.compose.animation.core.Spring
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.spring
import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.alpha
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.scale
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.StrokeJoin
import androidx.compose.ui.graphics.drawscope.DrawScope
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.lerp
import androidx.compose.ui.unit.sp
import com.example.animaunity_android_rust.app.shell.components.GlobalHeader
import com.example.animaunity_android_rust.core.designsystem.components.UserAvatar
import com.example.animaunity_android_rust.core.designsystem.components.UiSymbol
import com.example.animaunity_android_rust.core.designsystem.components.VectorSymbol
import com.example.animaunity_android_rust.core.designsystem.illustrations.drawIntroHeart
import com.example.animaunity_android_rust.core.designsystem.illustrations.drawIntroSparkle
import com.example.animaunity_android_rust.core.model.PostUi
import kotlin.math.PI
import kotlin.math.cos
import kotlin.math.sin

// Palet 70s Retro Groovy sesuai referensi 1000175970.jpg & 1000176092.png
private val GroovyInk = Color(0xFF2B231D)
private val GroovyOrange = Color(0xFFE85D3F)
private val GroovyMarigold = Color(0xFFF59E2D)
private val GroovyButter = Color(0xFFFBE88E)
private val GroovySage = Color(0xFF7FB8B0)
private val GroovyBlue = Color(0xFF3D7896)
private val GroovyCream = Color(0xFFE7DEC8)

private val DsPrimary = Color(0xFFE85A3C)
private val DsSecondary = Color(0xFF4EC0B2)
private val DsAccent = Color(0xFFF6C445)
private val DsTertiary = Color(0xFFA97BE5)
private val DsPastel = Color(0xFFD9C6F7)
private val DsNeutral = Color(0xFFF8F6EB)
private val DsDark = Color(0xFF2E1F1B)
private val DsSurface = Color(0xFFFFFFFF)

@Composable
internal fun CommunityHero(
    onWriteClick: () -> Unit,
    onGuidelinesClick: () -> Unit = {},
    collapseFraction: Float = 0f,
    modifier: Modifier = Modifier
) {
    val scheme = MaterialTheme.colorScheme
    val isDark = scheme.background.red < 0.25f
    val ink = if (isDark) scheme.onBackground else DsDark
    val f = collapseFraction.coerceIn(0f, 1f)
    val heroShape = RoundedCornerShape(
        bottomStart = lerp(28.dp, 18.dp, f),
        bottomEnd = lerp(28.dp, 18.dp, f)
    )
    val expandableHeight = lerp(84.dp, 0.dp, f)
    val contentAlpha = (1f - f * 1.45f).coerceIn(0f, 1f)

    Box(
        modifier = modifier
            .fillMaxWidth()
            .clip(heroShape)
            .background(
                if (isDark) {
                    Brush.verticalGradient(listOf(scheme.surface, scheme.surfaceVariant))
                } else {
                    Brush.verticalGradient(
                        colors = listOf(
                            DsNeutral,
                            DsAccent.copy(alpha = lerpFloat(0.24f, 0.12f, f)),
                            DsSecondary.copy(alpha = lerpFloat(0.18f, 0.08f, f))
                        )
                    )
                }
            )
            .border(1.dp, ink.copy(alpha = 0.12f), heroShape)
    ) {
        if (contentAlpha > 0.02f) {
            Canvas(
                modifier = Modifier
                    .matchParentSize()
                    .alpha(contentAlpha)
            ) {
                val w = size.width
                val h = size.height
                val outline = Stroke(width = 1.35.dp.toPx(), cap = StrokeCap.Round, join = StrokeJoin.Round)

                val cx = w * 0.72f
                val cy = h * 0.98f
                val bands = listOf(
                    DsPrimary to w * 0.42f,
                    DsAccent to w * 0.35f,
                    DsSecondary to w * 0.28f,
                    DsTertiary to w * 0.21f
                )
                bands.forEach { (color, r) ->
                    drawArc(
                        color = color.copy(alpha = 0.70f),
                        startAngle = 180f,
                        sweepAngle = 180f,
                        useCenter = true,
                        topLeft = Offset(cx - r, cy - r),
                        size = Size(r * 2f, r * 2f)
                    )
                    drawArc(
                        color = GroovyInk.copy(alpha = 0.55f),
                        startAngle = 180f,
                        sweepAngle = 180f,
                        useCenter = false,
                        topLeft = Offset(cx - r, cy - r),
                        size = Size(r * 2f, r * 2f),
                        style = outline
                    )
                }

                drawCircle(DsSurface.copy(alpha = 0.92f), 24.dp.toPx(), Offset(w * 0.14f, h * 0.98f))
                drawCircle(DsSurface.copy(alpha = 0.92f), 30.dp.toPx(), Offset(w * 0.34f, h * 1.02f))
                drawCircle(DsSurface.copy(alpha = 0.92f), 26.dp.toPx(), Offset(w * 0.64f, h * 1.00f))
                drawCircle(DsSurface.copy(alpha = 0.92f), 28.dp.toPx(), Offset(w * 0.88f, h * 0.98f))

                drawRetroFlower(Offset(w * 0.11f, h * 0.74f), 11.dp.toPx(), DsAccent, DsPrimary)
                drawRetroFlower(Offset(w * 0.89f, h * 0.76f), 10.dp.toPx(), DsAccent, DsPrimary)

                drawIntroSparkle(w * 0.08f, h * 0.44f, 13.dp.toPx(), DsPrimary)
                drawIntroSparkle(w * 0.92f, h * 0.48f, 14.dp.toPx(), DsAccent)
            }
        }

        Column(
            modifier = Modifier
                .fillMaxWidth()
                .statusBarsPadding()
                .padding(
                    start = 18.dp,
                    end = 18.dp,
                    top = 6.dp,
                    bottom = lerp(18.dp, 8.dp, f)
                ),
            horizontalAlignment = Alignment.CenterHorizontally
        ) {
            GlobalHeader(
                onNotifications = onGuidelinesClick,
                trailingAction = {
                    Row(
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.spacedBy(8.dp)
                    ) {
                        if (f > 0.45f) {
                            Text(
                                text = "Community",
                                fontSize = 15.sp,
                                fontWeight = FontWeight.ExtraBold,
                                color = ink,
                                modifier = Modifier.alpha(((f - 0.45f) / 0.55f).coerceIn(0f, 1f))
                            )
                        }

                        Surface(
                            onClick = onWriteClick,
                            shape = CircleShape,
                            color = DsPrimary,
                            border = BorderStroke(1.2.dp, GroovyInk),
                            shadowElevation = 2.dp
                        ) {
                            Row(
                                modifier = Modifier.padding(horizontal = 12.dp, vertical = 7.dp),
                                verticalAlignment = Alignment.CenterVertically,
                                horizontalArrangement = Arrangement.spacedBy(5.dp)
                            ) {
                                VectorSymbol(UiSymbol.Plus, Color.White, size = 13.dp)
                                Text(
                                    text = "Tulis",
                                    fontSize = 12.sp,
                                    fontWeight = FontWeight.Bold,
                                    color = Color.White
                                )
                            }
                        }
                    }
                }
            )

            if (expandableHeight > 1.dp) {
                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .height(expandableHeight)
                        .alpha(contentAlpha),
                    horizontalAlignment = Alignment.CenterHorizontally,
                    verticalArrangement = Arrangement.Center
                ) {
                    Row(
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.spacedBy(8.dp)
                    ) {
                        SunburstAccent(leftSide = true)
                        Text(
                            text = "Animal Community",
                            fontSize = 23.sp,
                            lineHeight = 28.sp,
                            fontWeight = FontWeight.ExtraBold,
                            color = ink,
                            textAlign = TextAlign.Center
                        )
                        SunburstAccent(leftSide = false)
                    }

                    Text(
                        text = "Share, care, and grow together ♥",
                        fontSize = 13.sp,
                        fontWeight = FontWeight.Medium,
                        color = ink.copy(alpha = 0.82f),
                        textAlign = TextAlign.Center,
                        modifier = Modifier.padding(top = 4.dp)
                    )
                }
            }
        }
    }
}

private fun lerpFloat(start: Float, stop: Float, fraction: Float): Float =
    start + (stop - start) * fraction

@Composable
private fun SunburstAccent(leftSide: Boolean) {
    Canvas(modifier = Modifier.size(width = 16.dp, height = 22.dp)) {
        val w = size.width
        val h = size.height
        val sw = 2.2.dp.toPx()
        if (leftSide) {
            drawLine(DsAccent, Offset(w * 0.25f, h * 0.22f), Offset(w * 0.85f, h * 0.34f), sw, StrokeCap.Round)
            drawLine(DsAccent, Offset(w * 0.10f, h * 0.50f), Offset(w * 0.80f, h * 0.50f), sw, StrokeCap.Round)
            drawLine(DsAccent, Offset(w * 0.25f, h * 0.78f), Offset(w * 0.85f, h * 0.66f), sw, StrokeCap.Round)
        } else {
            drawLine(DsAccent, Offset(w * 0.75f, h * 0.22f), Offset(w * 0.15f, h * 0.34f), sw, StrokeCap.Round)
            drawLine(DsAccent, Offset(w * 0.90f, h * 0.50f), Offset(w * 0.20f, h * 0.50f), sw, StrokeCap.Round)
            drawLine(DsAccent, Offset(w * 0.75f, h * 0.78f), Offset(w * 0.15f, h * 0.66f), sw, StrokeCap.Round)
        }
    }
}

private fun DrawScope.drawRetroFlower(
    center: Offset,
    radius: Float,
    petalColor: Color,
    coreColor: Color
) {
    val outline = Stroke(width = 1.2.dp.toPx(), cap = StrokeCap.Round)
    val count = 6
    for (i in 0 until count) {
        val angle = (i * 2.0 * PI) / count
        val px = center.x + cos(angle).toFloat() * radius * 0.60f
        val py = center.y + sin(angle).toFloat() * radius * 0.60f
        drawCircle(petalColor, radius * 0.44f, Offset(px, py))
        drawCircle(GroovyInk, radius * 0.44f, Offset(px, py), style = outline)
    }
    drawCircle(coreColor, radius * 0.36f, center)
    drawCircle(GroovyInk, radius * 0.36f, center, style = outline)
}

@Composable
internal fun CommunityFilterRow(
    filters: List<String>,
    selectedFilter: String,
    onSelectFilter: (String) -> Unit,
    modifier: Modifier = Modifier
) {
    val scheme = MaterialTheme.colorScheme
    val isDark = scheme.background.red < 0.25f
    val ink = if (isDark) scheme.onBackground else DsDark

    Row(
        modifier = modifier
            .fillMaxWidth()
            .horizontalScroll(rememberScrollState())
            .padding(horizontal = 16.dp),
        horizontalArrangement = Arrangement.spacedBy(8.dp)
    ) {
        filters.forEach { label ->
            val selected = selectedFilter == label
            val bg = if (selected) DsPrimary else if (isDark) scheme.surface else DsNeutral
            val fg = if (selected) Color.White else ink
            val border = if (selected) DsPrimary else ink.copy(alpha = 0.16f)

            Surface(
                onClick = { onSelectFilter(label) },
                shape = CircleShape,
                color = bg,
                border = BorderStroke(1.dp, border),
                shadowElevation = if (selected) 2.dp else 0.dp
            ) {
                Text(
                    text = label,
                    fontSize = 12.sp,
                    fontWeight = if (selected) FontWeight.Bold else FontWeight.SemiBold,
                    color = fg,
                    modifier = Modifier.padding(horizontal = 14.dp, vertical = 8.dp)
                )
            }
        }
    }
}

@Composable
internal fun CommunityShareComposerBar(
    userName: String,
    onClick: () -> Unit,
    modifier: Modifier = Modifier,
    avatarUrl: String? = null
) {
    val scheme = MaterialTheme.colorScheme
    val isDark = scheme.background.red < 0.25f
    val ink = if (isDark) scheme.onBackground else DsDark
    val cardBg = if (isDark) scheme.surface else DsSurface

    Surface(
        onClick = onClick,
        shape = RoundedCornerShape(16.dp),
        color = cardBg,
        border = BorderStroke(1.dp, ink.copy(alpha = 0.14f)),
        shadowElevation = 2.dp,
        modifier = modifier
            .fillMaxWidth()
            .padding(horizontal = 16.dp)
    ) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .padding(horizontal = 12.dp, vertical = 10.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(10.dp)
        ) {
            UserAvatar(name = userName, avatarUrl = avatarUrl, diameter = 36.dp)

            Text(
                text = "Share something...",
                fontSize = 13.5.sp,
                color = ink.copy(alpha = 0.52f),
                modifier = Modifier.weight(1f)
            )

            // Stiker foto polaroid retro 70s tanpa border kaku
            Canvas(modifier = Modifier.size(26.dp)) {
                val w = size.width
                val h = size.height
                val outline = Stroke(width = 1.35.dp.toPx(), cap = StrokeCap.Round, join = StrokeJoin.Round)
                drawRoundRect(
                    color = GroovyCream,
                    topLeft = Offset(w * 0.14f, h * 0.14f),
                    size = Size(w * 0.72f, h * 0.72f),
                    cornerRadius = CornerRadius(5.dp.toPx())
                )
                drawRoundRect(
                    color = GroovyInk,
                    topLeft = Offset(w * 0.14f, h * 0.14f),
                    size = Size(w * 0.72f, h * 0.72f),
                    cornerRadius = CornerRadius(5.dp.toPx()),
                    style = outline
                )
                drawCircle(GroovyMarigold, 2.4.dp.toPx(), Offset(w * 0.34f, h * 0.36f))
                val hill = Path().apply {
                    moveTo(w * 0.18f, h * 0.76f)
                    quadraticTo(w * 0.42f, h * 0.46f, w * 0.62f, h * 0.64f)
                    quadraticTo(w * 0.72f, h * 0.52f, w * 0.82f, h * 0.76f)
                    close()
                }
                drawPath(hill, GroovySage)
                drawPath(hill, GroovyInk, style = outline)
            }
        }
    }
}

@Composable
internal fun CommunityPostCard(
    post: PostUi,
    onUpvote: () -> Unit,
    onOpenReplies: () -> Unit,
    onToggleBookmark: () -> Unit = {},
    isDetail: Boolean = false,
    modifier: Modifier = Modifier
) {
    val scheme = MaterialTheme.colorScheme
    val isDark = scheme.background.red < 0.25f
    val ink = if (isDark) scheme.onBackground else DsDark
    val cardBg = if (isDark) scheme.surface else DsSurface

    val isUrgentPost = post.urgency.equals("urgent", ignoreCase = true) ||
        post.tag.equals("Urgent SOS", ignoreCase = true)

    val upvoteScale by animateFloatAsState(
        targetValue = if (post.isUpvotedByMe) 1.15f else 1f,
        animationSpec = spring(
            dampingRatio = Spring.DampingRatioMediumBouncy,
            stiffness = Spring.StiffnessMediumLow
        ),
        label = "upvoteScale"
    )

    Surface(
        onClick = if (isDetail) ({}) else onOpenReplies,
        enabled = !isDetail,
        shape = RoundedCornerShape(18.dp),
        color = cardBg,
        border = BorderStroke(
            width = if (post.isPinned || isUrgentPost) 1.4.dp else 1.dp,
            color = if (isUrgentPost) DsPrimary else ink.copy(alpha = 0.14f)
        ),
        shadowElevation = 2.dp,
        modifier = modifier.fillMaxWidth()
    ) {
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .padding(14.dp),
            verticalArrangement = Arrangement.spacedBy(10.dp)
        ) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.SpaceBetween
            ) {
                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(10.dp),
                    modifier = Modifier.weight(1f)
                ) {
                    UserAvatar(name = post.author, avatarUrl = post.avatarUrl, diameter = 40.dp)

                    Column(verticalArrangement = Arrangement.spacedBy(2.dp)) {
                        Row(
                            verticalAlignment = Alignment.CenterVertically,
                            horizontalArrangement = Arrangement.spacedBy(5.dp)
                        ) {
                            Text(
                                text = post.author,
                                fontSize = 15.sp,
                                fontWeight = FontWeight.Bold,
                                color = ink,
                                maxLines = 1,
                                overflow = TextOverflow.Ellipsis
                            )

                            // Stiker bunga aster kecil sebagai verified badge
                            Canvas(modifier = Modifier.size(16.dp)) {
                                drawRetroFlower(
                                    center = Offset(size.width / 2f, size.height / 2f),
                                    radius = size.minDimension * 0.44f,
                                    petalColor = GroovyMarigold,
                                    coreColor = GroovyOrange
                                )
                            }
                        }

                        Row(
                            verticalAlignment = Alignment.CenterVertically,
                            horizontalArrangement = Arrangement.spacedBy(6.dp)
                        ) {
                            Text(
                                text = "${post.time} •",
                                fontSize = 11.5.sp,
                                color = ink.copy(alpha = 0.62f)
                            )

                            Box(
                                modifier = Modifier
                                    .clip(CircleShape)
                                    .background(
                                        if (isUrgentPost) DsPrimary.copy(alpha = 0.16f)
                                        else DsPastel.copy(alpha = 0.65f)
                                    )
                                    .padding(horizontal = 8.dp, vertical = 2.dp)
                            ) {
                                Text(
                                    text = post.tag,
                                    fontSize = 10.sp,
                                    fontWeight = FontWeight.SemiBold,
                                    color = if (isUrgentPost) DsPrimary else DsDark
                                )
                            }
                        }
                    }
                }

                Box(
                    modifier = Modifier
                        .size(28.dp)
                        .clip(CircleShape)
                        .clickable(role = Role.Button, onClick = onOpenReplies),
                    contentAlignment = Alignment.Center
                ) {
                    Text(
                        text = "⋮",
                        fontSize = 18.sp,
                        fontWeight = FontWeight.Bold,
                        color = ink.copy(alpha = 0.72f)
                    )
                }
            }

            if (post.title.isNotBlank()) {
                Text(
                    text = post.title,
                    fontSize = if (isDetail) 18.sp else 15.sp,
                    lineHeight = if (isDetail) 24.sp else 20.sp,
                    fontWeight = FontWeight.Bold,
                    color = ink,
                    maxLines = if (isDetail) Int.MAX_VALUE else 2,
                    overflow = TextOverflow.Ellipsis
                )
            }

            if (post.body.isNotBlank()) {
                Text(
                    text = post.body,
                    fontSize = 13.5.sp,
                    lineHeight = 19.sp,
                    color = ink.copy(alpha = 0.88f),
                    maxLines = if (isDetail) Int.MAX_VALUE else 4,
                    overflow = TextOverflow.Ellipsis
                )
            }

            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .height(if (isDetail) 168.dp else 132.dp)
                    .clip(RoundedCornerShape(14.dp))
                    .background(
                        Brush.horizontalGradient(
                            colors = listOf(
                                DsNeutral,
                                DsAccent.copy(alpha = 0.30f),
                                DsSecondary.copy(alpha = 0.24f)
                            )
                        )
                    )
                    .border(1.dp, DsDark.copy(alpha = 0.14f), RoundedCornerShape(14.dp))
            ) {
                Canvas(modifier = Modifier.fillMaxSize()) {
                    val w = size.width
                    val h = size.height
                    val stroke = Stroke(width = 1.4.dp.toPx(), cap = StrokeCap.Round, join = StrokeJoin.Round)

                    val hill = Path().apply {
                        moveTo(0f, h)
                        lineTo(0f, h * 0.68f)
                        quadraticTo(w * 0.38f, h * 0.45f, w * 0.76f, h * 0.72f)
                        quadraticTo(w * 0.90f, h * 0.80f, w, h * 0.66f)
                        lineTo(w, h)
                        close()
                    }
                    drawPath(hill, DsSecondary.copy(alpha = 0.34f))
                    drawPath(hill, DsDark.copy(alpha = 0.32f), style = stroke)

                    val origin = Offset(w * 0.78f, h * 0.34f)
                    listOf(-0.65f, -0.35f, -0.05f).forEach { angle ->
                        val dx = cos(angle)
                        val dy = sin(angle)
                        drawLine(
                            color = DsDark,
                            start = Offset(origin.x + dx * 10.dp.toPx(), origin.y + dy * 10.dp.toPx()),
                            end = Offset(origin.x + dx * 22.dp.toPx(), origin.y + dy * 22.dp.toPx()),
                            strokeWidth = 2.dp.toPx(),
                            cap = StrokeCap.Round
                        )
                    }

                    drawIntroSparkle(w * 0.14f, h * 0.28f, 14.dp.toPx(), DsPrimary)
                    drawIntroHeart(w * 0.88f, h * 0.70f, 16.dp.toPx(), DsPrimary)
                }

                if (isDetail) {
                    Box(
                        modifier = Modifier
                            .align(Alignment.TopEnd)
                            .padding(10.dp)
                            .clip(CircleShape)
                            .background(DsDark.copy(alpha = 0.75f))
                            .padding(horizontal = 9.dp, vertical = 3.dp)
                    ) {
                        Text(
                            text = "1/1",
                            fontSize = 11.sp,
                            fontWeight = FontWeight.Bold,
                            color = Color.White
                        )
                    }
                }
            }

            // Bar Reaksi Stiker 70s Groovy (tanpa border kotak kaku & tanpa ikon standar)
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(top = 2.dp),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(18.dp)
                ) {
                    Row(
                        modifier = Modifier
                            .clickable(role = Role.Button, onClick = onUpvote)
                            .padding(vertical = 2.dp),
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.spacedBy(5.dp)
                    ) {
                        GroovyHeartActionSticker(
                            active = post.isUpvotedByMe,
                            modifier = Modifier.scale(upvoteScale)
                        )
                        Text(
                            text = post.likes.toString(),
                            fontSize = 13.sp,
                            fontWeight = FontWeight.SemiBold,
                            color = ink
                        )
                    }

                    Row(
                        modifier = Modifier
                            .clickable(role = Role.Button, onClick = onOpenReplies)
                            .padding(vertical = 2.dp),
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.spacedBy(5.dp)
                    ) {
                        GroovySpeechHeartSticker()
                        Text(
                            text = post.comments.toString(),
                            fontSize = 13.sp,
                            fontWeight = FontWeight.SemiBold,
                            color = ink
                        )
                    }

                    GroovyRainbowArrowSticker()
                }

                Box(
                    modifier = Modifier
                        .size(28.dp)
                        .clickable(role = Role.Button, onClick = onToggleBookmark),
                    contentAlignment = Alignment.Center
                ) {
                    GroovyRibbonBookmarkSticker(active = post.isBookmarkedByMe)
                }
            }
        }
    }
}

@Composable
internal fun GroovyHeartActionSticker(
    active: Boolean,
    modifier: Modifier = Modifier,
    size: Dp = 24.dp
) {
    Canvas(modifier = modifier.size(size)) {
        val w = this.size.width
        val h = this.size.height
        val cx = w * 0.50f
        val cy = h * 0.52f
        val r = w * 0.37f
        val heart = Path().apply {
            moveTo(cx, cy + r * 0.88f)
            cubicTo(cx - r * 1.15f, cy + r * 0.14f, cx - r * 1.10f, cy - r * 0.84f, cx, cy - r * 0.34f)
            cubicTo(cx + r * 1.10f, cy - r * 0.84f, cx + r * 1.15f, cy + r * 0.14f, cx, cy + r * 0.88f)
            close()
        }
        drawPath(heart, if (active) GroovyOrange else GroovyButter)
        drawPath(heart, GroovyInk, style = Stroke(width = 1.35.dp.toPx(), cap = StrokeCap.Round, join = StrokeJoin.Round))
        drawCircle(Color.White.copy(alpha = 0.85f), 1.4.dp.toPx(), Offset(cx - r * 0.42f, cy - r * 0.24f))
    }
}

@Composable
internal fun GroovySpeechHeartSticker(
    modifier: Modifier = Modifier,
    size: Dp = 24.dp
) {
    Canvas(modifier = modifier.size(size)) {
        val w = this.size.width
        val h = this.size.height
        val outline = Stroke(width = 1.35.dp.toPx(), cap = StrokeCap.Round, join = StrokeJoin.Round)
        val bubble = Path().apply {
            moveTo(w * 0.20f, h * 0.72f)
            cubicTo(w * 0.08f, h * 0.54f, w * 0.14f, h * 0.20f, w * 0.50f, h * 0.20f)
            cubicTo(w * 0.86f, h * 0.20f, w * 0.92f, h * 0.68f, w * 0.54f, h * 0.72f)
            lineTo(w * 0.30f, h * 0.88f)
            lineTo(w * 0.32f, h * 0.72f)
            close()
        }
        drawPath(bubble, GroovyCream)
        drawPath(bubble, GroovyInk, style = outline)
        drawIntroHeart(w * 0.50f, h * 0.46f, w * 0.25f, GroovyOrange)
    }
}

@Composable
internal fun GroovyRainbowArrowSticker(
    modifier: Modifier = Modifier,
    size: Dp = 24.dp
) {
    Canvas(modifier = modifier.size(size)) {
        val w = this.size.width
        val h = this.size.height
        val outline = Stroke(width = 1.35.dp.toPx(), cap = StrokeCap.Round, join = StrokeJoin.Round)
        val arrow = Path().apply {
            moveTo(w * 0.16f, h * 0.80f)
            quadraticTo(w * 0.22f, h * 0.38f, w * 0.56f, h * 0.38f)
            lineTo(w * 0.56f, h * 0.20f)
            lineTo(w * 0.88f, h * 0.48f)
            lineTo(w * 0.56f, h * 0.76f)
            lineTo(w * 0.56f, h * 0.56f)
            quadraticTo(w * 0.34f, h * 0.56f, w * 0.24f, h * 0.84f)
            close()
        }
        drawPath(arrow, GroovySage)
        drawPath(arrow, GroovyInk, style = outline)
    }
}

@Composable
internal fun GroovyRibbonBookmarkSticker(
    active: Boolean,
    modifier: Modifier = Modifier,
    size: Dp = 24.dp
) {
    Canvas(modifier = modifier.size(size)) {
        val w = this.size.width
        val h = this.size.height
        val outline = Stroke(width = 1.35.dp.toPx(), cap = StrokeCap.Round, join = StrokeJoin.Round)
        val ribbon = Path().apply {
            moveTo(w * 0.24f, h * 0.15f)
            lineTo(w * 0.76f, h * 0.15f)
            lineTo(w * 0.76f, h * 0.86f)
            lineTo(w * 0.50f, h * 0.67f)
            lineTo(w * 0.24f, h * 0.86f)
            close()
        }
        drawPath(ribbon, if (active) GroovyOrange else GroovyMarigold)
        drawPath(ribbon, GroovyInk, style = outline)
        drawCircle(GroovyButter, 2.dp.toPx(), Offset(w * 0.50f, h * 0.38f))
    }
}
