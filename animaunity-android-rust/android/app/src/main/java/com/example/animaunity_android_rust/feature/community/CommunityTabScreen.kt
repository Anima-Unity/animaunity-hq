package com.example.animaunity_android_rust.feature.community

import androidx.activity.compose.BackHandler
import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.imePadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.rememberLazyListState
import androidx.compose.runtime.derivedStateOf
import com.example.animaunity_android_rust.core.designsystem.illustrations.GroovyBackdropStyle
import com.example.animaunity_android_rust.core.designsystem.illustrations.RetroGroovyCompactBackground
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateMapOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.ui.window.Dialog
import androidx.compose.ui.window.DialogProperties
import com.example.animaunity_android_rust.CommunityReplyItem
import com.example.animaunity_android_rust.core.designsystem.components.AnimaCard
import com.example.animaunity_android_rust.core.designsystem.components.AnimaCardVariant
import com.example.animaunity_android_rust.core.designsystem.components.UserAvatar
import com.example.animaunity_android_rust.core.designsystem.components.UiSymbol
import com.example.animaunity_android_rust.core.designsystem.components.VectorSymbol
import com.example.animaunity_android_rust.core.designsystem.theme.AnimaTheme
import com.example.animaunity_android_rust.core.designsystem.theme.WarningAmber
import com.example.animaunity_android_rust.core.model.PostUi
import com.example.animaunity_android_rust.feature.community.components.CommunityFilterRow
import com.example.animaunity_android_rust.feature.community.components.CommunityHero
import com.example.animaunity_android_rust.feature.community.components.CommunityPostCard
import com.example.animaunity_android_rust.feature.community.components.CommunityShareComposerBar

