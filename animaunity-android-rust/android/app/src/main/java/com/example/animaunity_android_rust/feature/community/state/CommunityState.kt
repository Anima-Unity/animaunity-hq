package com.example.animaunity_android_rust.feature.community.state

import androidx.compose.runtime.Composable
import androidx.compose.runtime.Stable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateMapOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import com.example.animaunity_android_rust.CommunityPostItem
import com.example.animaunity_android_rust.CommunityReplyItem
import com.example.animaunity_android_rust.core.bridge.AnimaRustBridge
import com.example.animaunity_android_rust.core.model.PostUi
import com.example.animaunity_android_rust.core.model.SamplePosts
import kotlinx.coroutines.CancellationException
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.CoroutineStart
import kotlinx.coroutines.Job
import kotlinx.coroutines.launch

@Stable
class CommunityState(
    private val bridge: AnimaRustBridge,
    private val scope: CoroutineScope
) {
    private val lifecycleLock = Any()
    private var sessionEpoch: Long = 0L
    private val activeJobs = mutableSetOf<Job>()
    private var pendingRefreshAfterInFlight: Boolean = false

    var backendPosts by mutableStateOf<List<CommunityPostItem>>(emptyList())
        private set

    var usingFallbackSamples by mutableStateOf(false)
        private set

    var hasCompletedInitialLoad by mutableStateOf(false)
        private set

    var isLoading by mutableStateOf(false)
        private set

    var isSubmitting by mutableStateOf(false)
        private set

    var errorMessage by mutableStateOf<String?>(null)

    val repliesByPostId = mutableStateMapOf<String, List<CommunityReplyItem>>()
    val repliesLoadingByPostId = mutableStateMapOf<String, Boolean>()

    val postUiList: List<PostUi>
        get() = if (usingFallbackSamples) {
            SamplePosts
        } else {
            backendPosts.map { it.toPostUi() }
        }

    private inline fun updateIfCurrentSession(
        capturedEpoch: Long,
        block: () -> Unit
    ): Boolean = synchronized(lifecycleLock) {
        if (capturedEpoch != sessionEpoch) {
            false
        } else {
            block()
            true
        }
    }

    private fun launchTracked(
        expectedEpoch: Long? = null,
        block: suspend CoroutineScope.(capturedEpoch: Long) -> Unit
    ): Job? {
        val createdJob: Job? = synchronized(lifecycleLock) {
            if (expectedEpoch != null && expectedEpoch != sessionEpoch) {
                return@synchronized null
            }
            val capturedEpoch = sessionEpoch
            val job = scope.launch(start = CoroutineStart.LAZY) {
                block(capturedEpoch)
            }
            activeJobs.add(job)
            job
        }

        if (createdJob == null) return null

        createdJob.invokeOnCompletion {
            synchronized(lifecycleLock) {
                activeJobs.remove(createdJob)
            }
        }
        createdJob.start()
        return createdJob
    }

    private fun launchRefreshJob(
        expectedEpoch: Long?,
        queueIfInFlight: Boolean
    ): Boolean {
        val reservedJob: Job? = synchronized(lifecycleLock) {
            if (expectedEpoch != null && expectedEpoch != sessionEpoch) {
                return@synchronized null
            }
            if (isLoading) {
                if (queueIfInFlight) {
                    pendingRefreshAfterInFlight = true
                }
                return@synchronized null
            }
            val capturedEpoch = sessionEpoch
            isLoading = true
            errorMessage = null
            val job = scope.launch(start = CoroutineStart.LAZY) {
                runRefreshCycle(capturedEpoch)
            }
            activeJobs.add(job)
            job
        }

        if (reservedJob == null) return false

        reservedJob.invokeOnCompletion {
            synchronized(lifecycleLock) {
                activeJobs.remove(reservedJob)
            }
        }
        reservedJob.start()
        return true
    }

    private fun requestPostMutationRefresh(capturedEpoch: Long) {
        launchRefreshJob(expectedEpoch = capturedEpoch, queueIfInFlight = true)
    }

    fun resetAll() {
        val jobsToCancel = synchronized(lifecycleLock) {
            sessionEpoch += 1L
            val snapshot = activeJobs.toList()
            activeJobs.clear()

            pendingRefreshAfterInFlight = false
            hasCompletedInitialLoad = false
            isLoading = false
            isSubmitting = false
            errorMessage = null

            backendPosts = emptyList()
            usingFallbackSamples = false
            repliesByPostId.clear()
            repliesLoadingByPostId.clear()

            snapshot
        }
        jobsToCancel.forEach { it.cancel() }
    }

    fun refreshPosts() {
        launchRefreshJob(expectedEpoch = null, queueIfInFlight = false)
    }

    private suspend fun runRefreshCycle(capturedEpoch: Long) {
        var followUpEpoch: Long? = null
        try {
            val res = bridge.communityGetPosts(page = 0u, size = 30u)
            updateIfCurrentSession(capturedEpoch) {
                if (res.success) {
                    backendPosts = res.posts
                    usingFallbackSamples = false
                } else {
                    if (backendPosts.isEmpty()) {
                        usingFallbackSamples = true
                    }
                    errorMessage = res.message
                }
                hasCompletedInitialLoad = true
            }
        } catch (ce: CancellationException) {
            throw ce
        } finally {
            updateIfCurrentSession(capturedEpoch) {
                isLoading = false
                if (pendingRefreshAfterInFlight) {
                    pendingRefreshAfterInFlight = false
                    followUpEpoch = capturedEpoch
                }
            }
        }
        followUpEpoch?.let { epoch ->
            launchRefreshJob(expectedEpoch = epoch, queueIfInFlight = false)
        }
    }

    fun createPost(
        title: String,
        body: String,
        tagLabel: String,
        onCreated: () -> Unit = {}
    ) {
        val backendCategory = when (tagLabel.trim().lowercase()) {
            "kesehatan", "health" -> "HEALTH"
            "tips" -> "TIPS"
            "adopsi", "adoption" -> "ADOPTION"
            else -> "GENERAL"
        }

        val canStart = synchronized(lifecycleLock) {
            if (isSubmitting) {
                false
            } else {
                isSubmitting = true
                errorMessage = null
                true
            }
        }
        if (!canStart) return

        launchTracked(expectedEpoch = null) { capturedEpoch ->
            var succeeded = false
            try {
                val res = bridge.communityCreatePost(
                    title = title.trim(),
                    body = body.trim(),
                    category = backendCategory
                )
                if (res.success) {
                    succeeded = updateIfCurrentSession(capturedEpoch) {
                        res.post?.let { created ->
                            val baseList = if (usingFallbackSamples) emptyList() else backendPosts
                            backendPosts = listOf(created) + baseList.filterNot { it.id == created.id }
                            usingFallbackSamples = false
                            hasCompletedInitialLoad = true
                        }
                        isSubmitting = false
                    }
                } else {
                    updateIfCurrentSession(capturedEpoch) {
                        errorMessage = res.message ?: "Gagal menerbitkan postingan"
                        isSubmitting = false
                    }
                }
            } catch (ce: CancellationException) {
                throw ce
            } finally {
                updateIfCurrentSession(capturedEpoch) {
                    isSubmitting = false
                }
            }

            if (succeeded) {
                onCreated()
                requestPostMutationRefresh(capturedEpoch)
            }
        }
    }

    fun toggleUpvote(postId: String) {
        if (postId.isBlank()) return
        val canStart = synchronized(lifecycleLock) {
            hasCompletedInitialLoad && !usingFallbackSamples && backendPosts.any { it.id == postId }
        }
        if (!canStart) return

        launchTracked(expectedEpoch = null) { capturedEpoch ->
            try {
                val res = bridge.communityToggleUpvote(postId)
                if (res.success) {
                    updateIfCurrentSession(capturedEpoch) {
                        backendPosts = backendPosts.map { post ->
                            if (post.id == postId) {
                                post.copy(
                                    isUpvotedByMe = res.active,
                                    upvoteCount = res.count
                                )
                            } else {
                                post
                            }
                        }
                    }
                }
            } catch (ce: CancellationException) {
                throw ce
            }
        }
    }

    fun loadReplies(postId: String) {
        if (postId.isBlank()) return
        val canStart = synchronized(lifecycleLock) {
            if (!hasCompletedInitialLoad || usingFallbackSamples || backendPosts.none { it.id == postId }) {
                false
            } else if (repliesLoadingByPostId[postId] == true) {
                false
            } else {
                repliesLoadingByPostId[postId] = true
                true
            }
        }
        if (!canStart) return

        launchTracked(expectedEpoch = null) { capturedEpoch ->
            try {
                val res = bridge.communityGetReplies(postId)
                if (res.success) {
                    updateIfCurrentSession(capturedEpoch) {
                        repliesByPostId[postId] = res.replies
                    }
                }
            } catch (ce: CancellationException) {
                throw ce
            } finally {
                updateIfCurrentSession(capturedEpoch) {
                    repliesLoadingByPostId[postId] = false
                }
            }
        }
    }

    fun createReply(
        postId: String,
        body: String,
        onSent: () -> Unit = {}
    ) {
        if (postId.isBlank() || body.isBlank()) return
        val canStart = synchronized(lifecycleLock) {
            if (isSubmitting || !hasCompletedInitialLoad || usingFallbackSamples || backendPosts.none { it.id == postId }) {
                false
            } else {
                isSubmitting = true
                true
            }
        }
        if (!canStart) return

        launchTracked(expectedEpoch = null) { capturedEpoch ->
            var succeeded = false
            try {
                val res = bridge.communityCreateReply(postId = postId, body = body.trim())
                if (res.success) {
                    succeeded = updateIfCurrentSession(capturedEpoch) {
                        res.reply?.let { newReply ->
                            val current = repliesByPostId[postId].orEmpty()
                            repliesByPostId[postId] = current + newReply
                        }
                        backendPosts = backendPosts.map { post ->
                            if (post.id == postId) post.copy(replyCount = post.replyCount + 1) else post
                        }
                        isSubmitting = false
                    }
                } else {
                    updateIfCurrentSession(capturedEpoch) {
                        errorMessage = res.message
                        isSubmitting = false
                    }
                }
            } catch (ce: CancellationException) {
                throw ce
            } finally {
                updateIfCurrentSession(capturedEpoch) {
                    isSubmitting = false
                }
            }

            if (succeeded) {
                onSent()
            }
        }
    }
}

