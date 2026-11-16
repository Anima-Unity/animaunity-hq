package com.example.animaunity_android_rust.app.shell

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.layout.size
import androidx.compose.runtime.Composable
import androidx.compose.runtime.Immutable
import androidx.compose.runtime.remember
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Rect
import androidx.compose.ui.geometry.RoundRect
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.PathFillType
import androidx.compose.ui.graphics.PathOperation
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.StrokeJoin
import androidx.compose.ui.graphics.drawscope.DrawScope
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.drawscope.rotate
import androidx.compose.ui.graphics.drawscope.scale
import androidx.compose.ui.unit.Dp
import kotlin.math.PI
import kotlin.math.cos
import kotlin.math.sin

/**
 * Ikon navigasi dua-tone, digambar vektor di viewport 48 x 48.
 *
 *  - primary : tubuh ikon (hijau tua)
 *  - soft    : sisi lembut (mint)
 *  - accent  : detail kecil (hati, gear, badge)
 *
 * Semua Path dibangun sekali (remember) dalam koordinat viewport, lalu
 * diskalakan saat draw. Tidak ada alokasi per frame dan tidak ada aset bitmap.
 */
internal enum class NavIconKind { Home, Pets, Community, VetCare, Profile }

@Immutable
internal data class NavIconPalette(
    val primary: Color,
    val soft: Color,
    val accent: Color
)

@Composable
internal fun AnimaNavIcon(
    kind: NavIconKind,
    palette: NavIconPalette,
    iconSize: Dp,
    modifier: Modifier = Modifier
) {
    when (kind) {
        NavIconKind.Home -> HomeGlyph(palette, iconSize, modifier)
        NavIconKind.Pets -> PetsGlyph(palette, iconSize, modifier)
        NavIconKind.Community -> CommunityGlyph(palette, iconSize, modifier)
        NavIconKind.VetCare -> VetCareGlyph(palette, iconSize, modifier)
        NavIconKind.Profile -> ProfileGlyph(palette, iconSize, modifier)
    }
}

private const val Viewport = 48f

@Composable
private fun UnitCanvas(
    iconSize: Dp,
    modifier: Modifier,
    drawIcon: DrawScope.() -> Unit
) {
    Canvas(modifier.size(iconSize)) {
        scale(scale = size.width / Viewport, pivot = Offset.Zero) { drawIcon() }
    }
}

// ───────────────────────────── Home ─────────────────────────────

@Composable
private fun HomeGlyph(p: NavIconPalette, iconSize: Dp, modifier: Modifier) {
    val house = remember { buildHouse() }
    val chimney = remember {
        Path().apply { addRoundRect(RoundRect(9f, 11f, 14.2f, 19f, 1.2f, 1.2f)) }
    }
    UnitCanvas(iconSize, modifier) {
        drawPath(chimney, p.primary)
        drawPath(house, p.primary)
    }
}

/** Rumah dengan hati sebagai lubang asli (EvenOdd), jadi ikut warna latar. */
private fun buildHouse(): Path {
    val outline = roundedPolygon(
        listOf(
            Offset(24f, 4.5f), Offset(44f, 21.5f), Offset(44f, 24f), Offset(40f, 24f),
            Offset(40f, 43f), Offset(8f, 43f), Offset(8f, 24f), Offset(4f, 24f),
            Offset(4f, 21.5f)
        ),
        radius = 2.2f
    )
    return outline.apply {
        fillType = PathFillType.EvenOdd
        addPath(heartPath(cx = 24f, cy = 29.5f, width = 14f))
    }
}

// ───────────────────────────── Pets ─────────────────────────────

private class Toe(val cx: Float, val cy: Float, val rx: Float, val ry: Float, val deg: Float)

private val PawToes = listOf(
    Toe(8.2f, 21.8f, 3.7f, 4.9f, -20f),
    Toe(17.4f, 13f, 3.9f, 5.3f, -8f),
    Toe(30.6f, 13f, 3.9f, 5.3f, 8f),
    Toe(39.8f, 21.8f, 3.7f, 4.9f, 20f)
)

@Composable
private fun PetsGlyph(p: NavIconPalette, iconSize: Dp, modifier: Modifier) {
    val pad = remember {
        Path().apply {
            moveTo(24f, 23.8f)
            cubicTo(31f, 23.8f, 38.2f, 29.4f, 39.4f, 35.6f)
            cubicTo(40.2f, 39.8f, 37.6f, 42f, 34f, 42f)
            cubicTo(30.6f, 42f, 27.6f, 40.3f, 24f, 40.3f)
            cubicTo(20.4f, 40.3f, 17.4f, 42f, 14f, 42f)
            cubicTo(10.4f, 42f, 7.8f, 39.8f, 8.6f, 35.6f)
            cubicTo(9.8f, 29.4f, 17f, 23.8f, 24f, 23.8f)
            close()
        }
    }
    // Bagian bawah pad (mint) = pad dipotong kurva bergelombang.
    val padSoft = remember(pad) {
        val region = Path().apply {
            moveTo(0f, 38.2f)
            cubicTo(9f, 38.2f, 15.5f, 34.6f, 24f, 34.6f)
            cubicTo(32.5f, 34.6f, 39f, 38.2f, 48f, 38.2f)
            lineTo(48f, 48f)
            lineTo(0f, 48f)
            close()
        }
        Path.combine(PathOperation.Intersect, pad, region)
    }
    UnitCanvas(iconSize, modifier) {
        for (i in PawToes.indices) {
            val t = PawToes[i]
            rotate(t.deg, Offset(t.cx, t.cy)) {
                drawOval(
                    color = p.primary,
                    topLeft = Offset(t.cx - t.rx, t.cy - t.ry),
                    size = Size(t.rx * 2f, t.ry * 2f)
                )
            }
        }
        drawPath(pad, p.primary)
        drawPath(padSoft, p.soft)
    }
}

