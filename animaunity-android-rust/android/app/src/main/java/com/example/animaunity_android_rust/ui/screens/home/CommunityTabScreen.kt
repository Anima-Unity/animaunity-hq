package com.example.animaunity_android_rust.ui.screens.home

import com.example.animaunity_android_rust.app.model.*
import com.example.animaunity_android_rust.core.designsystem.illustrations.*

import com.example.animaunity_android_rust.core.designsystem.components.*

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.material3.FilterChip
import androidx.compose.material3.FilterChipDefaults
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import com.example.animaunity_android_rust.core.designsystem.components.AnimaCard
import com.example.animaunity_android_rust.core.designsystem.illustrations.drawIntroHeart
import com.example.animaunity_android_rust.core.designsystem.theme.AccentPink

private val Filters = listOf("Semua", "Kesehatan", "Tips", "Adopsi")

@Composable
internal fun CommunityTabScreen(
    posts: List<PostUi>,
    onNewPost: () -> Unit
) {
    val scheme = MaterialTheme.colorScheme
    var filter by rememberSaveable { mutableStateOf(Filters.first()) }
    val visible = remember(posts, filter) {
        if (filter == Filters.first()) posts else posts.filter { it.tag == filter }
    }

    Column(Modifier.fillMaxSize()) {
        TabHeader(
            title = "Komunitas",
            subtitle = "Berbagi, belajar, dan saling bantu",
            style = CommunityStyle,
            trailing = { HeaderPill(label = "+ Tulis", onClick = onNewPost) }
        )

        LazyColumn(
            modifier = Modifier.weight(1f),
            contentPadding = PaddingValues(top = 16.dp, bottom = 24.dp),
            verticalArrangement = Arrangement.spacedBy(12.dp)
        ) {
            item {
                Row(
                    modifier = Modifier
                        .horizontalScroll(rememberScrollState())
                        .padding(horizontal = 24.dp),
                    horizontalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    Filters.forEach { label ->
                        FilterChip(
                            selected = filter == label,
                            onClick = { filter = label },
                            label = { Text(label) },
                            shape = CircleShape,
                            colors = FilterChipDefaults.filterChipColors(
                                selectedContainerColor = scheme.primary,
                                selectedLabelColor = scheme.onPrimary
                            )
                        )
                    }
                }
            }

            if (visible.isEmpty()) {
                item {
                    Text(
                        text = "Belum ada postingan di topik ini.",
                        style = MaterialTheme.typography.bodyMedium,
                        color = scheme.onSurfaceVariant,
                        modifier = Modifier.padding(horizontal = 24.dp, vertical = 16.dp)
                    )
                }
            } else {
                items(visible, key = { it.id }) { post ->
                    PostCard(post = post, modifier = Modifier.padding(horizontal = 24.dp))
                }
            }
        }
    }
}

@Composable
internal fun PostCard(post: PostUi, modifier: Modifier = Modifier) {
    val scheme = MaterialTheme.colorScheme

    AnimaCard(modifier = modifier.fillMaxWidth()) {
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .padding(16.dp),
            verticalArrangement = Arrangement.spacedBy(12.dp)
        ) {
            Row(
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(12.dp)
            ) {
                InitialAvatar(name = post.author, diameter = 40.dp)
                Column {
                    Text(
                        text = post.author,
                        style = MaterialTheme.typography.titleSmall,
                        color = scheme.onSurface
                    )
                    Text(
                        text = "${post.time} · ${post.tag}",
                        style = MaterialTheme.typography.bodySmall,
                        color = scheme.onSurfaceVariant
                    )
                }
            }

            Text(
                text = post.body,
                style = MaterialTheme.typography.bodyMedium,
                color = scheme.onSurface
            )

            Row(verticalAlignment = Alignment.CenterVertically) {
                Canvas(Modifier.size(16.dp)) {
                    drawIntroHeart(size.width / 2f, size.height / 2f, size.minDimension, AccentPink)
                }
                Spacer(Modifier.width(6.dp))
                Text(
                    text = "${post.likes}",
                    style = MaterialTheme.typography.labelMedium,
                    color = scheme.onSurface
                )
                Spacer(Modifier.width(16.dp))
                Text(
                    text = "${post.comments} komentar",
                    style = MaterialTheme.typography.labelMedium,
                    color = scheme.onSurfaceVariant
                )
            }
        }
    }
}
