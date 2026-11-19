use crate::auth::{get_tokio_runtime, string_field};
use crate::storage;
use serde_json::{json, Map, Value};

#[derive(uniffi::Record, Debug, Clone)]
pub struct CommunityAuthor {
    pub id: String,
    pub name: String,
    pub avatar_url: Option<String>,
}

#[derive(uniffi::Record, Debug, Clone)]
pub struct CommunityPostItem {
    pub id: String,
    pub author: CommunityAuthor,
    pub title: String,
    pub body_snippet: String,
    pub body: Option<String>,
    pub category: String,
    pub view_count: i32,
    pub upvote_count: i32,
    pub reply_count: i32,
    pub is_pinned: bool,
    pub is_locked: bool,
    pub created_at: String,
    pub is_upvoted_by_me: bool,
    pub is_bookmarked_by_me: bool,
}

#[derive(uniffi::Record, Debug, Clone)]
pub struct CommunityPostListResult {
    pub success: bool,
    pub posts: Vec<CommunityPostItem>,
    pub total_elements: u64,
    pub total_pages: u32,
    pub message: Option<String>,
}

#[derive(uniffi::Record, Debug, Clone)]
pub struct CommunityPostDetailResult {
    pub success: bool,
    pub post: Option<CommunityPostItem>,
    pub message: Option<String>,
}

#[derive(uniffi::Record, Debug, Clone)]
pub struct CommunityToggleResult {
    pub success: bool,
    pub active: bool,
    pub count: i32,
    pub message: Option<String>,
}

#[derive(uniffi::Record, Debug, Clone)]
pub struct CommunityReplyItem {
    pub id: String,
    pub author: CommunityAuthor,
    pub body: String,
    pub created_at: String,
    pub parent_id: Option<String>,
    pub reply_to_username: Option<String>,
}

#[derive(uniffi::Record, Debug, Clone)]
pub struct CommunityReplyListResult {
    pub success: bool,
    pub replies: Vec<CommunityReplyItem>,
    pub message: Option<String>,
}

#[derive(uniffi::Record, Debug, Clone)]
pub struct CommunityReplyDetailResult {
    pub success: bool,
    pub reply: Option<CommunityReplyItem>,
    pub message: Option<String>,
}

#[derive(uniffi::Record, Debug, Clone)]
pub struct CommunityGenericResult {
    pub success: bool,
    pub message: Option<String>,
}

fn extract_community_error(body: &Value) -> Option<String> {
    let data = body.get("data").unwrap_or(body);
    string_field(body, "detail")
        .or_else(|| string_field(body, "message"))
        .or_else(|| string_field(body, "error"))
        .or_else(|| string_field(data, "message"))
        .or_else(|| string_field(body, "title"))
}

fn parse_author(value: &Value) -> CommunityAuthor {
    let author_obj = value.get("author").unwrap_or(&Value::Null);
    CommunityAuthor {
        id: string_field(author_obj, "id").unwrap_or_default(),
        name: string_field(author_obj, "name").unwrap_or_else(|| "Anggota AnimaUnity".to_string()),
        avatar_url: string_field(author_obj, "avatarUrl")
            .or_else(|| string_field(author_obj, "avatar_url")),
    }
}

pub fn parse_post_item(value: &Value) -> Option<CommunityPostItem> {
    let bool_field = |camel: &str, snake: &str| -> bool {
        value
            .get(camel)
            .or_else(|| value.get(snake))
            .and_then(Value::as_bool)
            .unwrap_or(false)
    };
    let int_field = |camel: &str, snake: &str| -> i32 {
        value
            .get(camel)
            .or_else(|| value.get(snake))
            .and_then(Value::as_i64)
            .unwrap_or(0) as i32
    };

    Some(CommunityPostItem {
        id: string_field(value, "id")?,
        author: parse_author(value),
        title: string_field(value, "title").unwrap_or_default(),
        body_snippet: string_field(value, "bodySnippet")
            .or_else(|| string_field(value, "body_snippet"))
            .unwrap_or_default(),
        body: string_field(value, "body"),
        category: string_field(value, "category").unwrap_or_else(|| "GENERAL".to_string()),
        view_count: int_field("viewCount", "view_count"),
        upvote_count: int_field("upvoteCount", "upvote_count"),
        reply_count: int_field("replyCount", "reply_count"),
        is_pinned: bool_field("isPinned", "is_pinned"),
        is_locked: bool_field("isLocked", "is_locked"),
        created_at: string_field(value, "createdAt")
            .or_else(|| string_field(value, "created_at"))
            .unwrap_or_default(),
        is_upvoted_by_me: bool_field("isUpvotedByMe", "is_upvoted_by_me"),
        is_bookmarked_by_me: bool_field("isBookmarkedByMe", "is_bookmarked_by_me"),
    })
}

