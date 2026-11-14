package com.example.animaunity_android_rust.core.designsystem.illustrations

import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.StrokeJoin
import androidx.compose.ui.graphics.drawscope.DrawScope
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.unit.dp
import kotlin.math.cos
import kotlin.math.sin

internal fun DrawScope.drawIntroSparkle(cx: Float, cy: Float, s: Float, color: Color) {
    val path = Path()
    for (i in 0 until 8) {
        val angle = Math.PI / 4 * i - Math.PI / 2
        val r = if (i % 2 == 0) s / 2f else s / 2f * 0.3f
        val px = cx + (r * cos(angle)).toFloat()
        val py = cy + (r * sin(angle)).toFloat()
        if (i == 0) path.moveTo(px, py) else path.lineTo(px, py)
    }
    path.close()
    drawPath(path, color)
}

internal fun DrawScope.drawIntroHeart(cx: Float, cy: Float, s: Float, color: Color) {
    val x0 = cx - s / 2f
    val y0 = cy - s / 2f
    fun px(f: Float) = x0 + s * f
    fun py(f: Float) = y0 + s * f

    val path = Path().apply {
        moveTo(px(0.5f), py(0.92f))
        cubicTo(px(0.05f), py(0.58f), px(0.0f), py(0.18f), px(0.27f), py(0.12f))
        cubicTo(px(0.42f), py(0.09f), px(0.5f), py(0.22f), px(0.5f), py(0.30f))
        cubicTo(px(0.5f), py(0.22f), px(0.58f), py(0.09f), px(0.73f), py(0.12f))
        cubicTo(px(1.0f), py(0.18f), px(0.95f), py(0.58f), px(0.5f), py(0.92f))
        close()
    }
    drawPath(path, color)
}

internal fun DrawScope.drawIntroPaw(cx: Float, cy: Float, s: Float, color: Color) {
    val x0 = cx - s / 2f
    val y0 = cy - s / 2f

    drawCircle(color, radius = s * 0.21f, center = Offset(x0 + s * 0.5f, y0 + s * 0.69f))

    val toes = listOf(0.19f to 0.38f, 0.39f to 0.19f, 0.63f to 0.19f, 0.83f to 0.38f)
    toes.forEachIndexed { index, (fx, fy) ->
        drawCircle(
            color = color,
            radius = if (index == 0 || index == 3) s * 0.105f else s * 0.115f,
            center = Offset(x0 + s * fx, y0 + s * fy)
        )
    }
}

internal fun DrawScope.drawCatEar(
    tip: Offset,
    baseLeft: Offset,
    baseRight: Offset,
    outerColor: Color,
    innerColor: Color,
    strokeColor: Color
) {
    val outer = Path().apply {
        moveTo(tip.x, tip.y)
        lineTo(baseLeft.x, baseLeft.y)
        lineTo(baseRight.x, baseRight.y)
        close()
    }
    drawPath(outer, outerColor)
    drawPath(outer, strokeColor, style = Stroke(width = 1.5.dp.toPx(), join = StrokeJoin.Round))

    val inner = Path().apply {
        moveTo(tip.x * 0.72f + (baseLeft.x + baseRight.x) * 0.14f, tip.y * 0.72f + (baseLeft.y + baseRight.y) * 0.14f)
        lineTo(baseLeft.x * 0.75f + baseRight.x * 0.25f, baseLeft.y * 0.75f + baseRight.y * 0.25f)
        lineTo(baseRight.x * 0.75f + baseLeft.x * 0.25f, baseRight.y * 0.75f + baseLeft.y * 0.25f)
        close()
    }
    drawPath(inner, innerColor)
}
