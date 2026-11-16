package com.example.animaunity_android_rust.feature.community.components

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
import androidx.compose.foundation.layout.offset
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
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.graphics.StrokeJoin
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.font.FontStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.animaunity_android_rust.core.designsystem.components.AnimaCard
import com.example.animaunity_android_rust.core.designsystem.components.MascotRemoteImage
import com.example.animaunity_android_rust.core.designsystem.components.InitialAvatar
import com.example.animaunity_android_rust.core.designsystem.components.UiSymbol
import com.example.animaunity_android_rust.core.designsystem.components.VectorSymbol
import com.example.animaunity_android_rust.core.designsystem.components.PetPortraitPlaceholder
import com.example.animaunity_android_rust.core.designsystem.illustrations.drawIntroHeart
import com.example.animaunity_android_rust.core.designsystem.illustrations.drawIntroPaw
import com.example.animaunity_android_rust.core.designsystem.theme.AccentLavender
import com.example.animaunity_android_rust.core.designsystem.theme.AccentPink
import com.example.animaunity_android_rust.core.designsystem.theme.AccentYellow
import com.example.animaunity_android_rust.core.designsystem.theme.ForestGreen
import com.example.animaunity_android_rust.core.designsystem.theme.InkGreen
import com.example.animaunity_android_rust.core.designsystem.theme.Mint
import com.example.animaunity_android_rust.core.designsystem.theme.SuccessGreen
import com.example.animaunity_android_rust.core.model.PostUi

private const val COMMUNITY_MASCOT_URL =
    "https://i.supaimg.com/bffacf42-0e07-4b00-af45-123648e402b8/0f1fe0d5-7178-485f-b249-9f875fb79ad8.png"

@Composable
internal fun CommunityHero(
    onWriteClick: () -> Unit,
    modifier: Modifier = Modifier
) {
    val heroShape = RoundedCornerShape(bottomStart = 28.dp, bottomEnd = 28.dp)

    Box(
        modifier = modifier
            .fillMaxWidth()
            .clip(heroShape)
            .background(
                Brush.horizontalGradient(
                    colors = listOf(
                        Color(0xFFFDEEF0),
                        Color(0xFFFAD7DE),
                        Color(0xFFF5BEC8)
                    )
                )
            )
    ) {
        Canvas(modifier = Modifier.matchParentSize()) {
            drawCircle(
                color = Color.White.copy(alpha = 0.28f),
                radius = size.height * 0.65f,
                center = Offset(size.width * 0.72f, size.height * 0.72f)
            )
            drawIntroHeart(
                cx = size.width * 0.56f,
                cy = size.height * 0.76f,
                s = 28.dp.toPx(),
                color = AccentPink.copy(alpha = 0.25f)
            )
            drawIntroHeart(
                cx = size.width * 0.90f,
                cy = size.height * 0.78f,
                s = 34.dp.toPx(),
                color = AccentPink.copy(alpha = 0.28f)
            )
        }

        Column(
            modifier = Modifier
                .fillMaxWidth()
                .statusBarsPadding()
                .padding(start = 20.dp, end = 16.dp, top = 12.dp)
        ) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    Text(
                        text = "Komunitas",
                        fontSize = 26.sp,
                        lineHeight = 30.sp,
                        fontWeight = FontWeight.ExtraBold,
                        fontStyle = FontStyle.Italic,
                        letterSpacing = (-0.4).sp,
                        color = InkGreen
                    )
                    Canvas(modifier = Modifier.size(20.dp)) {
                        drawIntroHeart(
                            cx = size.width / 2f,
                            cy = size.height / 2f,
                            s = size.minDimension,
                            color = AccentPink
                        )
                    }
                }

                Row(
                    modifier = Modifier
                        .height(38.dp)
                        .clip(CircleShape)
                        .background(InkGreen)
                        .clickable(role = Role.Button, onClick = onWriteClick)
                        .padding(horizontal = 16.dp),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(6.dp)
                ) {
                    WriteSquareGlyph(tint = Color.White, size = 14.dp)
                    Text(
                        text = "Tulis",
                        fontSize = 12.5.sp,
                        fontWeight = FontWeight.SemiBold,
                        color = Color.White
                    )
                }
            }

            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .height(104.dp)
            ) {
                Text(
                    text = "Berbagi, belajar, dan saling bantu\nuntuk kesejahteraan hewan.",
                    fontSize = 11.5.sp,
                    lineHeight = 16.sp,
                    fontWeight = FontWeight.Medium,
                    color = InkGreen.copy(alpha = 0.85f),
                    modifier = Modifier
                        .align(Alignment.TopStart)
                        .padding(top = 8.dp, end = 136.dp)
                )

                MascotRemoteImage(
                    url = COMMUNITY_MASCOT_URL,
                    contentDescription = "Maskot komunitas AnimaUnity",
                    alignment = Alignment.BottomEnd,
                    contentScale = ContentScale.Fit,
                    modifier = Modifier
                        .align(Alignment.BottomEnd)
                        .padding(end = 10.dp)
                        .size(width = 134.dp, height = 104.dp)
                ) {
                    PeekingCommunityCatMascot(modifier = Modifier.fillMaxSize())
                }
            }
        }
    }
}