pub fn parse_post_page(body: &Value) -> (Vec<CommunityPostItem>, u64, u32) {
    let data = body.get("data").unwrap_or(body);
    let items_val = if data.is_array() {
        data.as_array()
    } else {
        data.get("content")
            .and_then(Value::as_array)
            .or_else(|| data.get("items").and_then(Value::as_array))
    };

    let posts = items_val
        .map(|arr| arr.iter().filter_map(parse_post_item).collect::<Vec<_>>())
        .unwrap_or_default();

    let total_elements = data
        .get("totalElements")
        .or_else(|| data.get("total_elements"))
        .and_then(Value::as_u64)
        .unwrap_or(posts.len() as u64);

    let total_pages = data
        .get("totalPages")
        .or_else(|| data.get("total_pages"))
        .and_then(Value::as_u64)
        .unwrap_or(1) as u32;

    (posts, total_elements, total_pages)
}

pub fn parse_reply_item(value: &Value) -> Option<CommunityReplyItem> {
    Some(CommunityReplyItem {
        id: string_field(value, "id")?,
        author: parse_author(value),
        body: string_field(value, "body").unwrap_or_default(),
        created_at: string_field(value, "createdAt")
            .or_else(|| string_field(value, "created_at"))
            .unwrap_or_default(),
        parent_id: string_field(value, "parentId").or_else(|| string_field(value, "parent_id")),
        reply_to_username: string_field(value, "replyToUsername")
            .or_else(|| string_field(value, "reply_to_username")),
    })
}

fn load_optional_token(storage_dir: &str, master_key_hex: &str) -> Option<String> {
    storage::load_session(storage_dir, master_key_hex)
        .ok()
        .flatten()
        .map(|s| s.access_token)
        .filter(|t| !t.is_empty())
}

fn load_required_token(storage_dir: &str, master_key_hex: &str) -> Result<String, String> {
    match storage::load_session(storage_dir, master_key_hex) {
        Ok(Some(session)) if !session.access_token.is_empty() => Ok(session.access_token),
        Ok(_) => Err("Sesi tidak ditemukan. Silakan login terlebih dahulu.".to_string()),
        Err(e) => Err(format!("Gagal membaca sesi: {e}")),
    }
}

#[uniffi::export]
pub async fn community_get_posts(
    api_base_url: String,
    storage_dir: String,
    master_key_hex: String,
    category: Option<String>,
    page: u32,
    size: u32,
) -> CommunityPostListResult {
    let handle = get_tokio_runtime().spawn(async move {
        let base = api_base_url.trim_end_matches('/');
        let url = format!("{base}/api/v1/community/posts");
        let mut query: Vec<(String, String)> = vec![
            ("page".to_string(), page.to_string()),
            ("size".to_string(), size.to_string()),
        ];
        if let Some(cat) = category.filter(|s| !s.trim().is_empty()) {
            query.push(("category".to_string(), cat));
        }

        let client = reqwest::Client::new();
        let mut req = client.get(&url).query(&query);
        if let Some(token) = load_optional_token(&storage_dir, &master_key_hex) {
            req = req.bearer_auth(token);
        }

        let response = match req.send().await {
            Ok(res) => res,
            Err(err) => {
                return CommunityPostListResult {
                    success: false,
                    posts: Vec::new(),
                    total_elements: 0,
                    total_pages: 0,
                    message: Some(format!("Koneksi komunitas gagal: {err}")),
                }
            }
        };

        let status_code = response.status();
        let body = response.json::<Value>().await.unwrap_or(Value::Null);
        if status_code.is_success() {
            let (posts, total_elements, total_pages) = parse_post_page(&body);
            CommunityPostListResult {
                success: true,
                posts,
                total_elements,
                total_pages,
                message: None,
            }
        } else {
            CommunityPostListResult {
                success: false,
                posts: Vec::new(),
                total_elements: 0,
                total_pages: 0,
                message: extract_community_error(&body)
                    .or_else(|| Some(format!("Gagal memuat postingan (HTTP {})", status_code.as_u16()))),
            }
        }
    });

    handle.await.unwrap_or_else(|e| CommunityPostListResult {
        success: false,
        posts: Vec::new(),
        total_elements: 0,
        total_pages: 0,
        message: Some(format!("Task execution error: {e}")),
    })
}