private val Filters = listOf("Semua", "Announcement", "Tips", "Kesehatan", "Urgent SOS", "Adopsi")
private val PostCategories = listOf("Kesehatan", "Tips", "Urgent SOS", "Adopsi")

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
    onCreateReply: (postId: String, body: String, onDone: () -> Unit) -> Unit = { _, _, _ -> },
    userName: String = "Sobat Anima",
    userAvatarUrl: String? = null,
    onDetailVisibilityChange: (Boolean) -> Unit = {}
) {
    val scheme = MaterialTheme.colorScheme
    var filter by rememberSaveable { mutableStateOf(Filters.first()) }
    var showNewPostModal by rememberSaveable { mutableStateOf(false) }
    var showGuidelinesDialog by rememberSaveable { mutableStateOf(false) }
    var activeThreadPostId by rememberSaveable { mutableStateOf<String?>(null) }

    val localBookmarks = remember { mutableStateMapOf<String, Boolean>() }

    val enrichedPosts = remember(posts, localBookmarks.toMap()) {
        posts.map { post ->
            val bookmarked = localBookmarks[post.id] ?: post.isBookmarkedByMe
            post.copy(isBookmarkedByMe = bookmarked)
        }
    }

    val pinnedPosts = remember(enrichedPosts, filter) {
        if (filter == Filters.first()) enrichedPosts.filter { it.isPinned } else emptyList()
    }

    val visiblePosts = remember(enrichedPosts, filter) {
        if (filter == Filters.first()) {
            enrichedPosts.filterNot { it.isPinned }
        } else {
            enrichedPosts.filter { it.tag.equals(filter, ignoreCase = true) }
        }
    }

    val activeThreadPost = enrichedPosts.firstOrNull { it.id == activeThreadPostId }
    LaunchedEffect(activeThreadPost != null) {
        onDetailVisibilityChange(activeThreadPost != null)
    }
    if (activeThreadPost != null) {
        BackHandler { activeThreadPostId = null }
        LaunchedEffect(activeThreadPost.id) {
            onLoadReplies(activeThreadPost.id)
        }
        RetroGroovyCompactBackground(
            style = GroovyBackdropStyle.ContentSubtle,
            modifier = Modifier.fillMaxSize()
        ) {
            ThreadDetailScreen(
                post = activeThreadPost,
                replies = repliesByPostId[activeThreadPost.id].orEmpty(),
                isSubmitting = isSubmitting,
                onBack = { activeThreadPostId = null },
                onUpvote = { onToggleUpvote(activeThreadPost.id) },
                onToggleBookmark = {
                    localBookmarks[activeThreadPost.id] = !activeThreadPost.isBookmarkedByMe
                },
                onSendReply = { replyBody, onDone ->
                    onCreateReply(activeThreadPost.id, replyBody, onDone)
                }
            )
        }
        return
    }

    val listState = rememberLazyListState()
    val collapseFraction by remember {
        derivedStateOf {
            if (listState.firstVisibleItemIndex > 0) 1f
            else (listState.firstVisibleItemScrollOffset / 180f).coerceIn(0f, 1f)
        }
    }

    RetroGroovyCompactBackground(
        style = GroovyBackdropStyle.ContentSubtle,
        modifier = Modifier.fillMaxSize()
    ) {
        Column(modifier = Modifier.fillMaxSize()) {
            CommunityHero(
                collapseFraction = collapseFraction,
                onWriteClick = {
                    if (onCreatePost != null) {
                        showNewPostModal = true
                    } else {
                        onNewPost()
                    }
                },
                onGuidelinesClick = { showGuidelinesDialog = true }
            )

            LazyColumn(
                state = listState,
                modifier = Modifier
                    .weight(1f)
                    .fillMaxWidth()
                    .background(Color.Transparent),
                contentPadding = PaddingValues(top = 12.dp, bottom = 96.dp),
                verticalArrangement = Arrangement.spacedBy(12.dp)
            ) {

        item {
            CommunityFilterRow(
                filters = Filters,
                selectedFilter = filter,
                onSelectFilter = { filter = it },
                modifier = Modifier.padding(top = 2.dp)
            )
        }

        item {
            CommunityShareComposerBar(
                userName = userName,
                avatarUrl = userAvatarUrl,
                onClick = {
                    if (onCreatePost != null) {
                        showNewPostModal = true
                    } else {
                        onNewPost()
                    }
                }
            )
        }

            if (pinnedPosts.isNotEmpty()) {
                item {
                    Row(
                        modifier = Modifier.padding(horizontal = 16.dp),
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.spacedBy(6.dp)
                    ) {
                        VectorSymbol(
                            symbol = UiSymbol.Pin,
                            tint = WarningAmber,
                            size = 14.dp
                        )
                        Text(
                            text = "Pinned Announcements",
                            fontSize = 15.sp,
                            fontWeight = FontWeight.Bold,
                            color = scheme.onBackground
                        )
                    }
                }

                items(pinnedPosts, key = { "pinned_${it.id}" }) { post ->
                    CommunityPostCard(
                        post = post,
                        onUpvote = { onToggleUpvote(post.id) },
                        onOpenReplies = { activeThreadPostId = post.id },
                        onToggleBookmark = {
                            localBookmarks[post.id] = !post.isBookmarkedByMe
                        },
                        modifier = Modifier.padding(horizontal = 16.dp)
                    )
                }
            }

            item {
                Row(
                    modifier = Modifier.padding(horizontal = 20.dp, vertical = 2.dp),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(6.dp)
                ) {
                    VectorSymbol(
                        symbol = UiSymbol.Comment,
                        tint = scheme.primary,
                        size = 14.dp
                    )
                    Text(
                        text = "Recent Discussions",
                        fontSize = 15.sp,
                        fontWeight = FontWeight.Bold,
                        color = scheme.onBackground
                    )
                }
            }

            if (visiblePosts.isEmpty()) {
                item {
                    AnimaCard(
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(horizontal = 20.dp)
                    ) {
                        Column(
                            modifier = Modifier
                                .fillMaxWidth()
                                .padding(20.dp),
                            horizontalAlignment = Alignment.CenterHorizontally,
                            verticalArrangement = Arrangement.spacedBy(6.dp)
                        ) {
                            Text(
                                text = "Belum ada topik di kategori ini",
                                fontSize = 14.sp,
                                fontWeight = FontWeight.Bold,
                                color = scheme.onSurface
                            )
                            Text(
                                text = "Jadilah yang pertama memulai diskusi untuk membantu komunitas.",
                                fontSize = 12.5.sp,
                                color = scheme.onSurfaceVariant
                            )
                        }
                    }
                }
            } else {
                items(visiblePosts, key = { it.id }) { post ->
                    CommunityPostCard(
                        post = post,
                        onUpvote = { onToggleUpvote(post.id) },
                        onOpenReplies = { activeThreadPostId = post.id },
                        onToggleBookmark = {
                            localBookmarks[post.id] = !post.isBookmarkedByMe
                        },
                        modifier = Modifier.padding(horizontal = 16.dp)
                    )
                }
            }
        }
        }
    }

    // ── Modal: Buat Diskusi Baru (porting community/create.tsx) ──
    if (showNewPostModal && onCreatePost != null) {
        CreateDiscussionDialog(
            userName = userName,
            userAvatarUrl = userAvatarUrl,
            isSubmitting = isSubmitting,
            errorMessage = errorMessage,
            onDismiss = { if (!isSubmitting) showNewPostModal = false },
            onPublish = { title, body, category ->
                onCreatePost(title, body, category) {
                    showNewPostModal = false
                    onNewPost()
                }
            }
        )
    }

    // ── Dialog: Pedoman Komunitas ──
    if (showGuidelinesDialog) {
        AlertDialog(
            onDismissRequest = { showGuidelinesDialog = false },
            title = { Text("Pedoman Komunitas Unity Hub") },
            text = {
                Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                    Text("1. Saling menghormati sesama pemilik hewan, relawan rescue, dan dokter hewan.")
                    Text("2. Gunakan tag Urgent SOS hanya untuk kasus darurat medis atau hewan hilang.")
                    Text("3. Saran kesehatan di forum bersifat edukatif dan tidak menggantikan pemeriksaan dokter hewan.")
                }
            },
            confirmButton = {
                TextButton(onClick = { showGuidelinesDialog = false }) {
                    Text("Mengerti")
                }
            }
        )
    }
}