@Composable
internal fun CommunityFilterRow(
    filters: List<String>,
    selectedFilter: String,
    onSelectFilter: (String) -> Unit,
    modifier: Modifier = Modifier
) {
    val scheme = MaterialTheme.colorScheme

    Row(
        modifier = modifier
            .fillMaxWidth()
            .horizontalScroll(rememberScrollState())
            .padding(horizontal = 16.dp),
        horizontalArrangement = Arrangement.spacedBy(8.dp)
    ) {
        filters.forEach { label ->
            val selected = selectedFilter == label
            val bg = if (selected) InkGreen else scheme.surface
            val fg = if (selected) Color.White else InkGreen
            val border = if (selected) InkGreen else scheme.outline.copy(alpha = 0.65f)

            Surface(
                onClick = { onSelectFilter(label) },
                shape = CircleShape,
                color = bg,
                border = BorderStroke(1.dp, border),
                shadowElevation = if (selected) 2.dp else 0.dp
            ) {
                Row(
                    modifier = Modifier.padding(horizontal = 13.dp, vertical = 8.dp),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(6.dp)
                ) {
                    FilterCategoryGlyph(category = label, tint = fg, size = 14.dp)
                    Text(
                        text = label,
                        fontSize = 11.5.sp,
                        fontWeight = FontWeight.SemiBold,
                        color = fg
                    )
                }
            }
        }
    }
}

