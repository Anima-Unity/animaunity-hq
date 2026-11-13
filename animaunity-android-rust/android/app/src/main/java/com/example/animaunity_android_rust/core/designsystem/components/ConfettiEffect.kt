package com.example.animaunity_android_rust.core.designsystem.components

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableLongStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.runtime.withFrameNanos
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.drawscope.rotate
import kotlinx.coroutines.isActive
import kotlin.random.Random

private enum class ConfettiShape {
    Rect, Circle, Ribbon, Triangle
}

private data class OneShotParticle(
    var x: Float,
    var y: Float,
    var vx: Float,
    var vy: Float,
    var shape: ConfettiShape,
    var color: Color,
    var width: Float,
    var height: Float,
    var rotation: Float,
    var vr: Float
)

@Composable
fun PerformanceConfetti(
    modifier: Modifier = Modifier,
    particleCount: Int = 75,
    durationMs: Long = 2800L
) {
    var isRunning by remember { mutableStateOf(true) }

    val colors = remember {
        listOf(
            Color(0xFF4ADE80), // Soft Green
            Color(0xFFFACC15), // Soft Yellow
            Color(0xFFF87171), // Soft Coral
            Color(0xFF38BDF8), // Soft Blue
            Color(0xFFC084FC), // Soft Purple
            Color(0xFFFB923C)  // Soft Orange
        )
    }

    val shapes = remember { ConfettiShape.values() }

    var frameTick by remember { mutableLongStateOf(0L) }
    val particles = remember {
        List(particleCount) {
            val shape = shapes.random()
            val baseSize = Random.nextFloat() * 10f + 10f
            OneShotParticle(
                x = Random.nextFloat(),
                y = Random.nextFloat() * -0.4f - 0.05f, // Mulai dari atas layar
                vx = (Random.nextFloat() - 0.5f) * 0.006f,
                vy = Random.nextFloat() * 0.008f + 0.007f,
                shape = shape,
                color = colors.random(),
                width = if (shape == ConfettiShape.Ribbon) baseSize * 0.4f else baseSize,
                height = if (shape == ConfettiShape.Ribbon) baseSize * 2.0f else baseSize,
                rotation = Random.nextFloat() * 360f,
                vr = (Random.nextFloat() - 0.5f) * 10f
            )
        }
    }

    LaunchedEffect(Unit) {
        val startTime = withFrameNanos { it }
        while (isActive) {
            val currentNanos = withFrameNanos { it }
            val elapsed = (currentNanos - startTime) / 1_000_000
            if (elapsed > durationMs) {
                isRunning = false
                break
            }
            frameTick = currentNanos
        }
    }

    val trianglePath = remember { Path() }

    if (isRunning) {
        Canvas(modifier = modifier.fillMaxSize()) {
            val w = size.width
            val h = size.height

            @Suppress("UNUSED_VARIABLE")
            val tick = frameTick

            particles.forEach { p ->
                p.x += p.vx
                p.y += p.vy
                p.rotation += p.vr

                val px = p.x * w
                val py = p.y * h

                if (py < h + 50f) {
                    rotate(degrees = p.rotation, pivot = Offset(px, py)) {
                        when (p.shape) {
                            ConfettiShape.Rect, ConfettiShape.Ribbon -> {
                                drawRect(
                                    color = p.color,
                                    topLeft = Offset(px - p.width / 2, py - p.height / 2),
                                    size = Size(p.width, p.height)
                                )
                            }
                            ConfettiShape.Circle -> {
                                drawCircle(
                                    color = p.color,
                                    radius = p.width / 2,
                                    center = Offset(px, py)
                                )
                            }
                            ConfettiShape.Triangle -> {
                                trianglePath.reset()
                                trianglePath.moveTo(px, py - p.height / 2)
                                trianglePath.lineTo(px - p.width / 2, py + p.height / 2)
                                trianglePath.lineTo(px + p.width / 2, py + p.height / 2)
                                trianglePath.close()
                                drawPath(path = trianglePath, color = p.color)
                            }
                        }
                    }
                }
            }
        }
    }
}