#[uniffi::export]
pub async fn community_get_post_detail(
    api_base_url: String,
    storage_dir: String,
    master_key_hex: String,
    post_id: String,
    count_view: bool,
) -> CommunityPostDetailResult {
    let handle = get_tokio_runtime().spawn(async move {
        let base = api_base_url.trim_end_matches('/');
        let url = format!("{base}/api/v1/community/posts/{post_id}");
        let client = reqwest::Client::new();
        let mut req = client
            .get(&url)
            .query(&[("countView", count_view.to_string())]);
        if let Some(token) = load_optional_token(&storage_dir, &master_key_hex) {
            req = req.bearer_auth(token);
        }

        let response = match req.send().await {
            Ok(res) => res,
            Err(err) => {
                return CommunityPostDetailResult {
                    success: false,
                    post: None,
                    message: Some(format!("Koneksi detail postingan gagal: {err}")),
                }
            }
        };

        let status_code = response.status();
        let body = response.json::<Value>().await.unwrap_or(Value::Null);
        let data = body.get("data").unwrap_or(&body);
        if status_code.is_success() {
            let post = parse_post_item(data);
            CommunityPostDetailResult {
                success: post.is_some(),
                post,
                message: None,
            }
        } else {
            CommunityPostDetailResult {
                success: false,
                post: None,
                message: extract_community_error(&body)
                    .or_else(|| Some(format!("Postingan tidak ditemukan (HTTP {})", status_code.as_u16()))),
            }
        }
    });

    handle.await.unwrap_or_else(|e| CommunityPostDetailResult {
        success: false,
        post: None,
        message: Some(format!("Task execution error: {e}")),
    })
}

#[uniffi::export]
pub async fn community_create_post(
    api_base_url: String,
    storage_dir: String,
    master_key_hex: String,
    title: String,
    body_text: String,
    category: String,
) -> CommunityPostDetailResult {
    let handle = get_tokio_runtime().spawn(async move {
        let token = match load_required_token(&storage_dir, &master_key_hex) {
            Ok(t) => t,
            Err(msg) => {
                return CommunityPostDetailResult {
                    success: false,
                    post: None,
                    message: Some(msg),
                }
            }
        };

        let payload = json!({
            "title": title,
            "body": body_text,
            "category": category,
        });

        let base = api_base_url.trim_end_matches('/');
        let url = format!("{base}/api/v1/community/posts");
        let client = reqwest::Client::new();
        let response = match client
            .post(&url)
            .bearer_auth(&token)
            .json(&payload)
            .send()
            .await
        {
            Ok(res) => res,
            Err(err) => {
                return CommunityPostDetailResult {
                    success: false,
                    post: None,
                    message: Some(format!("Koneksi kirim postingan gagal: {err}")),
                }
            }
        };

        let status_code = response.status();
        let body = response.json::<Value>().await.unwrap_or(Value::Null);
        let data = body.get("data").unwrap_or(&body);
        if status_code.is_success() {
            let post = parse_post_item(data);
            CommunityPostDetailResult {
                success: post.is_some(),
                post,
                message: None,
            }
        } else {
            CommunityPostDetailResult {
                success: false,
                post: None,
                message: extract_community_error(&body)
                    .or_else(|| Some(format!("Gagal menerbitkan postingan (HTTP {})", status_code.as_u16()))),
            }
        }
    });

    handle.await.unwrap_or_else(|e| CommunityPostDetailResult {
        success: false,
        post: None,
        message: Some(format!("Task execution error: {e}")),
    })
}