@Composable
internal fun CommunityPostCard(
    post: PostUi,
    onUpvote: () -> Unit,
    onOpenReplies: () -> Unit,
    modifier: Modifier = Modifier
) {
    val scheme = MaterialTheme.colorScheme
    val isAdoptionPost = post.tag.equals("Adopsi", ignoreCase = true)

    AnimaCard(modifier = modifier.fillMaxWidth()) {
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .padding(14.dp),
            verticalArrangement = Arrangement.spacedBy(10.dp)
        ) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(10.dp)
            ) {
                Box(modifier = Modifier.size(44.dp)) {
                    InitialAvatar(name = post.author, diameter = 44.dp)
                    Box(
                        modifier = Modifier
                            .align(Alignment.BottomEnd)
                            .offset(x = 2.dp, y = 2.dp)
                            .size(16.dp)
                            .clip(CircleShape)
                            .background(ForestGreen)
                            .border(1.5.dp, scheme.surface, CircleShape),
                        contentAlignment = Alignment.Center
                    ) {
                        VectorSymbol(
                            symbol = UiSymbol.Check,
                            tint = Color.White,
                            size = 9.dp
                        )
                    }
                }

                Column(
                    modifier = Modifier.weight(1f),
                    verticalArrangement = Arrangement.spacedBy(3.dp)
                ) {
                    Text(
                        text = post.author,
                        fontSize = 14.sp,
                        fontWeight = FontWeight.Bold,
                        color = InkGreen,
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis
                    )

                    Row(
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.spacedBy(6.dp)
                    ) {
                        Text(
                            text = "${post.time} •",
                            fontSize = 10.5.sp,
                            color = scheme.onSurfaceVariant
                        )

                        Row(
                            modifier = Modifier
                                .clip(CircleShape)
                                .background(Mint)
                                .padding(horizontal = 8.dp, vertical = 2.dp),
                            verticalAlignment = Alignment.CenterVertically,
                            horizontalArrangement = Arrangement.spacedBy(4.dp)
                        ) {
                            Box(
                                modifier = Modifier
                                    .size(5.dp)
                                    .clip(CircleShape)
                                    .background(SuccessGreen)
                            )
                            Text(
                                text = post.tag,
                                fontSize = 10.sp,
                                fontWeight = FontWeight.SemiBold,
                                color = ForestGreen
                            )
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
                        text = "•••",
                        fontSize = 10.sp,
                        fontWeight = FontWeight.Bold,
                        color = InkGreen.copy(alpha = 0.75f)
                    )
                }
            }

            if (isAdoptionPost) {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.spacedBy(10.dp),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Text(
                        text = post.body,
                        fontSize = 12.sp,
                        lineHeight = 17.sp,
                        color = scheme.onSurface,
                        modifier = Modifier.weight(1f)
                    )

                    Box(
                        modifier = Modifier
                            .size(width = 88.dp, height = 66.dp)
                            .clip(RoundedCornerShape(12.dp))
                            .border(1.dp, scheme.outline.copy(alpha = 0.45f), RoundedCornerShape(12.dp))
                    ) {
                        PetPortraitPlaceholder(
                            kind = "Kucing",
                            accent = AccentLavender,
                            modifier = Modifier.fillMaxSize()
                        )
                    }
                }
            } else {
                Text(
                    text = post.body,
                    fontSize = 12.sp,
                    lineHeight = 17.5.sp,
                    color = scheme.onSurface
                )
            }

            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(14.dp)
                ) {
                    Row(
                        modifier = Modifier
                            .clip(CircleShape)
                            .clickable(role = Role.Button, onClick = onUpvote)
                            .padding(vertical = 4.dp),
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.spacedBy(5.dp)
                    ) {
                        Canvas(Modifier.size(16.dp)) {
                            drawIntroHeart(
                                cx = size.width / 2f,
                                cy = size.height / 2f,
                                s = size.minDimension,
                                color = AccentPink
                            )
                        }
                        Text(
                            text = post.likes.toString(),
                            fontSize = 11.5.sp,
                            fontWeight = FontWeight.SemiBold,
                            color = scheme.onSurface
                        )
                    }

                    Row(
                        modifier = Modifier
                            .clip(CircleShape)
                            .clickable(role = Role.Button, onClick = onOpenReplies)
                            .padding(vertical = 4.dp),
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.spacedBy(5.dp)
                    ) {
                        VectorSymbol(
                            symbol = UiSymbol.Comment,
                            tint = InkGreen,
                            size = 15.dp
                        )
                        Text(
                            text = "${post.comments} komentar",
                            fontSize = 11.5.sp,
                            fontWeight = FontWeight.Medium,
                            color = scheme.onSurfaceVariant
                        )
                    }
                }

                Row(
                    modifier = Modifier
                        .clip(CircleShape)
                        .background(Mint)
                        .clickable(role = Role.Button, onClick = onOpenReplies)
                        .padding(horizontal = 12.dp, vertical = 6.dp),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(5.dp)
                ) {
                    ReplyArrowGlyph(tint = InkGreen, size = 13.dp)
                    Text(
                        text = "Balas",
                        fontSize = 11.sp,
                        fontWeight = FontWeight.SemiBold,
                        color = InkGreen
                    )
                }
            }
        }
    }
}

