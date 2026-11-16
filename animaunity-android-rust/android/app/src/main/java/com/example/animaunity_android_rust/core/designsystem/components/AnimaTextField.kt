package com.example.animaunity_android_rust.core.designsystem.components

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.text.KeyboardActions
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.OutlinedTextFieldDefaults
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.focus.FocusDirection
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.StrokeJoin
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.platform.LocalFocusManager
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.text.input.KeyboardCapitalization
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.text.input.PasswordVisualTransformation
import androidx.compose.ui.text.input.VisualTransformation
import androidx.compose.ui.unit.dp
import com.example.animaunity_android_rust.core.designsystem.theme.SuccessGreen

/** Field dengan label di atas, sudut membulat, pesan error/hint, dan toggle lihat kata sandi. */
@Composable
fun AnimaTextField(
    value: String,
    onValueChange: (String) -> Unit,
    label: String,
    modifier: Modifier = Modifier,
    placeholder: String? = null,
    hint: String? = null,
    error: String? = null,
    keyboardType: KeyboardType = KeyboardType.Text,
    capitalization: KeyboardCapitalization = KeyboardCapitalization.None,
    imeAction: ImeAction = ImeAction.Next,
    onImeAction: () -> Unit = {},
    isPassword: Boolean = false,
    enabled: Boolean = true,
    success: Boolean = false
) {
    val scheme = MaterialTheme.colorScheme
    val focusManager = LocalFocusManager.current
    var revealed by rememberSaveable { mutableStateOf(false) }
    val masked = isPassword && !revealed

    Column(
        modifier = modifier.fillMaxWidth(),
        verticalArrangement = Arrangement.spacedBy(8.dp)
    ) {
        Text(
            text = label,
            style = MaterialTheme.typography.labelLarge,
            color = scheme.onSurface
        )

        OutlinedTextField(
            value = value,
            onValueChange = onValueChange,
            modifier = Modifier.fillMaxWidth(),
            enabled = enabled,
            singleLine = true,
            isError = error != null,
            shape = MaterialTheme.shapes.medium,
            textStyle = MaterialTheme.typography.bodyLarge,
            placeholder = if (placeholder != null) { { Text(placeholder) } } else null,
            trailingIcon = if (isPassword) {
                {
                    IconButton(
                        onClick = { revealed = !revealed },
                        modifier = Modifier.semantics {
                            contentDescription =
                                if (revealed) "Sembunyikan kata sandi" else "Tampilkan kata sandi"
                        }
                    ) {
                        EyeIcon(open = revealed, tint = scheme.onSurfaceVariant)
                    }
                }
            } else if (success && error == null) {
                { CheckIcon(tint = SuccessGreen) }
            } else null,
            visualTransformation = if (masked) PasswordVisualTransformation() else VisualTransformation.None,
            keyboardOptions = KeyboardOptions(
                capitalization = capitalization,
                keyboardType = if (isPassword) KeyboardType.Password else keyboardType,
                imeAction = imeAction
            ),
            keyboardActions = KeyboardActions(
                onNext = { focusManager.moveFocus(FocusDirection.Down) },
                onDone = {
                    focusManager.clearFocus()
                    onImeAction()
                }
            ),
            colors = OutlinedTextFieldDefaults.colors(
                focusedContainerColor = scheme.background,
                unfocusedContainerColor = scheme.background,
                errorContainerColor = scheme.background,
                disabledContainerColor = scheme.background,
                focusedBorderColor = scheme.primary,
                unfocusedBorderColor = if (success) SuccessGreen else scheme.outline,
                errorBorderColor = scheme.error,
                focusedTextColor = scheme.onSurface,
                unfocusedTextColor = scheme.onSurface,
                cursorColor = scheme.primary
            )
        )

        when {
            error != null -> Text(error, style = MaterialTheme.typography.bodySmall, color = scheme.error)
            hint != null -> Text(hint, style = MaterialTheme.typography.bodySmall, color = scheme.onSurfaceVariant)
        }
    }
}

@Composable
private fun EyeIcon(open: Boolean, tint: Color) {
    Canvas(Modifier.size(22.dp)) {
        val w = size.width
        val h = size.height
        val sw = 1.8.dp.toPx()
        val eye = Path().apply {
            moveTo(w * 0.04f, h * 0.5f)
            quadraticBezierTo(w * 0.5f, h * -0.12f, w * 0.96f, h * 0.5f)
            quadraticBezierTo(w * 0.5f, h * 1.12f, w * 0.04f, h * 0.5f)
            close()
        }
        drawPath(eye, tint, style = Stroke(width = sw, cap = StrokeCap.Round, join = StrokeJoin.Round))
        drawCircle(tint, radius = w * 0.14f, center = center)
        if (!open) {
            drawLine(tint, Offset(w * 0.14f, h * 0.88f), Offset(w * 0.86f, h * 0.12f), strokeWidth = sw, cap = StrokeCap.Round)
        }
    }
}

@Composable
private fun CheckIcon(tint: Color) {
    Canvas(Modifier.size(20.dp)) {
        val w = size.width
        val h = size.height
        val check = Path().apply {
            moveTo(w * 0.16f, h * 0.54f)
            lineTo(w * 0.42f, h * 0.78f)
            lineTo(w * 0.86f, h * 0.24f)
        }
        drawPath(check, tint, style = Stroke(width = 2.dp.toPx(), cap = StrokeCap.Round, join = StrokeJoin.Round))
    }
}