#[uniffi::export]
pub async fn community_toggle_upvote(
    api_base_url: String,
    storage_dir: String,
    master_key_hex: String,
    post_id: String,
) -> CommunityToggleResult {
    let handle = get_tokio_runtime().spawn(async move {
        let token = match load_required_token(&storage_dir, &master_key_hex) {
            Ok(t) => t,
            Err(msg) => {
                return CommunityToggleResult {
                    success: false,
                    active: false,
                    count: 0,
                    message: Some(msg),
                }
            }
        };

        let base = api_base_url.trim_end_matches('/');
        let url = format!("{base}/api/v1/community/posts/{post_id}/upvote");
        let client = reqwest::Client::new();
        let response = match client.post(&url).bearer_auth(&token).send().await {
            Ok(res) => res,
            Err(err) => {
                return CommunityToggleResult {
                    success: false,
                    active: false,
                    count: 0,
                    message: Some(format!("Gagal menyukai postingan: {err}")),
                }
            }
        };

        let status_code = response.status();
        let body = response.json::<Value>().await.unwrap_or(Value::Null);
        let data = body.get("data").unwrap_or(&body);
        if status_code.is_success() {
            let active = data
                .get("upvoted")
                .or_else(|| data.get("isUpvoted"))
                .or_else(|| data.get("is_upvoted"))
                .and_then(Value::as_bool)
                .unwrap_or(false);
            let count = data
                .get("upvoteCount")
                .or_else(|| data.get("upvote_count"))
                .or_else(|| data.get("count"))
                .and_then(Value::as_i64)
                .unwrap_or(0) as i32;
            CommunityToggleResult {
                success: true,
                active,
                count,
                message: None,
            }
        } else {
            CommunityToggleResult {
                success: false,
                active: false,
                count: 0,
                message: extract_community_error(&body)
                    .or_else(|| Some(format!("Gagal memperbarui upvote (HTTP {})", status_code.as_u16()))),
            }
        }
    });

    handle.await.unwrap_or_else(|e| CommunityToggleResult {
        success: false,
        active: false,
        count: 0,
        message: Some(format!("Task execution error: {e}")),
    })
}

#[uniffi::export]
pub async fn community_toggle_bookmark(
    api_base_url: String,
    storage_dir: String,
    master_key_hex: String,
    post_id: String,
) -> CommunityToggleResult {
    let handle = get_tokio_runtime().spawn(async move {
        let token = match load_required_token(&storage_dir, &master_key_hex) {
            Ok(t) => t,
            Err(msg) => {
                return CommunityToggleResult {
                    success: false,
                    active: false,
                    count: 0,
                    message: Some(msg),
                }
            }
        };

        let base = api_base_url.trim_end_matches('/');
        let url = format!("{base}/api/v1/community/posts/{post_id}/bookmark");
        let client = reqwest::Client::new();
        let response = match client.post(&url).bearer_auth(&token).send().await {
            Ok(res) => res,
            Err(err) => {
                return CommunityToggleResult {
                    success: false,
                    active: false,
                    count: 0,
                    message: Some(format!("Gagal menyimpan bookmark: {err}")),
                }
            }
        };

        let status_code = response.status();
        let body = response.json::<Value>().await.unwrap_or(Value::Null);
        let data = body.get("data").unwrap_or(&body);
        if status_code.is_success() {
            let active = data
                .get("bookmarked")
                .or_else(|| data.get("isBookmarked"))
                .or_else(|| data.get("is_bookmarked"))
                .and_then(Value::as_bool)
                .unwrap_or(false);
            CommunityToggleResult {
                success: true,
                active,
                count: 0,
                message: None,
            }
        } else {
            CommunityToggleResult {
                success: false,
                active: false,
                count: 0,
                message: extract_community_error(&body)
                    .or_else(|| Some(format!("Gagal memperbarui bookmark (HTTP {})", status_code.as_u16()))),
            }
        }
    });

    handle.await.unwrap_or_else(|e| CommunityToggleResult {
        success: false,
        active: false,
        count: 0,
        message: Some(format!("Task execution error: {e}")),
    })
}

#[uniffi::export]
pub async fn community_get_replies(
    api_base_url: String,
    post_id: String,
) -> CommunityReplyListResult {
    let handle = get_tokio_runtime().spawn(async move {
        let base = api_base_url.trim_end_matches('/');
        let url = format!("{base}/api/v1/community/posts/{post_id}/replies");
        let client = reqwest::Client::new();
        let response = match client.get(&url).send().await {
            Ok(res) => res,
            Err(err) => {
                return CommunityReplyListResult {
                    success: false,
                    replies: Vec::new(),
                    message: Some(format!("Koneksi komentar gagal: {err}")),
                }
            }
        };

        let status_code = response.status();
        let body = response.json::<Value>().await.unwrap_or(Value::Null);
        let data = body.get("data").unwrap_or(&body);
        if status_code.is_success() {
            let replies = data
                .as_array()
                .map(|arr| arr.iter().filter_map(parse_reply_item).collect::<Vec<_>>())
                .unwrap_or_default();
            CommunityReplyListResult {
                success: true,
                replies,
                message: None,
            }
        } else {
            CommunityReplyListResult {
                success: false,
                replies: Vec::new(),
                message: extract_community_error(&body)
                    .or_else(|| Some(format!("Gagal memuat komentar (HTTP {})", status_code.as_u16()))),
            }
        }
    });

    handle.await.unwrap_or_else(|e| CommunityReplyListResult {
        success: false,
        replies: Vec::new(),
        message: Some(format!("Task execution error: {e}")),
    })
}