@Composable
private fun PeekingCommunityCatMascot(modifier: Modifier = Modifier) {
    Canvas(modifier = modifier) {
        val w = size.width
        val h = size.height
        val furSlate = Color(0xFF3E5A54)
        val earInner = Color(0xFFF49CA8)
        val stroke = Stroke(width = 1.8.dp.toPx(), cap = StrokeCap.Round, join = StrokeJoin.Round)

        // Percikan kuning di kiri atas telinga
        drawLine(AccentYellow, Offset(w * 0.14f, h * 0.22f), Offset(w * 0.04f, h * 0.16f), 2.5.dp.toPx(), StrokeCap.Round)
        drawLine(AccentYellow, Offset(w * 0.20f, h * 0.15f), Offset(w * 0.14f, h * 0.05f), 2.5.dp.toPx(), StrokeCap.Round)

        val cx = w * 0.56f
        val cy = h * 0.58f
        val rx = w * 0.30f
        val ry = h * 0.30f

        val leftEar = Path().apply {
            moveTo(cx - rx * 0.84f, cy - ry * 0.32f)
            lineTo(cx - rx * 0.72f, cy - ry * 1.44f)
            lineTo(cx - rx * 0.14f, cy - ry * 0.84f)
            close()
        }
        val rightEar = Path().apply {
            moveTo(cx + rx * 0.84f, cy - ry * 0.32f)
            lineTo(cx + rx * 0.72f, cy - ry * 1.44f)
            lineTo(cx + rx * 0.14f, cy - ry * 0.84f)
            close()
        }
        drawPath(leftEar, furSlate)
        drawPath(rightEar, furSlate)
        drawPath(leftEar, InkGreen, style = stroke)
        drawPath(rightEar, InkGreen, style = stroke)

        val leftEarInner = Path().apply {
            moveTo(cx - rx * 0.70f, cy - ry * 0.48f)
            lineTo(cx - rx * 0.62f, cy - ry * 1.18f)
            lineTo(cx - rx * 0.28f, cy - ry * 0.82f)
            close()
        }
        val rightEarInner = Path().apply {
            moveTo(cx + rx * 0.70f, cy - ry * 0.48f)
            lineTo(cx + rx * 0.62f, cy - ry * 1.18f)
            lineTo(cx + rx * 0.28f, cy - ry * 0.82f)
            close()
        }
        drawPath(leftEarInner, earInner)
        drawPath(rightEarInner, earInner)

        drawOval(Color.White, Offset(cx - rx, cy - ry), Size(rx * 2f, ry * 2f))
        drawArc(
            color = furSlate,
            startAngle = 185f,
            sweepAngle = 170f,
            useCenter = true,
            topLeft = Offset(cx - rx * 0.98f, cy - ry * 0.98f),
            size = Size(rx * 1.96f, ry * 1.32f)
        )
        val blaze = Path().apply {
            moveTo(cx, cy - ry * 0.14f)
            lineTo(cx - rx * 0.24f, cy + ry * 0.22f)
            lineTo(cx + rx * 0.24f, cy + ry * 0.22f)
            close()
        }
        drawPath(blaze, Color.White)
        drawOval(InkGreen, Offset(cx - rx, cy - ry), Size(rx * 2f, ry * 2f), style = stroke)

        val leftEye = Path().apply {
            moveTo(cx - rx * 0.52f, cy + ry * 0.04f)
            quadraticTo(cx - rx * 0.36f, cy - ry * 0.18f, cx - rx * 0.20f, cy + ry * 0.04f)
        }
        val rightEye = Path().apply {
            moveTo(cx + rx * 0.20f, cy + ry * 0.04f)
            quadraticTo(cx + rx * 0.36f, cy - ry * 0.18f, cx + rx * 0.52f, cy + ry * 0.04f)
        }
        drawPath(leftEye, InkGreen, style = stroke)
        drawPath(rightEye, InkGreen, style = stroke)

        drawCircle(InkGreen, 2.2.dp.toPx(), Offset(cx, cy + ry * 0.18f))
        val mouth = Path().apply {
            moveTo(cx - rx * 0.18f, cy + ry * 0.32f)
            quadraticTo(cx, cy + ry * 0.46f, cx, cy + ry * 0.26f)
            quadraticTo(cx, cy + ry * 0.46f, cx + rx * 0.18f, cy + ry * 0.32f)
        }
        drawPath(mouth, InkGreen, style = stroke)

        // Kaki depan menumpu di tepi bawah banner
        listOf(cx - rx * 0.62f, cx + rx * 0.28f).forEach { pawX ->
            drawRoundRect(
                color = Color.White,
                topLeft = Offset(pawX, h * 0.84f),
                size = Size(20.dp.toPx(), 14.dp.toPx()),
                cornerRadius = CornerRadius(7.dp.toPx())
            )
            drawRoundRect(
                color = InkGreen,
                topLeft = Offset(pawX, h * 0.84f),
                size = Size(20.dp.toPx(), 14.dp.toPx()),
                cornerRadius = CornerRadius(7.dp.toPx()),
                style = stroke
            )
        }
    }
}

