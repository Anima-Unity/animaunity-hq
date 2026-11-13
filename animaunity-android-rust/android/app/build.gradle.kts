import java.io.File
import org.jetbrains.kotlin.gradle.dsl.JvmTarget

plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
    id("org.jetbrains.kotlin.plugin.compose")
}

fun readEnvValue(file: File, keys: List<String>): String {
    if (!file.exists()) return ""
    val values = mutableMapOf<String, String>()
    file.forEachLine { rawLine ->
        val line = rawLine.trim()
        if (line.isNotEmpty() && !line.startsWith("#") && line.contains("=")) {
            val idx = line.indexOf('=')
            val key = line.substring(0, idx).trim()
            val value = line.substring(idx + 1).trim()
                .removeSurrounding("\"")
                .removeSurrounding("'")
            if (value.isNotEmpty()) {
                values[key] = value
            }
        }
    }
    for (key in keys) {
        values[key]?.let { return it }
    }
    return ""
}

val googleWebClientId = readEnvValue(
    rootProject.file("../../.env"),
    listOf("EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID", "GOOGLE_CLIENT_ID")
).ifEmpty {
    System.getenv("EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID")
        ?: System.getenv("GOOGLE_CLIENT_ID")
        ?: ""
}

android {
    namespace = "com.example.animaunity_android_rust"
    compileSdk = 35

    defaultConfig {
        applicationId = "com.example.animaunity_android_rust"
        minSdk = 26
        targetSdk = 35
        versionCode = 1
        versionName = "0.1.0"

        buildConfigField(
            "String",
            "GOOGLE_WEB_CLIENT_ID",
            "\"${googleWebClientId.replace("\"", "\\\"")}\""
        )
    }

    buildFeatures {
        buildConfig = true
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }

    sourceSets {
        getByName("main") {
            java.srcDir(rootProject.file("../uniffi/kotlin"))
        }
    }

    packaging {
        jniLibs {
            useLegacyPackaging = false
        }
    }
}

kotlin {
    compilerOptions {
        jvmTarget.set(JvmTarget.JVM_17)
    }
}

dependencies {
    implementation(platform("androidx.compose:compose-bom:2025.05.01"))
    implementation("androidx.activity:activity-compose:1.10.1")
    implementation("androidx.core:core-splashscreen:1.0.1")
    implementation("androidx.compose.ui:ui")
    implementation("androidx.compose.ui:ui-tooling-preview")
    implementation("androidx.compose.material3:material3")
    implementation("androidx.credentials:credentials:1.5.0")
    implementation("androidx.credentials:credentials-play-services-auth:1.5.0")
    implementation("com.google.android.libraries.identity.googleid:googleid:1.1.1")
    implementation("net.java.dev.jna:jna:5.17.0@aar")
    implementation("io.coil-kt:coil-compose:2.7.0")
    debugImplementation("androidx.compose.ui:ui-tooling")
}