// ─────────────────────────── Community ───────────────────────────

private class CommunityShapes(val front: Path, val back: Path, val heart: Path)

@Composable
private fun CommunityGlyph(p: NavIconPalette, iconSize: Dp, modifier: Modifier) {
    val s = remember { buildCommunity() }
    UnitCanvas(iconSize, modifier) {
        drawPath(s.back, p.soft)
        drawPath(s.front, p.primary)
        drawPath(s.heart, p.accent)
    }
}

private fun buildCommunity(): CommunityShapes {
    val front = Path.combine(
        PathOperation.Union,
        circlePath(15f, 21.7f, 5.4f),
        personBody(cx = 15f, halfW = 11f, top = 28.5f, bottom = 41.2f)
    )
    val backFull = Path.combine(
        PathOperation.Union,
        circlePath(33f, 23.2f, 4.9f),
        personBody(cx = 33.5f, halfW = 10.5f, top = 29.8f, bottom = 41.2f)
    )
    // Celah 1.5 unit di sekeliling orang depan, dipotong dari orang belakang.
    val frontGap = Path.combine(
        PathOperation.Union,
        circlePath(15f, 21.7f, 6.9f),
        personBody(cx = 15f, halfW = 12.5f, top = 27f, bottom = 42.7f)
    )
    val back = Path.combine(PathOperation.Difference, backFull, frontGap)
    return CommunityShapes(front, back, heartPath(cx = 24f, cy = 11.2f, width = 11f))
}

// ───────────────────────────── Vet Care ─────────────────────────────

@Composable
private fun VetCareGlyph(p: NavIconPalette, iconSize: Dp, modifier: Modifier) {
    val tube = remember {
        Path().apply {
            // U: kedua lengan stetoskop
            moveTo(7.6f, 9.6f)
            lineTo(7.6f, 20f)
            cubicTo(7.6f, 27f, 11f, 30.5f, 15.9f, 30.5f)
            cubicTo(20.8f, 30.5f, 24.1f, 27f, 24.1f, 20f)
            lineTo(24.1f, 9.6f)
            // J: selang menuju chest piece
            moveTo(15.9f, 30.5f)
            cubicTo(15.9f, 37f, 20f, 40.8f, 27f, 40.8f)
            cubicTo(33.5f, 40.8f, 38f, 37f, 38f, 31.5f)
        }
    }
    val badge = remember { plusBadge(cx = 38f, cy = 24f) }
    val stroke = remember {
        Stroke(width = 3.2f, cap = StrokeCap.Round, join = StrokeJoin.Round)
    }
    UnitCanvas(iconSize, modifier) {
        drawPath(tube, p.primary, style = stroke)
        drawCircle(p.primary, radius = 2.4f, center = Offset(7.6f, 9.6f))
        drawCircle(p.primary, radius = 2.4f, center = Offset(24.1f, 9.6f))
        drawPath(badge, p.accent)
    }
}

/** Badge plus dengan ujung membulat dan lubang tengah. */
private fun plusBadge(cx: Float, cy: Float): Path {
    val arm = 6.3f
    val half = 2.7f
    val r = 2.2f
    val horizontal = Path().apply {
        addRoundRect(RoundRect(cx - arm, cy - half, cx + arm, cy + half, r, r))
    }
    val vertical = Path().apply {
        addRoundRect(RoundRect(cx - half, cy - arm, cx + half, cy + arm, r, r))
    }
    val plus = Path.combine(PathOperation.Union, horizontal, vertical)
    return Path.combine(PathOperation.Difference, plus, circlePath(cx, cy, 1.9f))
}

// ───────────────────────────── Profile ─────────────────────────────

private class ProfileShapes(val base: Path, val soft: Path, val gear: Path)

@Composable
private fun ProfileGlyph(p: NavIconPalette, iconSize: Dp, modifier: Modifier) {
    val s = remember { buildProfile() }
    UnitCanvas(iconSize, modifier) {
        drawPath(s.base, p.primary)
        drawPath(s.soft, p.soft)
        drawPath(s.gear, p.accent)
    }
}

