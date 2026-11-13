package com.example.animaunity_android_rust.core.designsystem.components

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.layout.size
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.StrokeJoin
import androidx.compose.ui.graphics.drawscope.DrawStyle
import androidx.compose.ui.graphics.drawscope.Fill
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp

enum class AnimaIcon { Home, Pets, Community, Profile, Medical, Calendar, Qr, IdCard, Chevron }

/** Icon outline 24x24 yang digambar di Canvas. [filled] = true untuk keadaan terpilih (outline menjadi solid). */
@Composable
fun AnimaIconGlyph(
    icon: AnimaIcon,
    tint: Color,
    modifier: Modifier = Modifier,
    filled: Boolean = false,
    iconSize: Dp = 24.dp
) {
    Canvas(modifier.size(iconSize)) {
        val u = size.width / 24f
        val line = Stroke(width = 1.9f * u, cap = StrokeCap.Round, join = StrokeJoin.Round)

        fun Path.m(x: Float, y: Float) = moveTo(x * u, y * u)
        fun Path.l(x: Float, y: Float) = lineTo(x * u, y * u)
        fun Path.c(x1: Float, y1: Float, x2: Float, y2: Float, x3: Float, y3: Float) =
            cubicTo(x1 * u, y1 * u, x2 * u, y2 * u, x3 * u, y3 * u)

        fun at(x: Float, y: Float) = Offset(x * u, y * u)

        fun drawShape(path: Path) {
            if (filled) drawPath(path, tint)
            drawPath(path, tint, style = line)
        }

        fun circle(cx: Float, cy: Float, r: Float) {
            if (filled) drawCircle(tint, r * u, at(cx, cy))
            drawCircle(tint, r * u, at(cx, cy), style = line)
        }

        fun segment(x1: Float, y1: Float, x2: Float, y2: Float) {
            drawLine(tint, at(x1, y1), at(x2, y2), strokeWidth = line.width, cap = StrokeCap.Round)
        }

        when (icon) {
            AnimaIcon.Home -> drawShape(Path().apply {
                m(12f, 3.5f); l(21f, 11f); l(19.5f, 11f); l(19.5f, 20f); l(14.5f, 20f); l(14.5f, 14.5f)
                l(9.5f, 14.5f); l(9.5f, 20f); l(4.5f, 20f); l(4.5f, 11f); l(3f, 11f); close()
            })

            AnimaIcon.Pets -> {
                val style: DrawStyle = if (filled) Fill else Stroke(width = 1.6f * u)
                drawOval(tint, topLeft = at(6.5f, 12.8f), size = Size(11f * u, 8f * u), style = style)
                drawCircle(tint, 2f * u, at(4.2f, 11.4f), style = style)
                drawCircle(tint, 2.1f * u, at(8.8f, 6.6f), style = style)
                drawCircle(tint, 2.1f * u, at(15.2f, 6.6f), style = style)
                drawCircle(tint, 2f * u, at(19.8f, 11.4f), style = style)
            }

            AnimaIcon.Community -> {
                circle(9f, 8.2f, 3.2f)
                drawShape(Path().apply {
                    m(2.8f, 20.2f); c(2.8f, 16f, 5.4f, 13.6f, 9f, 13.6f)
                    c(12.6f, 13.6f, 15.2f, 16f, 15.2f, 20.2f); close()
                })
                circle(17.4f, 8.6f, 2.4f)
                drawPath(
                    Path().apply { m(16.9f, 13.6f); c(19.7f, 13.6f, 21.4f, 15.4f, 21.4f, 18.6f) },
                    tint, style = line
                )
            }

            AnimaIcon.Profile -> {
                circle(12f, 8f, 4f)
                drawShape(Path().apply {
                    m(4.5f, 20.5f); c(4.5f, 16.3f, 7.6f, 13.8f, 12f, 13.8f)
                    c(16.4f, 13.8f, 19.5f, 16.3f, 19.5f, 20.5f); close()
                })
            }

            AnimaIcon.Medical -> drawShape(Path().apply {
                m(9.5f, 3.5f); l(14.5f, 3.5f); l(14.5f, 9.5f); l(20.5f, 9.5f); l(20.5f, 14.5f); l(14.5f, 14.5f)
                l(14.5f, 20.5f); l(9.5f, 20.5f); l(9.5f, 14.5f); l(3.5f, 14.5f); l(3.5f, 9.5f); l(9.5f, 9.5f); close()
            })

            AnimaIcon.Calendar -> {
                drawRoundRect(
                    tint, topLeft = at(3.5f, 5f), size = Size(17f * u, 15.5f * u),
                    cornerRadius = CornerRadius(3f * u), style = line
                )
                segment(3.5f, 10f, 20.5f, 10f)
                segment(8f, 3f, 8f, 6.5f)
                segment(16f, 3f, 16f, 6.5f)
            }

            AnimaIcon.Qr -> {
                listOf(3.5f to 3.5f, 13.5f to 3.5f, 3.5f to 13.5f).forEach { (x, y) ->
                    drawRoundRect(
                        tint, topLeft = at(x, y), size = Size(7f * u, 7f * u),
                        cornerRadius = CornerRadius(1.5f * u), style = line
                    )
                    drawRect(tint, at(x + 2.2f, y + 2.2f), Size(2.6f * u, 2.6f * u))
                }
                listOf(14f to 14f, 18.4f to 14f, 18.4f to 18.4f).forEach { (x, y) ->
                    drawRect(tint, at(x, y), Size(2.4f * u, 2.4f * u))
                }
            }

            AnimaIcon.IdCard -> {
                drawRoundRect(
                    tint, topLeft = at(2.5f, 5f), size = Size(19f * u, 14f * u),
                    cornerRadius = CornerRadius(3f * u), style = line
                )
                circle(8.5f, 11f, 2f)
                drawPath(
                    Path().apply {
                        m(5.3f, 16.4f); c(5.3f, 14.8f, 6.7f, 13.9f, 8.5f, 13.9f)
                        c(10.3f, 13.9f, 11.7f, 14.8f, 11.7f, 16.4f)
                    },
                    tint, style = line
                )
                segment(14.2f, 10f, 18.8f, 10f)
                segment(14.2f, 13.6f, 18.2f, 13.6f)
            }

            AnimaIcon.Chevron -> drawPath(
                Path().apply { m(9f, 5f); l(16f, 12f); l(9f, 19f) },
                tint, style = line
            )
        }
    }
}
