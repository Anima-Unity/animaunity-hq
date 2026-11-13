package com.example.animaunity_android_rust.ui.screens.home

import androidx.compose.ui.graphics.Color
import com.example.animaunity_android_rust.core.designsystem.theme.AccentLavender
import com.example.animaunity_android_rust.core.designsystem.theme.AccentPink
import com.example.animaunity_android_rust.core.designsystem.theme.AccentYellow

internal data class PetUi(
    val id: String,
    val name: String,
    val kind: String,
    val breed: String,
    val age: String,
    val accent: Color
)

internal data class PostUi(
    val id: String,
    val author: String,
    val time: String,
    val tag: String,
    val body: String,
    val likes: Int,
    val comments: Int
)

// TODO: ganti dengan data dari Rust core (UniFFI). Sementara data contoh supaya UI bisa dinilai.
internal val SamplePets = listOf(
    PetUi("AU-0001", "Mochi", "Kucing", "Domestik", "2 tahun", AccentYellow),
    PetUi("AU-0002", "Bruno", "Anjing", "Golden Retriever", "4 tahun", AccentPink),
    PetUi("AU-0003", "Kiko", "Kelinci", "Holland Lop", "8 bulan", AccentLavender)
)

internal val SamplePosts = listOf(
    PostUi(
        id = "p1",
        author = "Dita Pramesti",
        time = "2 jam lalu",
        tag = "Kesehatan",
        body = "Kucingku kurang nafsu makan sejak kemarin. Ada yang pernah mengalami hal serupa? Sebaiknya langsung ke dokter hewan atau diamati dulu?",
        likes = 18,
        comments = 7
    ),
    PostUi(
        id = "p2",
        author = "Raka Wijaya",
        time = "5 jam lalu",
        tag = "Tips",
        body = "Biasakan menyikat gigi anjing 3 kali seminggu sejak kecil. Awalnya susah, tapi lama-lama mereka terbiasa dan napasnya jauh lebih segar.",
        likes = 42,
        comments = 11
    ),
    PostUi(
        id = "p3",
        author = "Sari Lestari",
        time = "Kemarin",
        tag = "Adopsi",
        body = "Ada 3 anak kucing sehat yang butuh rumah baru, sudah vaksin pertama. Hubungi aku kalau berminat ya!",
        likes = 64,
        comments = 23
    )
)