private fun buildProfile(): ProfileShapes {
    val circle = circlePath(20f, 23f, 16f)
    val person = Path.combine(
        PathOperation.Union,
        circlePath(20f, 17.2f, 5f),
        personBody(cx = 20f, halfW = 10f, top = 24.2f, bottom = 41f)
    )
    // Celah di sekeliling gear supaya badge terpisah dari lingkaran.
    val gearX = 37.5f
    val gearY = 33.5f
    val gap = circlePath(gearX, gearY, 8.8f)

    val withHole = Path.combine(PathOperation.Difference, circle, person)
    val base = Path.combine(PathOperation.Difference, withHole, gap)

    val softRegion = Path().apply {
        moveTo(0f, 34.6f)
        cubicTo(9f, 34.6f, 14f, 36.4f, 20f, 36.4f)
        cubicTo(26f, 36.4f, 31f, 34.6f, 40f, 34.6f)
        lineTo(40f, 48f)
        lineTo(0f, 48f)
        close()
    }
    val softInCircle = Path.combine(PathOperation.Intersect, circle, softRegion)
    val soft = Path.combine(PathOperation.Difference, softInCircle, gap)

    return ProfileShapes(base, soft, gearPath(gearX, gearY))
}

/** Gear 8 gigi dengan sudut membulat dan lubang tengah. */
private fun gearPath(cx: Float, cy: Float): Path {
    val outer = 7f
    val inner = 5.4f
    val toRad = (PI / 180.0).toFloat()
    val points = ArrayList<Offset>(32)
    for (k in 0 until 8) {
        val base = k * 45f
        // Dua titik di puncak gigi, dua titik di lembah.
        val spec = floatArrayOf(outer, -11f, outer, 11f, inner, 17f, inner, 28f)
        for (j in 0 until 4) {
            val r = spec[j * 2]
            val a = (base + spec[j * 2 + 1]) * toRad
            points += Offset(cx + r * cos(a), cy + r * sin(a))
        }
    }
    return roundedPolygon(points, radius = 0.9f).apply {
        fillType = PathFillType.EvenOdd
        addOval(Rect(Offset(cx, cy), 2.3f))
    }
}

// ───────────────────────────── Helpers ─────────────────────────────

private fun circlePath(cx: Float, cy: Float, r: Float): Path =
    Path().apply { addOval(Rect(Offset(cx, cy), r)) }

/** Poligon dengan sudut membulat (kuadratik dikonversi ke kubik). */
private fun roundedPolygon(points: List<Offset>, radius: Float): Path {
    val path = Path()
    val n = points.size
    for (i in 0 until n) {
        val cur = points[i]
        val toPrev = points[(i + n - 1) % n] - cur
        val toNext = points[(i + 1) % n] - cur
        val lp = toPrev.getDistance()
        val ln = toNext.getDistance()
        val r = minOf(radius, lp / 2f, ln / 2f)
        val a = cur + toPrev * (r / lp)
        val b = cur + toNext * (r / ln)
        if (i == 0) path.moveTo(a.x, a.y) else path.lineTo(a.x, a.y)
        val c1 = a + (cur - a) * (2f / 3f)
        val c2 = b + (cur - b) * (2f / 3f)
        path.cubicTo(c1.x, c1.y, c2.x, c2.y, b.x, b.y)
    }
    path.close()
    return path
}

/** Badan orang: kubah dengan dasar membulat. */
private fun personBody(cx: Float, halfW: Float, top: Float, bottom: Float): Path {
    val l = cx - halfW
    val r = cx + halfW
    val h = bottom - top
    val c = 1.8f
    val k = c * 0.45f
    return Path().apply {
        moveTo(l, bottom - c)
        cubicTo(l, top + h * 0.35f, cx - halfW * 0.5f, top, cx, top)
        cubicTo(cx + halfW * 0.5f, top, r, top + h * 0.35f, r, bottom - c)
        cubicTo(r, bottom - k, r - k, bottom, r - c, bottom)
        lineTo(l + c, bottom)
        cubicTo(l + k, bottom, l, bottom - k, l, bottom - c)
        close()
    }
}

/** Hati (bentuk Material "favorite"), dipusatkan di (cx, cy) dengan lebar [width]. */
private fun heartPath(cx: Float, cy: Float, width: Float): Path {
    val s = width / 20f
    fun x(v: Float) = cx + (v - 12f) * s
    fun y(v: Float) = cy + (v - 12.175f) * s
    return Path().apply {
        moveTo(x(12f), y(21.35f))
        lineTo(x(10.55f), y(20.03f))
        cubicTo(x(5.4f), y(15.36f), x(2f), y(12.28f), x(2f), y(8.5f))
        cubicTo(x(2f), y(5.42f), x(4.42f), y(3f), x(7.5f), y(3f))
        cubicTo(x(9.24f), y(3f), x(10.91f), y(3.81f), x(12f), y(5.09f))
        cubicTo(x(13.09f), y(3.81f), x(14.76f), y(3f), x(16.5f), y(3f))
        cubicTo(x(19.58f), y(3f), x(22f), y(5.42f), x(22f), y(8.5f))
        cubicTo(x(22f), y(12.28f), x(18.6f), y(15.36f), x(13.45f), y(20.03f))
        close()
    }
}
