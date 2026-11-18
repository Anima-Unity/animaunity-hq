package com.example.animaunity_android_rust.app.debug

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.layout.size
import androidx.compose.material3.MaterialTheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Rect
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.PathOperation
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.StrokeJoin
import androidx.compose.ui.graphics.drawscope.DrawScope
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.drawscope.rotate
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import com.example.animaunity_android_rust.core.designsystem.theme.ErrorRed
import com.example.animaunity_android_rust.core.designsystem.theme.InfoBlue
import com.example.animaunity_android_rust.core.designsystem.theme.RetroLavender
import com.example.animaunity_android_rust.core.designsystem.theme.RetroMint
import com.example.animaunity_android_rust.core.designsystem.theme.RetroOrange
import com.example.animaunity_android_rust.core.designsystem.theme.RetroYellow
import com.example.animaunity_android_rust.core.designsystem.theme.SuccessGreen
import com.example.animaunity_android_rust.core.designsystem.theme.inkStrong
import kotlin.math.PI
import kotlin.math.cos
import kotlin.math.sin

/**
 * Glyph set "retro icon style" dari board design system.
 *
 * - `tint == null`  → mode sticker: isi berwarna + outline ink.
 * - `tint != null`  → mode line: hanya outline satu warna (untuk navigasi, input, dsb).
 */
internal enum class RetroGlyph {
    Paw, Home, Heart, Cross, Bone, Gift, Bell, Leaf,
    Fish, Bowl, Stethoscope, Camera, Star, Bolt, Globe,
    Flower, Rainbow, Rocket, Planet, Cassette, Crown,
    Chat, Person, Bookmark, Search, Eye, EyeOff, Sparkle
}

@Composable
internal fun RetroIcon(
    glyph: RetroGlyph,
    modifier: Modifier = Modifier,
    size: Dp = 32.dp,
    tint: Color? = null,
    description: String? = null
) {
    val ink = MaterialTheme.colorScheme.inkStrong
    val cream = MaterialTheme.colorScheme.surface
    val semanticsModifier = if (description != null) {
        Modifier.semantics { contentDescription = description }
    } else {
        Modifier
    }
    Canvas(modifier = modifier.size(size).then(semanticsModifier)) {
        drawGlyph(glyph, ink, cream, tint)
    }
}

