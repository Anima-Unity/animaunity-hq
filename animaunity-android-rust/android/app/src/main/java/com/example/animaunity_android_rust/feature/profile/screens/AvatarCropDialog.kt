package com.example.animaunity_android_rust.feature.profile.screens

import android.graphics.Bitmap
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.gestures.detectTransformGestures
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.asImageBitmap
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.unit.IntOffset
import androidx.compose.ui.unit.IntSize
import androidx.compose.ui.layout.onSizeChanged
import androidx.compose.ui.unit.dp
import kotlin.math.max
import kotlin.math.min
import kotlin.math.roundToInt

@Composable
internal fun AvatarCropDialog(
    bitmap: Bitmap,
    onDismiss: () -> Unit,
    onConfirm: (Bitmap) -> Unit
) {
    var zoom by remember(bitmap) { mutableStateOf(1f) }
    var pan by remember(bitmap) { mutableStateOf(Offset.Zero) }
    var frameSize by remember(bitmap) { mutableStateOf(IntSize.Zero) }

    AlertDialog(
        onDismissRequest = onDismiss,
        title = { Text("Atur Foto Profil") },
        text = {
            Column(
                verticalArrangement = Arrangement.spacedBy(16.dp)
            ) {
                Text(
                    "Geser foto untuk mengatur posisi dan cubit layar untuk memperbesar atau memperkecil."
                )

                Canvas(
                    modifier = Modifier
                        .size(280.dp)
                        .clip(CircleShape)
                        .background(MaterialTheme.colorScheme.surfaceVariant)
                        .onSizeChanged { frameSize = it }
                        .pointerInput(bitmap) {
                            detectTransformGestures { _, panChange, zoomChange, _ ->
                                zoom = (zoom * zoomChange).coerceIn(1f, 5f)
                                pan += panChange

                                val base = max(
                                    size.width.toFloat() / bitmap.width,
                                    size.height.toFloat() / bitmap.height
                                ) * zoom
                                val maxX = max(0f, (bitmap.width * base - size.width) / 2f)
                                val maxY = max(0f, (bitmap.height * base - size.height) / 2f)

                                pan = Offset(
                                    x = pan.x.coerceIn(-maxX, maxX),
                                    y = pan.y.coerceIn(-maxY, maxY)
                                )
                            }
                        }
                ) {
                    val baseScale = max(
                        size.width / bitmap.width,
                        size.height / bitmap.height
                    ) * zoom

                    val imageWidth = bitmap.width * baseScale
                    val imageHeight = bitmap.height * baseScale
                    val left = (size.width - imageWidth) / 2f + pan.x
                    val top = (size.height - imageHeight) / 2f + pan.y

                    drawImage(
                        image = bitmap.asImageBitmap(),
                        dstOffset = IntOffset(
                            left.roundToInt(),
                            top.roundToInt()
                        ),
                        dstSize = IntSize(
                            imageWidth.roundToInt(),
                            imageHeight.roundToInt()
                        )
                    )
                }

                Text(
                    "Hasil foto akan berbentuk persegi dan ditampilkan melingkar di profil.",
                    style = MaterialTheme.typography.bodySmall
                )
            }
        },
        confirmButton = {
            TextButton(
                onClick = {
                    if (frameSize == IntSize.Zero) return@TextButton

                    val viewportWidth = frameSize.width.toFloat()
                    val viewportHeight = frameSize.height.toFloat()
                    val baseScale = max(
                        viewportWidth / bitmap.width,
                        viewportHeight / bitmap.height
                    ) * zoom

                    val cropSize = (min(viewportWidth, viewportHeight) / baseScale)
                        .roundToInt()
                        .coerceAtMost(min(bitmap.width, bitmap.height))

                    val centerX = bitmap.width / 2f - pan.x / baseScale
                    val centerY = bitmap.height / 2f - pan.y / baseScale

                    val left = (centerX - cropSize / 2f).roundToInt()
                        .coerceIn(0, bitmap.width - cropSize)
                    val top = (centerY - cropSize / 2f).roundToInt()
                        .coerceIn(0, bitmap.height - cropSize)

                    val cropped = Bitmap.createBitmap(
                        bitmap,
                        left,
                        top,
                        cropSize,
                        cropSize
                    )
                    onConfirm(cropped)
                }
            ) {
                Text("Gunakan Foto")
            }
        },
        dismissButton = {
            Row {
                TextButton(
                    onClick = {
                        zoom = 1f
                        pan = Offset.Zero
                    }
                ) {
                    Text("Reset")
                }
                Spacer(Modifier.size(4.dp))
                TextButton(onClick = onDismiss) {
                    Text("Batal")
                }
            }
        }
    )
}