#[uniffi::export]
pub async fn community_create_reply(
    api_base_url: String,
    storage_dir: String,
    master_key_hex: String,
    post_id: String,
    body_text: String,
    parent_id: Option<String>,
) -> CommunityReplyDetailResult {
    let handle = get_tokio_runtime().spawn(async move {
        let token = match load_required_token(&storage_dir, &master_key_hex) {
            Ok(t) => t,
            Err(msg) => {
                return CommunityReplyDetailResult {
                    success: false,
                    reply: None,
                    message: Some(msg),
                }
            }
        };

        let mut payload = Map::new();
        payload.insert("body".to_string(), Value::String(body_text));
        if let Some(pid) = parent_id.filter(|s| !s.trim().is_empty()) {
            payload.insert("parentId".to_string(), Value::String(pid));
        }

        let base = api_base_url.trim_end_matches('/');
        let url = format!("{base}/api/v1/community/posts/{post_id}/replies");
        let client = reqwest::Client::new();
        let response = match client
            .post(&url)
            .bearer_auth(&token)
            .json(&Value::Object(payload))
            .send()
            .await
        {
            Ok(res) => res,
            Err(err) => {
                return CommunityReplyDetailResult {
                    success: false,
                    reply: None,
                    message: Some(format!("Koneksi kirim komentar gagal: {err}")),
                }
            }
        };

        let status_code = response.status();
        let body = response.json::<Value>().await.unwrap_or(Value::Null);
        let data = body.get("data").unwrap_or(&body);
        if status_code.is_success() {
            let reply = parse_reply_item(data);
            CommunityReplyDetailResult {
                success: reply.is_some(),
                reply,
                message: None,
            }
        } else {
            CommunityReplyDetailResult {
                success: false,
                reply: None,
                message: extract_community_error(&body)
                    .or_else(|| Some(format!("Gagal mengirim komentar (HTTP {})", status_code.as_u16()))),
            }
        }
    });

    handle.await.unwrap_or_else(|e| CommunityReplyDetailResult {
        success: false,
        reply: None,
        message: Some(format!("Task execution error: {e}")),
    })
}

#[uniffi::export]
pub async fn community_delete_post(
    api_base_url: String,
    storage_dir: String,
    master_key_hex: String,
    post_id: String,
) -> CommunityGenericResult {
    let handle = get_tokio_runtime().spawn(async move {
        let token = match load_required_token(&storage_dir, &master_key_hex) {
            Ok(t) => t,
            Err(msg) => {
                return CommunityGenericResult {
                    success: false,
                    message: Some(msg),
                }
            }
        };

        let base = api_base_url.trim_end_matches('/');
        let url = format!("{base}/api/v1/community/posts/{post_id}");
        let client = reqwest::Client::new();
        let response = match client.delete(&url).bearer_auth(&token).send().await {
            Ok(res) => res,
            Err(err) => {
                return CommunityGenericResult {
                    success: false,
                    message: Some(format!("Gagal menghapus postingan: {err}")),
                }
            }
        };

        let status_code = response.status();
        let body = response.json::<Value>().await.unwrap_or(Value::Null);
        if status_code.is_success() {
            CommunityGenericResult {
                success: true,
                message: Some("Postingan berhasil dihapus".to_string()),
            }
        } else {
            CommunityGenericResult {
                success: false,
                message: extract_community_error(&body)
                    .or_else(|| Some(format!("Gagal menghapus postingan (HTTP {})", status_code.as_u16()))),
            }
        }
    });

    handle.await.unwrap_or_else(|e| CommunityGenericResult {
        success: false,
        message: Some(format!("Task execution error: {e}")),
    })
}