private fun DrawScope.drawGlyph(glyph: RetroGlyph, ink: Color, cream: Color, tint: Color?) {
    val s = size.minDimension
    val mono = tint != null
    val line = tint ?: ink
    val stroke = Stroke(width = s * 0.07f, cap = StrokeCap.Round, join = StrokeJoin.Round)

    // Koordinat path memakai skala 0..1 agar glyph mudah disetel.
    fun Path.mv(x: Float, y: Float) = moveTo(x * s, y * s)
    fun Path.ln(x: Float, y: Float) = lineTo(x * s, y * s)
    fun Path.cb(a: Float, b: Float, c: Float, d: Float, e: Float, f: Float) =
        cubicTo(a * s, b * s, c * s, d * s, e * s, f * s)

    fun shape(path: Path, fill: Color) {
        if (!mono) drawPath(path, fill)
        drawPath(path, line, style = stroke)
    }

    fun poly(fill: Color, vararg p: Float) {
        val path = Path().apply {
            mv(p[0], p[1])
            for (i in 2 until p.size step 2) ln(p[i], p[i + 1])
            close()
        }
        shape(path, fill)
    }

    fun disc(x: Float, y: Float, r: Float, fill: Color) {
        val c = Offset(x * s, y * s)
        if (!mono) drawCircle(fill, r * s, c)
        drawCircle(line, r * s, c, style = stroke)
    }

    fun block(x: Float, y: Float, w: Float, h: Float, r: Float, fill: Color) {
        val tl = Offset(x * s, y * s)
        val sz = Size(w * s, h * s)
        val cr = CornerRadius(r * s)
        if (!mono) drawRoundRect(fill, tl, sz, cr)
        drawRoundRect(line, tl, sz, cr, style = stroke)
    }

    fun oval(x: Float, y: Float, w: Float, h: Float, fill: Color) {
        val tl = Offset(x * s, y * s)
        val sz = Size(w * s, h * s)
        if (!mono) drawOval(fill, tl, sz)
        drawOval(line, tl, sz, style = stroke)
    }

    when (glyph) {
        RetroGlyph.Paw -> {
            disc(0.18f, 0.44f, 0.1f, RetroOrange)
            disc(0.38f, 0.22f, 0.1f, RetroOrange)
            disc(0.62f, 0.22f, 0.1f, RetroOrange)
            disc(0.82f, 0.44f, 0.1f, RetroOrange)
            shape(
                Path().apply {
                    mv(0.5f, 0.46f)
                    cb(0.74f, 0.46f, 0.9f, 0.72f, 0.8f, 0.84f)
                    cb(0.72f, 0.94f, 0.6f, 0.88f, 0.5f, 0.88f)
                    cb(0.4f, 0.88f, 0.28f, 0.94f, 0.2f, 0.84f)
                    cb(0.1f, 0.72f, 0.26f, 0.46f, 0.5f, 0.46f)
                    close()
                },
                RetroOrange
            )
        }

        RetroGlyph.Home -> {
            block(0.18f, 0.46f, 0.64f, 0.44f, 0.04f, cream)
            poly(RetroOrange, 0.5f, 0.08f, 0.96f, 0.5f, 0.04f, 0.5f)
            block(0.42f, 0.64f, 0.16f, 0.26f, 0.03f, RetroOrange)
        }

        RetroGlyph.Heart -> shape(
            Path().apply {
                mv(0.5f, 0.88f)
                cb(0.04f, 0.56f, 0.12f, 0.1f, 0.5f, 0.32f)
                cb(0.88f, 0.1f, 0.96f, 0.56f, 0.5f, 0.88f)
                close()
            },
            ErrorRed
        )

        RetroGlyph.Cross -> poly(
            ErrorRed,
            0.36f, 0.1f, 0.64f, 0.1f, 0.64f, 0.36f, 0.9f, 0.36f, 0.9f, 0.64f, 0.64f, 0.64f,
            0.64f, 0.9f, 0.36f, 0.9f, 0.36f, 0.64f, 0.1f, 0.64f, 0.1f, 0.36f, 0.36f, 0.36f
        )

        RetroGlyph.Bone -> {
            var bone = Path().apply {
                addRect(Rect(0.2f * s, 0.4f * s, 0.8f * s, 0.6f * s))
            }
            listOf(0.2f to 0.38f, 0.2f to 0.62f, 0.8f to 0.38f, 0.8f to 0.62f).forEach { (x, y) ->
                bone = Path.combine(
                    PathOperation.Union,
                    bone,
                    Path().apply { addOval(Rect(Offset(x * s, y * s), 0.11f * s)) }
                )
            }
            rotate(-40f, Offset(s / 2f, s / 2f)) { shape(bone, cream) }
        }

        RetroGlyph.Gift -> {
            block(0.14f, 0.46f, 0.72f, 0.44f, 0.05f, RetroOrange)
            block(0.08f, 0.32f, 0.84f, 0.16f, 0.04f, RetroYellow)
            block(0.44f, 0.32f, 0.12f, 0.58f, 0.02f, ErrorRed)
            disc(0.36f, 0.2f, 0.09f, ErrorRed)
            disc(0.64f, 0.2f, 0.09f, ErrorRed)
        }

        RetroGlyph.Bell -> {
            shape(
                Path().apply {
                    mv(0.5f, 0.1f)
                    cb(0.26f, 0.1f, 0.22f, 0.4f, 0.2f, 0.58f)
                    ln(0.1f, 0.74f)
                    ln(0.9f, 0.74f)
                    ln(0.8f, 0.58f)
                    cb(0.78f, 0.4f, 0.74f, 0.1f, 0.5f, 0.1f)
                    close()
                },
                RetroYellow
            )
            disc(0.5f, 0.86f, 0.08f, RetroOrange)
        }

        RetroGlyph.Leaf -> {
            shape(
                Path().apply {
                    mv(0.15f, 0.85f)
                    cb(0.1f, 0.4f, 0.4f, 0.1f, 0.9f, 0.1f)
                    cb(0.9f, 0.6f, 0.6f, 0.9f, 0.15f, 0.85f)
                    close()
                },
                SuccessGreen
            )
            drawLine(
                color = line,
                start = Offset(0.2f * s, 0.8f * s),
                end = Offset(0.62f * s, 0.38f * s),
                strokeWidth = s * 0.05f,
                cap = StrokeCap.Round
            )
        }

        RetroGlyph.Fish -> {
            poly(RetroMint, 0.62f, 0.5f, 0.94f, 0.26f, 0.94f, 0.74f)
            oval(0.06f, 0.28f, 0.62f, 0.44f, RetroMint)
            disc(0.26f, 0.45f, 0.035f, ink)
        }

        RetroGlyph.Bowl -> {
            shape(
                Path().apply {
                    mv(0.1f, 0.48f)
                    ln(0.9f, 0.48f)
                    cb(0.9f, 0.82f, 0.7f, 0.9f, 0.5f, 0.9f)
                    cb(0.3f, 0.9f, 0.1f, 0.82f, 0.1f, 0.48f)
                    close()
                },
                RetroOrange
            )
            oval(0.1f, 0.36f, 0.8f, 0.24f, RetroYellow)
        }

        RetroGlyph.Stethoscope -> {
            val tube = Path().apply {
                mv(0.22f, 0.1f)
                ln(0.22f, 0.4f)
                cb(0.22f, 0.72f, 0.62f, 0.72f, 0.62f, 0.4f)
                ln(0.62f, 0.1f)
                mv(0.42f, 0.66f)
                ln(0.42f, 0.74f)
                cb(0.42f, 0.94f, 0.8f, 0.94f, 0.8f, 0.7f)
            }
            drawPath(tube, if (mono) line else RetroMint, style = stroke)
            disc(0.8f, 0.62f, 0.09f, RetroYellow)
        }

        RetroGlyph.Camera -> {
            block(0.34f, 0.14f, 0.32f, 0.2f, 0.05f, InfoBlue)
            block(0.06f, 0.26f, 0.88f, 0.6f, 0.12f, InfoBlue)
            disc(0.5f, 0.56f, 0.2f, cream)
            disc(0.5f, 0.56f, 0.08f, RetroOrange)
        }

        RetroGlyph.Star -> shape(
            Path().apply {
                for (i in 0 until 10) {
                    val a = -PI / 2 + i * PI / 5
                    val r = if (i % 2 == 0) 0.46f else 0.2f
                    val x = 0.5f + r * cos(a).toFloat()
                    val y = 0.54f + r * sin(a).toFloat()
                    if (i == 0) mv(x, y) else ln(x, y)
                }
                close()
            },
            RetroYellow
        )

        RetroGlyph.Bolt -> poly(
            RetroYellow,
            0.58f, 0.06f, 0.2f, 0.56f, 0.46f, 0.56f, 0.38f, 0.94f, 0.8f, 0.4f, 0.54f, 0.4f
        )

        RetroGlyph.Globe -> {
            disc(0.5f, 0.5f, 0.42f, InfoBlue)
            shape(
                Path().apply {
                    mv(0.25f, 0.3f)
                    cb(0.4f, 0.2f, 0.5f, 0.35f, 0.42f, 0.45f)
                    cb(0.35f, 0.55f, 0.2f, 0.5f, 0.25f, 0.3f)
                    close()
                },
                SuccessGreen
            )
            shape(
                Path().apply {
                    mv(0.6f, 0.55f)
                    cb(0.8f, 0.5f, 0.85f, 0.7f, 0.7f, 0.78f)
                    cb(0.58f, 0.8f, 0.52f, 0.62f, 0.6f, 0.55f)
                    close()
                },
                SuccessGreen
            )
        }

        RetroGlyph.Flower -> {
            for (i in 0 until 6) {
                val a = i * PI / 3
                disc(0.5f + 0.25f * cos(a).toFloat(), 0.5f + 0.25f * sin(a).toFloat(), 0.17f, RetroOrange)
            }
            disc(0.5f, 0.5f, 0.12f, RetroYellow)
        }

        RetroGlyph.Rainbow -> {
            listOf(RetroOrange, RetroYellow, RetroMint, RetroLavender).forEachIndexed { i, c ->
                val r = 0.42f - i * 0.1f
                drawArc(
                    color = if (mono) line else c,
                    startAngle = 180f,
                    sweepAngle = 180f,
                    useCenter = false,
                    topLeft = Offset((0.5f - r) * s, (0.8f - r) * s),
                    size = Size(2f * r * s, 2f * r * s),
                    style = Stroke(width = s * 0.09f)
                )
            }
        }

        RetroGlyph.Rocket -> {
            poly(RetroOrange, 0.36f, 0.5f, 0.12f, 0.8f, 0.38f, 0.72f)
            poly(RetroOrange, 0.64f, 0.5f, 0.88f, 0.8f, 0.62f, 0.72f)
            poly(RetroYellow, 0.4f, 0.74f, 0.5f, 0.96f, 0.6f, 0.74f)
            shape(
                Path().apply {
                    mv(0.5f, 0.04f)
                    cb(0.74f, 0.2f, 0.76f, 0.5f, 0.66f, 0.74f)
                    ln(0.34f, 0.74f)
                    cb(0.24f, 0.5f, 0.26f, 0.2f, 0.5f, 0.04f)
                    close()
                },
                cream
            )
            disc(0.5f, 0.38f, 0.09f, InfoBlue)
        }

        RetroGlyph.Planet -> {
            disc(0.5f, 0.5f, 0.26f, RetroLavender)
            rotate(-22f, Offset(s / 2f, s / 2f)) {
                drawOval(
                    color = if (mono) line else RetroOrange,
                    topLeft = Offset(0.04f * s, 0.38f * s),
                    size = Size(0.92f * s, 0.24f * s),
                    style = stroke
                )
            }
        }

        RetroGlyph.Cassette -> {
            block(0.06f, 0.22f, 0.88f, 0.58f, 0.08f, RetroOrange)
            block(0.18f, 0.32f, 0.64f, 0.22f, 0.04f, cream)
            disc(0.36f, 0.43f, 0.05f, ink)
            disc(0.64f, 0.43f, 0.05f, ink)
            poly(RetroYellow, 0.28f, 0.8f, 0.34f, 0.64f, 0.66f, 0.64f, 0.72f, 0.8f)
        }

        RetroGlyph.Crown -> {
            poly(
                RetroYellow,
                0.1f, 0.8f, 0.06f, 0.28f, 0.3f, 0.52f, 0.5f, 0.2f, 0.7f, 0.52f, 0.94f, 0.28f, 0.9f, 0.8f
            )
            disc(0.06f, 0.26f, 0.05f, RetroOrange)
            disc(0.5f, 0.18f, 0.05f, RetroOrange)
            disc(0.94f, 0.26f, 0.05f, RetroOrange)
        }

        RetroGlyph.Chat -> {
            block(0.08f, 0.12f, 0.84f, 0.62f, 0.22f, cream)
            poly(cream, 0.28f, 0.7f, 0.22f, 0.92f, 0.5f, 0.72f)
            disc(0.3f, 0.43f, 0.04f, ink)
            disc(0.5f, 0.43f, 0.04f, ink)
            disc(0.7f, 0.43f, 0.04f, ink)
        }

        RetroGlyph.Person -> {
            disc(0.5f, 0.3f, 0.18f, RetroLavender)
            shape(
                Path().apply {
                    mv(0.14f, 0.9f)
                    cb(0.14f, 0.56f, 0.86f, 0.56f, 0.86f, 0.9f)
                    close()
                },
                RetroLavender
            )
        }

        RetroGlyph.Bookmark -> poly(
            RetroOrange,
            0.26f, 0.1f, 0.74f, 0.1f, 0.74f, 0.9f, 0.5f, 0.68f, 0.26f, 0.9f
        )

        RetroGlyph.Search -> {
            disc(0.42f, 0.42f, 0.28f, cream)
            drawLine(
                color = if (mono) line else RetroOrange,
                start = Offset(0.63f * s, 0.63f * s),
                end = Offset(0.9f * s, 0.9f * s),
                strokeWidth = s * 0.12f,
                cap = StrokeCap.Round
            )
        }

        RetroGlyph.Eye, RetroGlyph.EyeOff -> {
            shape(
                Path().apply {
                    mv(0.06f, 0.5f)
                    cb(0.26f, 0.2f, 0.74f, 0.2f, 0.94f, 0.5f)
                    cb(0.74f, 0.8f, 0.26f, 0.8f, 0.06f, 0.5f)
                    close()
                },
                cream
            )
            disc(0.5f, 0.5f, 0.12f, ink)
            if (glyph == RetroGlyph.EyeOff) {
                drawLine(
                    color = line,
                    start = Offset(0.16f * s, 0.86f * s),
                    end = Offset(0.84f * s, 0.14f * s),
                    strokeWidth = s * 0.07f,
                    cap = StrokeCap.Round
                )
            }
        }

        RetroGlyph.Sparkle -> drawPath(
            Path().apply {
                mv(0.5f, 0f)
                cb(0.56f, 0.4f, 0.6f, 0.44f, 1f, 0.5f)
                cb(0.6f, 0.56f, 0.56f, 0.6f, 0.5f, 1f)
                cb(0.44f, 0.6f, 0.4f, 0.56f, 0f, 0.5f)
                cb(0.4f, 0.44f, 0.44f, 0.4f, 0.5f, 0f)
                close()
            },
            tint ?: RetroOrange
        )
    }
}
