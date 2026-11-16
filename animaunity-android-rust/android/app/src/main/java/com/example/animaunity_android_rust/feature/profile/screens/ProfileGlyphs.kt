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
import androidx.compose.ui.unit.dp
import com.example.animaunity_android_rust.core.designsystem.illustrations.drawIntroHeart
import com.example.animaunity_android_rust.core.designsystem.illustrations.drawIntroPaw
import com.example.animaunity_android_rust.core.designsystem.theme.AccentPink
import com.example.animaunity_android_rust.core.designsystem.theme.AccentYellow
import com.example.animaunity_android_rust.core.designsystem.theme.AnimaSize
import com.example.animaunity_android_rust.core.designsystem.theme.BrandGreen
import com.example.animaunity_android_rust.core.designsystem.theme.ForestGreen
import com.example.animaunity_android_rust.core.designsystem.theme.InkGreen
import kotlin.math.PI
import kotlin.math.cos
import kotlin.math.sin

internal enum class ProfileGlyph {
    Shield, Bell, Wallet, Donation, Trophy, Headset, Gear, Camera, Star, Crown, Moon, Code
}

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

/** Ilustrasi maskot kucing berkalung QR tag untuk hero Profile. */
@Composable
internal fun ProfileHeroCatMascot(modifier: Modifier = Modifier) {
    Canvas(modifier = modifier) {
        val w = size.width
        val h = size.height
        val furSlate = Color(0xFF3E5A54)
        val earInner = Color(0xFFF49CA8)
        val stroke = Stroke(width = 1.8.dp.toPx(), cap = StrokeCap.Round, join = StrokeJoin.Round)

        // Percikan kuning di atas telinga
        drawLine(AccentYellow, Offset(w * 0.56f, h * 0.13f), Offset(w * 0.53f, h * 0.03f), 2.5.dp.toPx(), StrokeCap.Round)
        drawLine(AccentYellow, Offset(w * 0.64f, h * 0.15f), Offset(w * 0.70f, h * 0.06f), 2.5.dp.toPx(), StrokeCap.Round)

        // Ekor melengkung di kanan
        val tail = Path().apply {
            moveTo(w * 0.76f, h * 0.76f)
            quadraticTo(w * 0.98f, h * 0.68f, w * 0.94f, h * 0.50f)
            quadraticTo(w * 0.90f, h * 0.42f, w * 0.84f, h * 0.52f)
            quadraticTo(w * 0.84f, h * 0.66f, w * 0.72f, h * 0.72f)
            close()
        }
        drawPath(tail, furSlate)
        drawPath(tail, InkGreen, style = stroke)

        // Badan duduk
        drawOval(
            color = Color.White,
            topLeft = Offset(w * 0.28f, h * 0.54f),
            size = Size(w * 0.50f, h * 0.36f)
        )
        drawArc(
            color = furSlate,
            startAngle = 290f,
            sweepAngle = 130f,
            useCenter = true,
            topLeft = Offset(w * 0.28f, h * 0.54f),
            size = Size(w * 0.50f, h * 0.36f)
        )
        drawOval(
            color = InkGreen,
            topLeft = Offset(w * 0.28f, h * 0.54f),
            size = Size(w * 0.50f, h * 0.36f),
            style = stroke
        )

        // Kalung hijau + medali bulat berikon QR
        drawRoundRect(
            color = ForestGreen,
            topLeft = Offset(w * 0.33f, h * 0.57f),
            size = Size(w * 0.40f, 7.dp.toPx()),
            cornerRadius = CornerRadius(4.dp.toPx())
        )
        val tagCx = w * 0.52f
        val tagCy = h * 0.69f
        val tagR = 11.dp.toPx()
        drawCircle(BrandGreen, tagR, Offset(tagCx, tagCy))
        drawCircle(Color.White, tagR, Offset(tagCx, tagCy), style = Stroke(1.4.dp.toPx()))
        // Kotak QR mini di dalam medali
        val q = tagR * 0.38f
        drawRect(Color.White, Offset(tagCx - q * 1.1f, tagCy - q * 1.1f), Size(q * 0.85f, q * 0.85f))
        drawRect(Color.White, Offset(tagCx + q * 0.25f, tagCy - q * 1.1f), Size(q * 0.85f, q * 0.85f))
        drawRect(Color.White, Offset(tagCx - q * 1.1f, tagCy + q * 0.25f), Size(q * 0.85f, q * 0.85f))
        drawRect(Color.White, Offset(tagCx + q * 0.30f, tagCy + q * 0.30f), Size(q * 0.70f, q * 0.70f))

        // Kepala kucing
        val cx = w * 0.54f
        val cy = h * 0.39f
        val rx = w * 0.29f
        val ry = h * 0.22f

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

        // Kaki depan menumpu di bawah
        listOf(w * 0.24f, w * 0.40f, w * 0.64f).forEach { px ->
            drawRoundRect(
                color = Color.White,
                topLeft = Offset(px, h * 0.82f),
                size = Size(18.dp.toPx(), 13.dp.toPx()),
                cornerRadius = CornerRadius(7.dp.toPx())
            )
            drawRoundRect(
                color = InkGreen,
                topLeft = Offset(px, h * 0.82f),
                size = Size(18.dp.toPx(), 13.dp.toPx()),
                cornerRadius = CornerRadius(7.dp.toPx()),
                style = stroke
            )
        }
    }
}