@Composable
private fun CreateDiscussionDialog(
    userName: String,
    userAvatarUrl: String?,
    isSubmitting: Boolean,
    errorMessage: String?,
    onDismiss: () -> Unit,
    onPublish: (title: String, body: String, category: String) -> Unit
) {
    val scheme = MaterialTheme.colorScheme
    val extended = AnimaTheme.colors
    var title by rememberSaveable { mutableStateOf("") }
    var body by rememberSaveable { mutableStateOf("") }
    var selectedCategory by rememberSaveable { mutableStateOf(PostCategories.first()) }
    val isFormValid = title.trim().length >= 4 && body.trim().length >= 8

    Dialog(
        onDismissRequest = onDismiss,
        properties = DialogProperties(
            usePlatformDefaultWidth = false,
            decorFitsSystemWindows = true
        )
    ) {
        Surface(
            modifier = Modifier.fillMaxSize(),
            color = scheme.background
        ) {
            Column(
                modifier = Modifier
                    .fillMaxSize()
                    .imePadding()
            ) {
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(horizontal = 16.dp, vertical = 12.dp),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Row(
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.spacedBy(10.dp)
                    ) {
                        Box(
                            modifier = Modifier
                                .size(38.dp)
                                .clip(CircleShape)
                                .background(extended.surfaceElevated)
                                .border(1.dp, scheme.outline.copy(alpha = 0.55f), CircleShape)
                                .clickable(enabled = !isSubmitting, onClick = onDismiss),
                            contentAlignment = Alignment.Center
                        ) {
                            VectorSymbol(UiSymbol.ChevronLeft, scheme.onBackground, size = 18.dp)
                        }
                        Column {
                            Text(
                                text = "Tulis Diskusi",
                                fontSize = 17.sp,
                                fontWeight = FontWeight.Bold,
                                color = scheme.onBackground
                            )
                            Text(
                                text = "Posting sebagai $userName",
                                fontSize = 11.5.sp,
                                color = scheme.onSurfaceVariant
                            )
                        }
                    }

                    Surface(
                        onClick = {
                            if (isFormValid && !isSubmitting) {
                                onPublish(title.trim(), body.trim(), selectedCategory)
                            }
                        },
                        enabled = isFormValid && !isSubmitting,
                        shape = CircleShape,
                        color = if (isFormValid) scheme.primary else scheme.outline.copy(alpha = 0.4f)
                    ) {
                        Text(
                            text = if (isSubmitting) "Mengirim..." else "Terbitkan",
                            fontSize = 13.sp,
                            fontWeight = FontWeight.Bold,
                            color = if (isFormValid) Color.White else scheme.onSurfaceVariant,
                            modifier = Modifier.padding(horizontal = 18.dp, vertical = 9.dp)
                        )
                    }
                }

                HorizontalDivider(color = scheme.outline.copy(alpha = 0.45f))

                Column(
                    modifier = Modifier
                        .weight(1f)
                        .verticalScroll(rememberScrollState())
                        .padding(horizontal = 16.dp, vertical = 16.dp),
                    verticalArrangement = Arrangement.spacedBy(14.dp)
                ) {
                    Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                        Text(
                            text = "TOPIK DISKUSI",
                            fontSize = 11.sp,
                            fontWeight = FontWeight.Bold,
                            letterSpacing = 0.6.sp,
                            color = scheme.onSurfaceVariant,
                            modifier = Modifier.padding(horizontal = 4.dp)
                        )
                        androidx.compose.foundation.lazy.LazyRow(
                            horizontalArrangement = Arrangement.spacedBy(8.dp),
                            contentPadding = PaddingValues(horizontal = 2.dp)
                        ) {
                            items(PostCategories) { cat ->
                                val selected = selectedCategory == cat
                                Surface(
                                    onClick = { selectedCategory = cat },
                                    shape = CircleShape,
                                    color = if (selected) scheme.primary else extended.surfaceElevated,
                                    border = BorderStroke(
                                        1.dp,
                                        if (selected) scheme.primary else scheme.outline.copy(alpha = 0.65f)
                                    )
                                ) {
                                    Text(
                                        text = cat,
                                        fontSize = 12.5.sp,
                                        fontWeight = FontWeight.SemiBold,
                                        color = if (selected) Color.White else scheme.onSurface,
                                        modifier = Modifier.padding(horizontal = 15.dp, vertical = 8.dp)
                                    )
                                }
                            }
                        }
                    }

                    AnimaCard(modifier = Modifier.fillMaxWidth()) {
                        Column(
                            modifier = Modifier
                                .fillMaxWidth()
                                .padding(16.dp),
                            verticalArrangement = Arrangement.spacedBy(12.dp)
                        ) {
                            Row(
                                verticalAlignment = Alignment.CenterVertically,
                                horizontalArrangement = Arrangement.spacedBy(10.dp)
                            ) {
                                UserAvatar(name = userName, avatarUrl = userAvatarUrl, diameter = 36.dp)
                                Column(modifier = Modifier.weight(1f)) {
                                    Text(
                                        text = userName,
                                        fontSize = 13.5.sp,
                                        fontWeight = FontWeight.Bold,
                                        color = scheme.onSurface
                                    )
                                    Text(
                                        text = "Kategori: #$selectedCategory",
                                        fontSize = 11.sp,
                                        fontWeight = FontWeight.Medium,
                                        color = scheme.primary
                                    )
                                }
                                Text(
                                    text = "${title.length}/100",
                                    fontSize = 11.sp,
                                    color = scheme.onSurfaceVariant
                                )
                            }

                            OutlinedTextField(
                                value = title,
                                onValueChange = { if (it.length <= 100) title = it },
                                placeholder = { Text("Judul diskusi (min. 4 karakter)...") },
                                singleLine = true,
                                shape = RoundedCornerShape(14.dp),
                                modifier = Modifier.fillMaxWidth()
                            )

                            OutlinedTextField(
                                value = body,
                                onValueChange = { body = it },
                                placeholder = {
                                    Text("Tulis detail pertanyaan, pengalaman, atau info darurat hewanmu di sini...")
                                },
                                minLines = 6,
                                maxLines = 12,
                                shape = RoundedCornerShape(14.dp),
                                modifier = Modifier.fillMaxWidth()
                            )
                        }
                    }

                    if (!errorMessage.isNullOrBlank()) {
                        Text(
                            text = errorMessage,
                            fontSize = 12.5.sp,
                            color = scheme.error,
                            modifier = Modifier.padding(horizontal = 4.dp)
                        )
                    }
                }
            }
        }
    }
}

