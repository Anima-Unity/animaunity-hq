package com.example.animaunity_android_rust.feature.profile.screens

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
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.unit.Dp
import com.example.animaunity_android_rust.core.designsystem.theme.AccentYellow
import com.example.animaunity_android_rust.core.designsystem.theme.AnimaSize
import com.example.animaunity_android_rust.core.designsystem.theme.BrandGreen
import com.example.animaunity_android_rust.core.designsystem.theme.InkGreen
import kotlin.math.PI
import kotlin.math.cos
import kotlin.math.sin

internal enum class ProfileGlyph {
    Shield, Bell, Wallet, Donation, Trophy, Headset, Gear, Camera, Star, Crown, Moon, Code
}

/** Ikon outline 24x24 khusus layar profil. */
@Composable
internal fun ProfileGlyphIcon(
    glyph: ProfileGlyph,
    tint: Color,
    modifier: Modifier = Modifier,
    iconSize: Dp = AnimaSize.iconMd
) {
    Canvas(modifier.size(iconSize)) {
        val u = size.width / 24f
        val line = Stroke(width = 1.9f * u, cap = StrokeCap.Round, join = StrokeJoin.Round)

        fun Path.m(x: Float, y: Float) = moveTo(x * u, y * u)
        fun Path.l(x: Float, y: Float) = lineTo(x * u, y * u)
        fun Path.c(x1: Float, y1: Float, x2: Float, y2: Float, x3: Float, y3: Float) =
            cubicTo(x1 * u, y1 * u, x2 * u, y2 * u, x3 * u, y3 * u)

        fun at(x: Float, y: Float) = Offset(x * u, y * u)
        fun outline(p: Path) = drawPath(p, tint, style = line)
        fun seg(x1: Float, y1: Float, x2: Float, y2: Float) =
            drawLine(tint, at(x1, y1), at(x2, y2), strokeWidth = line.width, cap = StrokeCap.Round)

        when (glyph) {
            ProfileGlyph.Shield -> {
                outline(Path().apply {
                    m(12f, 3f); l(19.5f, 6f); l(19.5f, 11.5f)
                    c(19.5f, 16f, 16.5f, 19.5f, 12f, 21f)
                    c(7.5f, 19.5f, 4.5f, 16f, 4.5f, 11.5f)
                    l(4.5f, 6f); close()
                })
                outline(Path().apply { m(8.8f, 12f); l(11f, 14.2f); l(15.4f, 9.6f) })
            }

            ProfileGlyph.Bell -> {
                outline(Path().apply {
                    m(5f, 17f); l(19f, 17f)
                    c(17.5f, 15.5f, 17f, 14f, 17f, 11f)
                    c(17f, 7.5f, 14.8f, 5.5f, 12f, 5.5f)
                    c(9.2f, 5.5f, 7f, 7.5f, 7f, 11f)
                    c(7f, 14f, 6.5f, 15.5f, 5f, 17f); close()
                })
                outline(Path().apply { m(10f, 19.5f); c(10.5f, 21f, 13.5f, 21f, 14f, 19.5f) })
            }

            ProfileGlyph.Wallet -> {
                drawRoundRect(
                    tint, topLeft = at(3f, 6f), size = Size(18f * u, 13.5f * u),
                    cornerRadius = CornerRadius(3f * u), style = line
                )
                seg(3f, 10f, 21f, 10f)
                drawCircle(tint, 1.3f * u, at(16.5f, 14.8f))
            }

            ProfileGlyph.Donation -> {
                outline(Path().apply {
                    m(12f, 12f)
                    c(6f, 8.2f, 7f, 3.4f, 10.6f, 4.4f)
                    c(11.4f, 4.6f, 12f, 5.3f, 12f, 6f)
                    c(12f, 5.3f, 12.6f, 4.6f, 13.4f, 4.4f)
                    c(17f, 3.4f, 18f, 8.2f, 12f, 12f); close()
                })
                outline(Path().apply {
                    m(3f, 15.5f); l(6.5f, 15.5f); l(6.5f, 20.5f); l(3f, 20.5f); close()
                })
                outline(Path().apply {
                    m(6.5f, 16.5f)
                    c(9f, 15.5f, 11.5f, 15.8f, 14f, 16.6f)
                    c(15.8f, 17.2f, 15.4f, 19f, 13.6f, 19f)
                    l(10.5f, 19f)
                })
                outline(Path().apply {
                    m(6.5f, 19.2f)
                    c(10f, 21.2f, 14f, 21f, 18.5f, 18.2f)
                    l(21f, 15.6f)
                })
            }

            ProfileGlyph.Trophy -> {
                outline(Path().apply {
                    m(7f, 4f); l(17f, 4f); l(17f, 10f)
                    c(17f, 13f, 14.8f, 15f, 12f, 15f)
                    c(9.2f, 15f, 7f, 13f, 7f, 10f); close()
                })
                outline(Path().apply {
                    m(7f, 6f); l(4f, 6f); c(4f, 9f, 5.5f, 10.5f, 7.5f, 11f)
                })
                outline(Path().apply {
                    m(17f, 6f); l(20f, 6f); c(20f, 9f, 18.5f, 10.5f, 16.5f, 11f)
                })
                seg(12f, 15f, 12f, 18.5f)
                seg(8.5f, 20.5f, 15.5f, 20.5f)
            }

            ProfileGlyph.Headset -> {
                outline(Path().apply {
                    m(4.5f, 14f); l(4.5f, 12f)
                    c(4.5f, 7.6f, 7.8f, 4f, 12f, 4f)
                    c(16.2f, 4f, 19.5f, 7.6f, 19.5f, 12f)
                    l(19.5f, 14f)
                })
                drawRoundRect(
                    tint, topLeft = at(3.2f, 13f), size = Size(3.6f * u, 6f * u),
                    cornerRadius = CornerRadius(1.6f * u), style = line
                )
                drawRoundRect(
                    tint, topLeft = at(17.2f, 13f), size = Size(3.6f * u, 6f * u),
                    cornerRadius = CornerRadius(1.6f * u), style = line
                )
                outline(Path().apply { m(19f, 19f); c(19f, 20.8f, 16.8f, 21f, 14f, 21f) })
            }

            ProfileGlyph.Gear -> {
                drawCircle(tint, 6f * u, at(12f, 12f), style = line)
                drawCircle(tint, 2.4f * u, at(12f, 12f), style = line)
                for (i in 0 until 8) {
                    val a = (PI.toFloat() / 4f) * i
                    seg(
                        12f + 6.6f * cos(a), 12f + 6.6f * sin(a),
                        12f + 9.4f * cos(a), 12f + 9.4f * sin(a)
                    )
                }
            }

            ProfileGlyph.Camera -> {
                drawRoundRect(
                    tint, topLeft = at(3f, 7f), size = Size(18f * u, 13f * u),
                    cornerRadius = CornerRadius(3f * u), style = line
                )
                outline(Path().apply {
                    m(8.5f, 7f); l(9.7f, 4.8f); l(14.3f, 4.8f); l(15.5f, 7f)
                })
                drawCircle(tint, 3.4f * u, at(12f, 13.5f), style = line)
            }

            ProfileGlyph.Star -> {
                val star = Path().apply {
                    for (i in 0 until 10) {
                        val r = if (i % 2 == 0) 9.5f else 4.3f
                        val a = -PI.toFloat() / 2f + i * (PI.toFloat() / 5f)
                        val x = 12f + r * cos(a)
                        val y = 12.5f + r * sin(a)
                        if (i == 0) m(x, y) else l(x, y)
                    }
                    close()
                }
                drawPath(star, tint)
                drawPath(star, tint, style = line)
            }

            ProfileGlyph.Crown -> {
                val crown = Path().apply {
                    m(3.5f, 8f); l(7.5f, 12f); l(12f, 6f); l(16.5f, 12f); l(20.5f, 8f)
                    l(19f, 18f); l(5f, 18f); close()
                }
                drawPath(crown, tint)
                drawPath(crown, tint, style = line)
                seg(5f, 20.5f, 19f, 20.5f)
            }

            ProfileGlyph.Moon -> outline(Path().apply {
                m(20f, 13.5f)
                c(19f, 18f, 14f, 20.5f, 9.5f, 18.5f)
                c(5f, 16.5f, 3.5f, 10.5f, 6.8f, 6.8f)
                c(7.5f, 6f, 8.3f, 5.4f, 9.2f, 5f)
                c(8.3f, 9.5f, 11f, 13.5f, 15.5f, 14.2f)
                c(17.2f, 14.5f, 18.8f, 14.2f, 20f, 13.5f); close()
            })

            ProfileGlyph.Code -> {
                outline(Path().apply { m(8.5f, 7f); l(3.5f, 12f); l(8.5f, 17f) })
                outline(Path().apply { m(15.5f, 7f); l(20.5f, 12f); l(15.5f, 17f) })
                seg(13.5f, 5.5f, 10.5f, 18.5f)
            }
        }
    }
}

/** Ilustrasi kado untuk banner ajakan teman. */
@Composable
internal fun GiftIllustration(modifier: Modifier = Modifier) {
    Canvas(modifier.size(AnimaSize.giftArt)) {
        val w = size.width
        val h = size.height
        drawRoundRect(
            BrandGreen, Offset(w * 0.12f, h * 0.42f), Size(w * 0.76f, h * 0.50f),
            CornerRadius(w * 0.08f)
        )
        drawRoundRect(
            InkGreen, Offset(w * 0.06f, h * 0.30f), Size(w * 0.88f, h * 0.18f),
            CornerRadius(w * 0.06f)
        )
        drawRect(AccentYellow, Offset(w * 0.43f, h * 0.30f), Size(w * 0.14f, h * 0.62f))
        drawCircle(AccentYellow, w * 0.11f, Offset(w * 0.38f, h * 0.22f))
        drawCircle(AccentYellow, w * 0.11f, Offset(w * 0.62f, h * 0.22f))
    }
}
