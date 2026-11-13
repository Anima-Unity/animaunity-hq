package com.example.animaunity_android_rust.ui.screens

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import com.example.animaunity_android_rust.greet
import com.example.animaunity_android_rust.uniffiEnsureInitialized
import com.example.animaunity_android_rust.core.designsystem.theme.*

@Composable
fun DesignSystemShowcase(
    darkTheme: Boolean,
    onDarkThemeChange: (Boolean) -> Unit
) {
    var sampleText by rememberSaveable { mutableStateOf("") }
    var rustResult by rememberSaveable {
        mutableStateOf("Rust belum dipanggil")
    }

    val colors = MaterialTheme.colorScheme

    Column(
        modifier = Modifier
            .fillMaxSize()
            .background(colors.background)
            .verticalScroll(rememberScrollState())
            .padding(24.dp),
        verticalArrangement = Arrangement.spacedBy(24.dp)
    ) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Column {
                Text(
                    "ANIMA UNITY",
                    style = MaterialTheme.typography.labelLarge,
                    color = colors.primary
                )
                Text(
                    "Design System",
                    style = MaterialTheme.typography.headlineMedium
                )
            }

            Switch(
                checked = darkTheme,
                onCheckedChange = onDarkThemeChange
            )
        }

        Card(
            modifier = Modifier.fillMaxWidth(),
            shape = MaterialTheme.shapes.extraLarge,
            colors = CardDefaults.cardColors(
                containerColor = colors.primaryContainer
            )
        ) {
            Column(
                modifier = Modifier.padding(24.dp),
                verticalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                Text(
                    "Hello, Animal Lover!",
                    style = MaterialTheme.typography.displayMedium,
                    color = colors.onPrimaryContainer
                )
                Text(
                    "A better world for every animal.",
                    style = MaterialTheme.typography.bodyLarge,
                    color = colors.onPrimaryContainer
                )
                Text(
                    "Forest Green · Mint · Playful",
                    style = MaterialTheme.typography.labelMedium,
                    color = colors.onPrimaryContainer
                )
            }
        }

        ShowcaseSection("01 · Typography") {
            Text(
                "Beautiful connections.",
                style = MaterialTheme.typography.displayMedium
            )
            Text(
                "Heading Large",
                style = MaterialTheme.typography.headlineLarge
            )
            Text(
                "Heading Medium",
                style = MaterialTheme.typography.headlineMedium
            )
            Text(
                "Body Large — Inter is our primary interface font.",
                style = MaterialTheme.typography.bodyLarge
            )
            Text(
                "Label Medium · BUTTONS · CAPTIONS",
                style = MaterialTheme.typography.labelMedium
            )
        }

        ShowcaseSection("02 · Buttons") {
            Button(
                onClick = { sampleText = "Primary button selected" },
                modifier = Modifier.fillMaxWidth()
            ) {
                Text("Primary Button")
            }

            OutlinedButton(
                onClick = { sampleText = "Outlined button selected" },
                modifier = Modifier.fillMaxWidth()
            ) {
                Text("Outlined Button")
            }

            TextButton(
                onClick = { sampleText = "Text button selected" }
            ) {
                Text("Text Button")
            }
        }

        ShowcaseSection("03 · Cards") {
            Card(
                modifier = Modifier.fillMaxWidth(),
                shape = MaterialTheme.shapes.large
            ) {
                Column(
                    modifier = Modifier.padding(20.dp),
                    verticalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    Text("Animal Community", style = MaterialTheme.typography.titleLarge)
                    Text(
                        "Connect, care, and make a difference together.",
                        style = MaterialTheme.typography.bodyMedium
                    )
                    Text(
                        "Explore community →",
                        color = colors.primary,
                        style = MaterialTheme.typography.labelLarge
                    )
                }
            }

            ElevatedCard(modifier = Modifier.fillMaxWidth()) {
                Text(
                    "Elevated Card",
                    modifier = Modifier.padding(20.dp),
                    style = MaterialTheme.typography.titleMedium
                )
            }
        }

        ShowcaseSection("04 · Text Fields") {
            OutlinedTextField(
                value = sampleText,
                onValueChange = { sampleText = it },
                modifier = Modifier.fillMaxWidth(),
                label = { Text("Sample input") },
                placeholder = { Text("Type something...") },
                singleLine = true,
                shape = MaterialTheme.shapes.medium
            )
        }

        ShowcaseSection("05 · Status & Chips") {
            Row(
                horizontalArrangement = Arrangement.spacedBy(8.dp),
                verticalAlignment = Alignment.CenterVertically
            ) {
                AssistChip(
                    onClick = { sampleText = "Active status" },
                    label = { Text("Active") }
                )
                AssistChip(
                    onClick = { sampleText = "Verified status" },
                    label = { Text("Verified ✓") }
                )
            }
        }

        ShowcaseSection("06 · Brand Colors") {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                ColorSwatch("Brand", BrandGreen, Modifier.weight(1f))
                ColorSwatch("Forest", ForestGreen, Modifier.weight(1f))
                ColorSwatch("Mint", Mint, Modifier.weight(1f))
                ColorSwatch("Heading", HeadingGreen, Modifier.weight(1f))
            }
        }

        ShowcaseSection("07 · Rust Integration") {
            Text(
                rustResult,
                style = MaterialTheme.typography.bodyMedium
            )
            Button(
                onClick = {
                    rustResult = runCatching {
                        uniffiEnsureInitialized()
                        greet("Anima Unity")
                    }.fold(
                        onSuccess = { it },
                        onFailure = {
                            "Rust error: ${it.message ?: it.javaClass.simpleName}"
                        }
                    )
                },
                modifier = Modifier.fillMaxWidth()
            ) {
                Text("Call Rust")
            }
        }

        Text(
            "ANIMA UNITY · NATIVE ANDROID",
            style = MaterialTheme.typography.labelSmall,
            color = colors.onSurfaceVariant,
            modifier = Modifier.align(Alignment.CenterHorizontally)
        )
    }
}

@Composable
private fun ShowcaseSection(
    title: String,
    content: @Composable ColumnScope.() -> Unit
) {
    Column(verticalArrangement = Arrangement.spacedBy(12.dp)) {
        Text(title, style = MaterialTheme.typography.titleLarge)
        content()
    }
}

@Composable
private fun ColorSwatch(
    label: String,
    color: androidx.compose.ui.graphics.Color,
    modifier: Modifier = Modifier
) {
    Column(
        modifier = modifier,
        verticalArrangement = Arrangement.spacedBy(6.dp)
    ) {
        Box(
            modifier = Modifier
                .fillMaxWidth()
                .height(48.dp)
                .background(color, RoundedCornerShape(12.dp))
        )
        Text(
            label,
            style = MaterialTheme.typography.labelSmall
        )
    }
}