@Composable
private fun FilterCategoryGlyph(category: String, tint: Color, size: Dp) {
    when (category) {
        "Semua" -> VectorSymbol(symbol = UiSymbol.Comment, tint = tint, size = size)
        "Kesehatan" -> Canvas(modifier = Modifier.size(size)) {
            drawIntroPaw(this.size.width / 2f, this.size.height / 2f, this.size.minDimension, tint)
        }
        "Tips" -> Canvas(modifier = Modifier.size(size)) {
            val u = this.size.width / 24f
            val stroke = Stroke(width = 2.0f * u, cap = StrokeCap.Round)
            drawCircle(tint, 5.5f * u, Offset(12f * u, 9.5f * u), style = stroke)
            drawLine(tint, Offset(9.5f * u, 16.5f * u), Offset(14.5f * u, 16.5f * u), stroke.width, StrokeCap.Round)
            drawLine(tint, Offset(10.5f * u, 19.5f * u), Offset(13.5f * u, 19.5f * u), stroke.width, StrokeCap.Round)
        }
        else -> Canvas(modifier = Modifier.size(size)) {
            val u = this.size.width / 24f
            val path = Path().apply {
                moveTo(6f * u, 4f * u)
                lineTo(18f * u, 4f * u)
                lineTo(18f * u, 20f * u)
                lineTo(12f * u, 15.5f * u)
                lineTo(6f * u, 20f * u)
                close()
            }
            drawPath(path, tint)
        }
    }
}

@Composable
private fun WriteSquareGlyph(tint: Color, size: Dp) {
    Canvas(modifier = Modifier.size(size)) {
        val u = this.size.width / 24f
        val stroke = Stroke(width = 2.0f * u, cap = StrokeCap.Round, join = StrokeJoin.Round)
        val box = Path().apply {
            moveTo(13f * u, 5f * u)
            lineTo(6f * u, 5f * u)
            quadraticTo(4f * u, 5f * u, 4f * u, 7f * u)
            lineTo(4f * u, 18f * u)
            quadraticTo(4f * u, 20f * u, 6f * u, 20f * u)
            lineTo(17f * u, 20f * u)
            quadraticTo(19f * u, 20f * u, 19f * u, 18f * u)
            lineTo(19f * u, 11f * u)
        }
        drawPath(box, tint, style = stroke)
        drawLine(tint, Offset(11f * u, 13f * u), Offset(20f * u, 4f * u), stroke.width, StrokeCap.Round)
    }
}

@Composable
private fun ReplyArrowGlyph(tint: Color, size: Dp) {
    Canvas(modifier = Modifier.size(size)) {
        val u = this.size.width / 24f
        val stroke = Stroke(width = 2.1f * u, cap = StrokeCap.Round, join = StrokeJoin.Round)
        val path = Path().apply {
            moveTo(14f * u, 6f * u)
            lineTo(20f * u, 11f * u)
            lineTo(14f * u, 16f * u)
            moveTo(20f * u, 11f * u)
            lineTo(10f * u, 11f * u)
            quadraticTo(5f * u, 11f * u, 5f * u, 18f * u)
        }
        drawPath(path, tint, style = stroke)
    }
}
