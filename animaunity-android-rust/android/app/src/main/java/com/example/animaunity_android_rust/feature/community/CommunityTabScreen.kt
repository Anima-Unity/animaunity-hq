package com.example.animaunity_android_rust.feature.community

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.clickable
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.FilterChip
import androidx.compose.material3.FilterChipDefaults
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import com.example.animaunity_android_rust.CommunityReplyItem
import com.example.animaunity_android_rust.core.designsystem.components.AnimaCard
import com.example.animaunity_android_rust.core.designsystem.components.CommunityStyle
import com.example.animaunity_android_rust.core.designsystem.components.HeaderPill
import com.example.animaunity_android_rust.core.designsystem.components.InitialAvatar
import com.example.animaunity_android_rust.core.designsystem.components.TabHeader
import com.example.animaunity_android_rust.core.designsystem.illustrations.drawIntroHeart
import com.example.animaunity_android_rust.core.designsystem.theme.AccentPink
import com.example.animaunity_android_rust.core.model.PostUi

private val Filters = listOf("Semua", "Kesehatan", "Tips", "Adopsi")
private val PostCategories = listOf("Kesehatan", "Tips", "Adopsi")

@Composable
fun CommunityTabScreen(
    posts: List<PostUi>,
    onNewPost: () -> Unit,
    isSubmitting: Boolean = false,
    errorMessage: String? = null,
    repliesByPostId: Map<String, List<CommunityReplyItem>> = emptyMap(),
    onCreatePost: ((title: String, body: String, tag: String, onDone: () -> Unit) -> Unit)? = null,
    onToggleUpvote: (String) -> Unit = {},
    onLoadReplies: (String) -> Unit = {},
    onCreateReply: (postId: String, body: String, onDone: () -> Unit) -> Unit = { _, _, _ -> }
) {
    val scheme = MaterialTheme.colorScheme
    var filter by rememberSaveable { mutableStateOf(Filters.first()) }
    var showNewPostDialog by rememberSaveable { mutableStateOf(false) }
    var activeReplyPostId by rememberSaveable { mutableStateOf<String?>(null) }

    val visible = remember(posts, filter) {
        if (filter == Filters.first()) posts else posts.filter { it.tag.equals(filter, ignoreCase = true) }
    }

    Column(Modifier.fillMaxSize()) {
        TabHeader(
            title = "Komunitas",
            subtitle = "Berbagi, belajar, dan saling bantu",
            style = CommunityStyle,
            trailing = {
                HeaderPill(
                    label = "+ Tulis",
                    onClick = {
                        if (onCreatePost != null) {
                            showNewPostDialog = true
                        } else {
                            onNewPost()
                        }
                    }
                )
            }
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
                    PostCard(
                        post = post,
                        onUpvote = { onToggleUpvote(post.id) },
                        onOpenReplies = { activeReplyPostId = post.id },
                        modifier = Modifier.padding(horizontal = 24.dp)
                    )
                }
            }
        }
    }

    if (showNewPostDialog && onCreatePost != null) {
        var title by rememberSaveable { mutableStateOf("") }
        var body by rememberSaveable { mutableStateOf("") }
        var selectedTag by rememberSaveable { mutableStateOf(PostCategories.first()) }

        AlertDialog(
            onDismissRequest = { if (!isSubmitting) showNewPostDialog = false },
            title = { Text("Tulis Diskusi Baru") },
            text = {
                Column(verticalArrangement = Arrangement.spacedBy(10.dp)) {
                    Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                        PostCategories.forEach { tag ->
                            FilterChip(
                                selected = selectedTag == tag,
                                onClick = { selectedTag = tag },
                                label = { Text(tag) }
                            )
                        }
                    }
                    OutlinedTextField(
                        value = title,
                        onValueChange = { title = it },
                        label = { Text("Judul") },
                        singleLine = true,
                        modifier = Modifier.fillMaxWidth()
                    )
                    OutlinedTextField(
                        value = body,
                        onValueChange = { body = it },
                        label = { Text("Isi diskusi") },
                        minLines = 3,
                        modifier = Modifier.fillMaxWidth()
                    )
                    if (!errorMessage.isNullOrBlank()) {
                        Text(
                            text = errorMessage,
                            style = MaterialTheme.typography.bodySmall,
                            color = scheme.error
                        )
                    }
                }
            },
            confirmButton = {
                TextButton(
                    enabled = !isSubmitting && title.isNotBlank() && body.isNotBlank(),
                    onClick = {
                        onCreatePost(title, body, selectedTag) {
                            showNewPostDialog = false
                            onNewPost()
                        }
                    }
                ) {
                    Text(if (isSubmitting) "Mengirim..." else "Terbitkan")
                }
            },
            dismissButton = {
                TextButton(
                    enabled = !isSubmitting,
                    onClick = { showNewPostDialog = false }
                ) {
                    Text("Batal")
                }
            }
        )
    }

    val targetPost = posts.firstOrNull { it.id == activeReplyPostId }
    if (targetPost != null) {
        LaunchedEffect(targetPost.id) {
            onLoadReplies(targetPost.id)
        }
        var replyText by rememberSaveable(targetPost.id) { mutableStateOf("") }
        val replies = repliesByPostId[targetPost.id].orEmpty()

        AlertDialog(
            onDismissRequest = { activeReplyPostId = null },
            title = { Text("Komentar (${replies.size.coerceAtLeast(targetPost.comments)})") },
            text = {
                Column(verticalArrangement = Arrangement.spacedBy(10.dp)) {
                    Column(
                        modifier = Modifier.heightIn(max = 220.dp),
                        verticalArrangement = Arrangement.spacedBy(8.dp)
                    ) {
                        if (replies.isEmpty()) {
                            Text(
                                text = "Belum ada komentar. Jadilah yang pertama membalas!",
                                style = MaterialTheme.typography.bodySmall,
                                color = scheme.onSurfaceVariant
                            )
                        } else {
                            replies.forEachIndexed { idx, reply ->
                                if (idx > 0) HorizontalDivider()
                                Column(verticalArrangement = Arrangement.spacedBy(2.dp)) {
                                    Text(
                                        text = reply.author.name,
                                        style = MaterialTheme.typography.labelMedium,
                                        fontWeight = FontWeight.Bold
                                    )
                                    Text(
                                        text = reply.body,
                                        style = MaterialTheme.typography.bodySmall
                                    )
                                }
                            }
                        }
                    }
                    OutlinedTextField(
                        value = replyText,
                        onValueChange = { replyText = it },
                        placeholder = { Text("Tulis balasan...") },
                        singleLine = true,
                        modifier = Modifier.fillMaxWidth()
                    )
                }
            },
            confirmButton = {
                TextButton(
                    enabled = !isSubmitting && replyText.isNotBlank(),
                    onClick = {
                        onCreateReply(targetPost.id, replyText) {
                            replyText = ""
                        }
                    }
                ) {
                    Text("Kirim")
                }
            },
            dismissButton = {
                TextButton(onClick = { activeReplyPostId = null }) {
                    Text("Tutup")
                }
            }
        )
    }
}

@Composable
internal fun PostCard(
    post: PostUi,
    modifier: Modifier = Modifier,
    onUpvote: () -> Unit = {},
    onOpenReplies: () -> Unit = {}
) {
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
                Row(
                    modifier = Modifier.clickable(role = Role.Button, onClick = onUpvote),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Canvas(Modifier.size(16.dp)) {
                        drawIntroHeart(size.width / 2f, size.height / 2f, size.minDimension, AccentPink)
                    }
                    Spacer(Modifier.width(6.dp))
                    Text(
                        text = "${post.likes}",
                        style = MaterialTheme.typography.labelMedium,
                        color = scheme.onSurface
                    )
                }
                Spacer(Modifier.width(16.dp))
                Text(
                    text = "${post.comments} komentar",
                    style = MaterialTheme.typography.labelMedium,
                    color = scheme.onSurfaceVariant,
                    modifier = Modifier.clickable(role = Role.Button, onClick = onOpenReplies)
                )
            }
        }
    }
}
