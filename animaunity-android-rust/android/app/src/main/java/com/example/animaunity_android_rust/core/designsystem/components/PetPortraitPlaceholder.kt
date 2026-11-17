package com.example.animaunity_android_rust.core.designsystem.components

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.size
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.StrokeJoin
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.unit.dp

private val DsDark = Color(0xFF2E1F1B)

@Composable
fun PetPortraitPlaceholder(
    kind: String,
    accent: Color,
    modifier: Modifier = Modifier
) {
    Box(
        modifier = modifier
            .background(accent.copy(alpha = 0.30f)),
        contentAlignment = Alignment.Center
    ) {
        Canvas(modifier = Modifier.fillMaxSize()) {
            val w = size.width
            val h = size.height
            val isCat = kind.equals("Kucing", ignoreCase = true) || kind.equals("Cat", ignoreCase = true)
            val stroke = Stroke(width = 1.6.dp.toPx(), cap = StrokeCap.Round, join = StrokeJoin.Round)

            if (isCat) {
                // Telinga kucing lancip
                val earLeft = Path().apply {
                    moveTo(w * 0.22f, h * 0.42f)
                    lineTo(w * 0.14f, h * 0.18f)
                    lineTo(w * 0.38f, h * 0.28f)
                    close()
                }
                val earRight = Path().apply {
                    moveTo(w * 0.78f, h * 0.42f)
                    lineTo(w * 0.86f, h * 0.18f)
                    lineTo(w * 0.62f, h * 0.28f)
                    close()
                }
                drawPath(earLeft, Color.White)
                drawPath(earLeft, DsDark, style = stroke)
                drawPath(earRight, Color.White)
                drawPath(earRight, DsDark, style = stroke)

                // Kepala bulat kucing
                drawCircle(Color.White, radius = w * 0.32f, center = Offset(w * 0.50f, h * 0.56f))
                drawCircle(DsDark, radius = w * 0.32f, center = Offset(w * 0.50f, h * 0.56f), style = stroke)

                // Mata & kumis
                drawCircle(DsDark, radius = 2.2.dp.toPx(), center = Offset(w * 0.39f, h * 0.52f))
                drawCircle(DsDark, radius = 2.2.dp.toPx(), center = Offset(w * 0.61f, h * 0.52f))

                // Hidung segitiga kecil
                val nose = Path().apply {
                    moveTo(w * 0.50f, h * 0.60f)
                    lineTo(w * 0.46f, h * 0.56f)
                    lineTo(w * 0.54f, h * 0.56f)
                    close()
                }
                drawPath(nose, DsDark)
            } else {
                // Telinga anjing melengkung
                val earLeft = Path().apply {
                    moveTo(w * 0.28f, h * 0.38f)
                    quadraticTo(w * 0.12f, h * 0.45f, w * 0.20f, h * 0.70f)
                    lineTo(w * 0.34f, h * 0.54f)
                    close()
                }
                val earRight = Path().apply {
                    moveTo(w * 0.72f, h * 0.38f)
                    quadraticTo(w * 0.88f, h * 0.45f, w * 0.80f, h * 0.70f)
                    lineTo(w * 0.66f, h * 0.54f)
                    close()
                }
                drawPath(earLeft, Color.White)
                drawPath(earLeft, DsDark, style = stroke)
                drawPath(earRight, Color.White)
                drawPath(earRight, DsDark, style = stroke)

                // Kepala anjing
                drawCircle(Color.White, radius = w * 0.32f, center = Offset(w * 0.50f, h * 0.56f))
                drawCircle(DsDark, radius = w * 0.32f, center = Offset(w * 0.50f, h * 0.56f), style = stroke)

                // Mata anjing
                drawCircle(DsDark, radius = 2.4.dp.toPx(), center = Offset(w * 0.38f, h * 0.50f))
                drawCircle(DsDark, radius = 2.4.dp.toPx(), center = Offset(w * 0.62f, h * 0.50f))

                // Moncong anjing
                drawOval(
                    color = Color.White,
                    topLeft = Offset(w * 0.38f, h * 0.56f),
                    size = Size(w * 0.24f, h * 0.20f)
                )
                drawOval(
                    color = DsDark,
                    topLeft = Offset(w * 0.38f, h * 0.56f),
                    size = Size(w * 0.24f, h * 0.20f),
                    style = stroke
                )
                drawCircle(DsDark, radius = 3.dp.toPx(), center = Offset(w * 0.50f, h * 0.62f))
            }
        }
    }
}
