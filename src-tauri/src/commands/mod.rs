use crate::db::Database;
use crate::providers::GrokProvider;
use tauri::State;

// Account types
#[derive(Debug, serde::Serialize, serde::Deserialize)]
pub struct Account {
    pub id: String,
    pub provider: String,
    pub name: String,
    pub status: String,
    pub quota_used: i64,
    pub quota_total: i64,
}

#[derive(Debug, serde::Deserialize)]
pub struct AddAccountRequest {
    pub provider: String,
    pub name: String,
    pub token: String,
}

#[derive(Debug, serde::Deserialize)]
pub struct UpdateAccountRequest {
    pub id: String,
    pub name: Option<String>,
    pub status: Option<String>,
}

// Settings types
#[derive(Debug, serde::Serialize, serde::Deserialize)]
pub struct Settings {
    pub proxy_port: i32,
    pub auto_rotate: bool,
    pub cache_images: bool,
    pub cache_size: i32,
    pub dark_mode: bool,
}

impl Default for Settings {
    fn default() -> Self {
        Self {
            proxy_port: 8045,
            auto_rotate: true,
            cache_images: true,
            cache_size: 500,
            dark_mode: true,
        }
    }
}

// Gallery types
#[derive(Debug, serde::Serialize, serde::Deserialize)]
pub struct GalleryItem {
    pub id: String,
    pub prompt: String,
    pub image_url: String,
    pub created_at: String,
    pub provider: String,
}

// Commands implementation

#[tauri::command]
pub async fn get_accounts(db: State<'_, Database>) -> Result<Vec<Account>, String> {
    db.get_accounts().await.map_err(|e| e.to_string())
}

#[tauri::command]
pub async fn add_account(
    db: State<'_, Database>,
    request: AddAccountRequest,
) -> Result<Account, String> {
    db.add_account(&request.provider, &request.name, &request.token)
        .await
        .map_err(|e| e.to_string())
}

#[tauri::command]
pub async fn delete_account(db: State<'_, Database>, id: String) -> Result<(), String> {
    db.delete_account(&id).await.map_err(|e| e.to_string())
}

#[tauri::command]
pub async fn update_account(
    db: State<'_, Database>,
    request: UpdateAccountRequest,
) -> Result<Account, String> {
    db.update_account(&request.id, request.name.as_deref(), request.status.as_deref())
        .await
        .map_err(|e| e.to_string())
}

#[tauri::command]
pub async fn get_settings(db: State<'_, Database>) -> Result<Settings, String> {
    db.get_settings().await.map_err(|e| e.to_string())
}

#[tauri::command]
pub async fn save_settings(
    db: State<'_, Database>,
    settings: Settings,
) -> Result<(), String> {
    db.save_settings(&settings).await.map_err(|e| e.to_string())
}

#[tauri::command]
pub async fn generate_image(
    grok: State<'_, GrokProvider>,
    prompt: String,
) -> Result<String, String> {
    grok.generate_image(&prompt).await.map_err(|e: Box<dyn std::error::Error + Send + Sync>| e.to_string())
}

#[tauri::command]
pub async fn get_gallery(db: State<'_, Database>) -> Result<Vec<GalleryItem>, String> {
    db.get_gallery().await.map_err(|e| e.to_string())
}
