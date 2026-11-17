package com.example.animaunity_android_rust.core.designsystem.components

import androidx.compose.animation.animateColorAsState
import androidx.compose.animation.core.RepeatMode
import androidx.compose.animation.core.Spring
import androidx.compose.animation.core.animateFloat
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.infiniteRepeatable
import androidx.compose.animation.core.rememberInfiniteTransition
import androidx.compose.animation.core.spring
import androidx.compose.animation.core.tween
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.text.BasicTextField
import androidx.compose.foundation.text.KeyboardActions
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.alpha
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.scale
import androidx.compose.ui.focus.FocusRequester
import androidx.compose.ui.focus.focusRequester
import androidx.compose.ui.focus.onFocusChanged
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.SolidColor
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.unit.dp
import com.example.animaunity_android_rust.core.designsystem.theme.AnimaMotion
import com.example.animaunity_android_rust.core.designsystem.theme.AnimaTheme

const val OTP_LENGTH = 6

/**
 * Input kode OTP modern dengan kotak digit ber-elevasi, active cursor pulse,
 * dan animasi skala saat terisi.
 */
@Composable
fun AnimaOtpField(
    value: String,
    onValueChange: (String) -> Unit,
    modifier: Modifier = Modifier,
    length: Int = OTP_LENGTH,
    isError: Boolean = false,
    onComplete: (String) -> Unit = {}
) {
    val scheme = MaterialTheme.colorScheme
    val extended = AnimaTheme.colors
    val focusRequester = remember { FocusRequester() }
    var focused by remember { mutableStateOf(false) }

    val pulseTransition = rememberInfiniteTransition(label = "otp_cursor_pulse")
    val cursorAlpha by pulseTransition.animateFloat(
        initialValue = 1f,
        targetValue = 0.15f,
        animationSpec = infiniteRepeatable(
            animation = tween(durationMillis = 550),
            repeatMode = RepeatMode.Reverse
        ),
        label = "otp_cursor_alpha"
    )

    LaunchedEffect(Unit) {
        runCatching { focusRequester.requestFocus() }
    }

    BasicTextField(
        value = value,
        onValueChange = { raw ->
            val digits = raw.filter { it in '0'..'9' }.take(length)
            if (digits != value) {
                onValueChange(digits)
                if (digits.length == length) onComplete(digits)
            }
        },
        modifier = modifier
            .fillMaxWidth()
            .focusRequester(focusRequester)
            .onFocusChanged { focused = it.isFocused },
        singleLine = true,
        cursorBrush = SolidColor(Color.Transparent),
        keyboardOptions = KeyboardOptions(
            keyboardType = KeyboardType.NumberPassword,
            imeAction = ImeAction.Done
        ),
        keyboardActions = KeyboardActions(
            onDone = { if (value.length == length) onComplete(value) }
        ),
        decorationBox = { innerTextField ->
            Box {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    repeat(length) { index ->
                        val char = value.getOrNull(index)
                        val isFilled = char != null
                        val isActive = focused && index == value.length.coerceAtMost(length - 1)

                        val boxScale by animateFloatAsState(
                            targetValue = if (isActive) 1.04f else 1f,
                            animationSpec = spring(
                                dampingRatio = Spring.DampingRatioMediumBouncy,
                                stiffness = Spring.StiffnessMedium
                            ),
                            label = "otp_box_scale_$index"
                        )

                        val borderColor by animateColorAsState(
                            targetValue = when {
                                isError -> scheme.error
                                isActive -> scheme.primary
                                isFilled -> extended.borderGlow
                                else -> scheme.outline
                            },
                            animationSpec = tween(AnimaMotion.fade),
                            label = "otp_box_border_$index"
                        )

                        val bgColor by animateColorAsState(
                            targetValue = when {
                                isError -> scheme.error.copy(alpha = 0.06f)
                                isFilled -> extended.accentSoft.copy(alpha = 0.45f)
                                else -> extended.surfaceElevated
                            },
                            animationSpec = tween(AnimaMotion.fade),
                            label = "otp_box_bg_$index"
                        )

                        Box(
                            modifier = Modifier
                                .weight(1f)
                                .height(60.dp)
                                .scale(boxScale)
                                .clip(MaterialTheme.shapes.medium)
                                .background(bgColor)
                                .border(
                                    width = if (isActive || isError) 2.dp else 1.2.dp,
                                    color = borderColor,
                                    shape = MaterialTheme.shapes.medium
                                ),
                            contentAlignment = Alignment.Center
                        ) {
                            if (char != null) {
                                Text(
                                    text = char.toString(),
                                    style = MaterialTheme.typography.headlineSmall,
                                    fontWeight = FontWeight.Bold,
                                    color = if (isError) scheme.error else scheme.onSurface
                                )
                            } else if (isActive) {
                                Box(
                                    modifier = Modifier
                                        .width(2.dp)
                                        .height(22.dp)
                                        .alpha(cursorAlpha)
                                        .clip(CircleShape)
                                        .background(scheme.primary)
                                )
                            }
                        }
                    }
                }

                // Field asli disembunyikan, hanya menerima input dari keyboard.
                Box(Modifier.size(1.dp).alpha(0f)) { innerTextField() }
            }
        }
    )
}