/** Ilustrasi kotak kado hijau berpita kuning untuk banner ajakan teman. */
@Composable
internal fun GiftIllustration(modifier: Modifier = Modifier) {
    Canvas(modifier.size(width = 96.dp, height = 84.dp)) {
        val w = size.width
        val h = size.height
        val stroke = Stroke(width = 1.4.dp.toPx(), cap = StrokeCap.Round, join = StrokeJoin.Round)

        // Hati kecil melayang di sekitar kado
        drawIntroHeart(w * 0.18f, h * 0.24f, 11.dp.toPx(), BrandGreen)
        drawIntroHeart(w * 0.86f, h * 0.20f, 12.dp.toPx(), BrandGreen)

        // Pita melengkung di atas tutup kado
        val leftBow = Path().apply {
            moveTo(w * 0.50f, h * 0.34f)
            cubicTo(w * 0.24f, h * 0.10f, w * 0.22f, h * 0.36f, w * 0.48f, h * 0.36f)
        }
        val rightBow = Path().apply {
            moveTo(w * 0.50f, h * 0.34f)
            cubicTo(w * 0.76f, h * 0.10f, w * 0.78f, h * 0.36f, w * 0.52f, h * 0.36f)
        }
        drawPath(leftBow, AccentYellow)
        drawPath(rightBow, AccentYellow)
        drawPath(leftBow, InkGreen.copy(alpha = 0.45f), style = stroke)
        drawPath(rightBow, InkGreen.copy(alpha = 0.45f), style = stroke)

        // Badan kotak kado
        drawRoundRect(
            color = BrandGreen,
            topLeft = Offset(w * 0.20f, h * 0.46f),
            size = Size(w * 0.60f, h * 0.44f),
            cornerRadius = CornerRadius(6.dp.toPx())
        )
        // Tutup kotak kado
        drawRoundRect(
            color = ForestGreen,
            topLeft = Offset(w * 0.15f, h * 0.34f),
            size = Size(w * 0.70f, h * 0.14f),
            cornerRadius = CornerRadius(5.dp.toPx())
        )
        // Pita vertikal kuning
        drawRect(
            color = AccentYellow,
            topLeft = Offset(w * 0.44f, h * 0.34f),
            size = Size(w * 0.12f, h * 0.56f)
        )
        // Medali paw putih di sudut kanan bawah kado
        val badgeCenter = Offset(w * 0.68f, h * 0.72f)
        drawCircle(Color.White.copy(alpha = 0.92f), 9.dp.toPx(), badgeCenter)
        drawIntroPaw(badgeCenter.x, badgeCenter.y, 11.dp.toPx(), ForestGreen)
    }
}