@Composable
private fun ThreadDetailScreen(
    post: PostUi,
    replies: List<CommunityReplyItem>,
    isSubmitting: Boolean,
    onBack: () -> Unit,
    onUpvote: () -> Unit,
    onToggleBookmark: () -> Unit,
    onSendReply: (String, () -> Unit) -> Unit
) {
    val scheme = MaterialTheme.colorScheme
    val extended = AnimaTheme.colors
    var replyText by rememberSaveable(post.id) { mutableStateOf("") }
    val totalReplies = replies.size.coerceAtLeast(post.comments)

    Column(
        modifier = Modifier
            .fillMaxSize()
            .imePadding()
    ) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .background(extended.surfaceElevated.copy(alpha = 0.94f))
                .statusBarsPadding()
                .padding(horizontal = 16.dp, vertical = 10.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(12.dp)
        ) {
            Box(
                modifier = Modifier
                    .size(38.dp)
                    .clip(CircleShape)
                    .background(scheme.background)
                    .border(1.dp, scheme.outline.copy(alpha = 0.55f), CircleShape)
                    .clickable(onClickLabel = "Kembali", role = Role.Button, onClick = onBack),
                contentAlignment = Alignment.Center
            ) {
                VectorSymbol(UiSymbol.ChevronLeft, scheme.onBackground, size = 18.dp)
            }
            Column(modifier = Modifier.weight(1f)) {
                Text(
                    text = "Detail Diskusi",
                    fontSize = 17.sp,
                    fontWeight = FontWeight.Bold,
                    color = scheme.onBackground
                )
                Text(
                    text = "#${post.tag} • $totalReplies balasan",
                    fontSize = 11.5.sp,
                    color = scheme.onSurfaceVariant
                )
            }
        }

        HorizontalDivider(color = scheme.outline.copy(alpha = 0.45f))

        LazyColumn(
            modifier = Modifier.weight(1f),
            contentPadding = PaddingValues(horizontal = 16.dp, vertical = 14.dp),
            verticalArrangement = Arrangement.spacedBy(12.dp)
        ) {
            item {
                CommunityPostCard(
                    post = post.copy(comments = totalReplies),
                    onUpvote = onUpvote,
                    onOpenReplies = {},
                    onToggleBookmark = onToggleBookmark,
                    isDetail = true
                )
            }

            item {
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(horizontal = 4.dp, vertical = 2.dp),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.SpaceBetween
                ) {
                    Text(
                        text = "Komentar ($totalReplies)",
                        fontSize = 14.sp,
                        fontWeight = FontWeight.Bold,
                        color = scheme.onBackground
                    )
                    Text(
                        text = "Terbaru",
                        fontSize = 11.5.sp,
                        color = scheme.onSurfaceVariant
                    )
                }
            }

            if (replies.isEmpty()) {
                item {
                    AnimaCard(modifier = Modifier.fillMaxWidth()) {
                        Column(
                            modifier = Modifier
                                .fillMaxWidth()
                                .padding(20.dp),
                            horizontalAlignment = Alignment.CenterHorizontally,
                            verticalArrangement = Arrangement.spacedBy(4.dp)
                        ) {
                            Text(
                                text = "Belum ada balasan",
                                fontSize = 13.5.sp,
                                fontWeight = FontWeight.Bold,
                                color = scheme.onSurface
                            )
                            Text(
                                text = "Jadilah yang pertama memberikan tanggapan untuk diskusi ini.",
                                fontSize = 12.sp,
                                color = scheme.onSurfaceVariant
                            )
                        }
                    }
                }
            } else {
                items(replies, key = { it.id }) { reply ->
                    AnimaCard(modifier = Modifier.fillMaxWidth()) {
                        Column(
                            modifier = Modifier
                                .fillMaxWidth()
                                .padding(14.dp),
                            verticalArrangement = Arrangement.spacedBy(8.dp)
                        ) {
                            Row(
                                modifier = Modifier.fillMaxWidth(),
                                verticalAlignment = Alignment.CenterVertically,
                                horizontalArrangement = Arrangement.SpaceBetween
                            ) {
                                Row(
                                    verticalAlignment = Alignment.CenterVertically,
                                    horizontalArrangement = Arrangement.spacedBy(8.dp),
                                    modifier = Modifier.weight(1f)
                                ) {
                                    UserAvatar(name = reply.author.name, avatarUrl = reply.author.avatarUrl, diameter = 30.dp)
                                    Column {
                                        Text(
                                            text = reply.author.name,
                                            fontSize = 13.sp,
                                            fontWeight = FontWeight.Bold,
                                            color = scheme.onSurface
                                        )
                                        Text(
                                            text = reply.createdAt.substringBefore('T'),
                                            fontSize = 10.5.sp,
                                            color = scheme.onSurfaceVariant
                                        )
                                    }
                                }

                                Box(
                                    modifier = Modifier
                                        .clip(CircleShape)
                                        .background(extended.accentSoft)
                                        .clickable {
                                            val mention = "@${reply.author.name} "
                                            if (!replyText.startsWith(mention)) {
                                                replyText = mention + replyText
                                            }
                                        }
                                        .padding(horizontal = 10.dp, vertical = 4.dp)
                                ) {
                                    Text(
                                        text = "Balas",
                                        fontSize = 11.sp,
                                        fontWeight = FontWeight.SemiBold,
                                        color = scheme.primary
                                    )
                                }
                            }

                            Text(
                                text = reply.body,
                                fontSize = 13.sp,
                                lineHeight = 18.5.sp,
                                color = scheme.onSurface,
                                modifier = Modifier.padding(start = 38.dp)
                            )
                        }
                    }
                }
            }
        }

        HorizontalDivider(color = scheme.outline.copy(alpha = 0.45f))
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .background(extended.surfaceElevated)
                .navigationBarsPadding()
                .padding(horizontal = 14.dp, vertical = 10.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(10.dp)
        ) {
            OutlinedTextField(
                value = replyText,
                onValueChange = { replyText = it },
                placeholder = { Text("Tulis balasan...", fontSize = 13.5.sp) },
                maxLines = 3,
                shape = RoundedCornerShape(22.dp),
                modifier = Modifier.weight(1f)
            )
            Surface(
                onClick = {
                    val trimmed = replyText.trim()
                    if (trimmed.isNotEmpty() && !isSubmitting) {
                        onSendReply(trimmed) { replyText = "" }
                    }
                },
                enabled = replyText.trim().isNotEmpty() && !isSubmitting,
                shape = CircleShape,
                color = if (replyText.trim().isNotEmpty()) scheme.primary else scheme.outline.copy(alpha = 0.4f),
                modifier = Modifier.size(46.dp)
            ) {
                Box(contentAlignment = Alignment.Center) {
                    VectorSymbol(UiSymbol.ArrowRight, Color.White, size = 18.dp)
                }
            }
        }
    }
}

@Composable
internal fun PostCard(
    post: PostUi,
    modifier: Modifier = Modifier,
    onUpvote: () -> Unit = {},
    onOpenReplies: () -> Unit = {}
) {
    CommunityPostCard(
        post = post,
        onUpvote = onUpvote,
        onOpenReplies = onOpenReplies,
        modifier = modifier
    )
}