@Composable
fun rememberCommunityState(bridge: AnimaRustBridge): CommunityState {
    val scope = rememberCoroutineScope()
    return remember(bridge, scope) {
        CommunityState(bridge = bridge, scope = scope)
    }
}

fun CommunityPostItem.toLocalizedTag(): String = when (category.trim().uppercase()) {
    "HEALTH", "KESEHATAN" -> "Kesehatan"
    "TIPS" -> "Tips"
    "ADOPTION", "ADOPSI" -> "Adopsi"
    else -> "Umum"
}

fun CommunityPostItem.toPostUi(): PostUi {
    val cleanTitle = title.trim()
    val cleanBody = (body ?: bodySnippet).trim().ifBlank { cleanTitle }
    val timeLabel = createdAt.substringBefore('T').ifBlank { "Baru saja" }
    return PostUi(
        id = id,
        author = author.name,
        avatarUrl = author.avatarUrl,
        time = timeLabel,
        tag = toLocalizedTag(),
        body = cleanBody,
        likes = upvoteCount,
        comments = replyCount,
        title = cleanTitle,
        urgency = if (category.equals("URGENT_SOS", ignoreCase = true)) "urgent" else null,
        views = viewCount,
        isPinned = isPinned,
        isUpvotedByMe = isUpvotedByMe,
        isBookmarkedByMe = isBookmarkedByMe
    )
}