#[uniffi::export]
pub async fn community_delete_reply(
    api_base_url: String,
    storage_dir: String,
    master_key_hex: String,
    reply_id: String,
) -> CommunityGenericResult {
    let handle = get_tokio_runtime().spawn(async move {
        let token = match load_required_token(&storage_dir, &master_key_hex) {
            Ok(t) => t,
            Err(msg) => {
                return CommunityGenericResult {
                    success: false,
                    message: Some(msg),
                }
            }
        };

        let base = api_base_url.trim_end_matches('/');
        let url = format!("{base}/api/v1/community/replies/{reply_id}");
        let client = reqwest::Client::new();
        let response = match client.delete(&url).bearer_auth(&token).send().await {
            Ok(res) => res,
            Err(err) => {
                return CommunityGenericResult {
                    success: false,
                    message: Some(format!("Gagal menghapus komentar: {err}")),
                }
            }
        };

        let status_code = response.status();
        let body = response.json::<Value>().await.unwrap_or(Value::Null);
        if status_code.is_success() {
            CommunityGenericResult {
                success: true,
                message: Some("Komentar berhasil dihapus".to_string()),
            }
        } else {
            CommunityGenericResult {
                success: false,
                message: extract_community_error(&body)
                    .or_else(|| Some(format!("Gagal menghapus komentar (HTTP {})", status_code.as_u16()))),
            }
        }
    });

    handle.await.unwrap_or_else(|e| CommunityGenericResult {
        success: false,
        message: Some(format!("Task execution error: {e}")),
    })
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_parse_community_posts_and_replies() {
        let payload = json!({
            "content": [
                {
                    "id": "11111111-1111-1111-1111-111111111111",
                    "author": {
                        "id": "22222222-2222-2222-2222-222222222222",
                        "name": "Dita Pramesti",
                        "avatarUrl": "https://cdn.example.com/dita.jpg"
                    },
                    "title": "Tips Nafsu Makan Kucing",
                    "bodySnippet": "Kucingku kurang nafsu makan sejak kemarin...",
                    "body": null,
                    "category": "HEALTH",
                    "viewCount": 120,
                    "upvoteCount": 18,
                    "replyCount": 7,
                    "isPinned": true,
                    "isLocked": false,
                    "createdAt": "2026-11-14T10:30:00",
                    "isUpvotedByMe": true,
                    "isBookmarkedByMe": false
                }
            ],
            "totalElements": 1,
            "totalPages": 1
        });

        let (posts, total, pages) = parse_post_page(&payload);
        assert_eq!(total, 1);
        assert_eq!(pages, 1);
        assert_eq!(posts.len(), 1);
        assert_eq!(posts[0].author.name, "Dita Pramesti");
        assert_eq!(
            posts[0].author.avatar_url.as_deref(),
            Some("https://cdn.example.com/dita.jpg")
        );
        assert!(posts[0].is_pinned);
        assert!(posts[0].is_upvoted_by_me);

        let reply_json = json!({
            "id": "33333333-3333-3333-3333-333333333333",
            "author": {
                "id": "44444444-4444-4444-4444-444444444444",
                "name": "drh. Nadya",
                "avatarUrl": null
            },
            "body": "Coba cek suhu tubuh dan hidrasinya dulu ya.",
            "createdAt": "2026-11-14T11:00:00",
            "parentId": null,
            "replyToUsername": null
        });
        let reply = parse_reply_item(&reply_json).unwrap();
        assert_eq!(reply.author.name, "drh. Nadya");
        assert_eq!(reply.author.avatar_url, None);
        assert_eq!(reply.body, "Coba cek suhu tubuh dan hidrasinya dulu ya.");
    }

    #[test]
    fn test_parse_community_avatar_snake_case_and_null() {
        let post_json = json!({
            "id": "55555555-5555-5555-5555-555555555555",
            "author": {
                "id": "66666666-6666-6666-6666-666666666666",
                "name": "Author Tanpa Avatar",
                "avatar_url": null
            }
        });
        let post = parse_post_item(&post_json).unwrap();
        assert_eq!(post.author.avatar_url, None);

        let reply_json = json!({
            "id": "77777777-7777-7777-7777-777777777777",
            "author": {
                "id": "88888888-8888-8888-8888-888888888888",
                "name": "Author Snake Case",
                "avatar_url": "https://cdn.example.com/snake-case.jpg"
            }
        });
        let reply = parse_reply_item(&reply_json).unwrap();
        assert_eq!(
            reply.author.avatar_url.as_deref(),
            Some("https://cdn.example.com/snake-case.jpg")
        );
    }
}
