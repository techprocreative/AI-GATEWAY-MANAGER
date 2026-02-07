#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

mod commands;
mod db;
mod proxy;
mod providers;

use db::Database;
use proxy::start_proxy_server;
use providers::GrokProvider;
use tauri::Manager;

#[tokio::main]
async fn main() {
    // Initialize tracing for debugging
    tracing_subscriber::fmt::init();

    // Initialize database
    let db = Database::new().await.expect("Failed to initialize database");

    // Initialize Grok provider
    let grok_provider = GrokProvider::new();

    // Start the proxy server in a separate task
    let proxy_port = 8045;
    tokio::spawn(async move {
        if let Err(e) = start_proxy_server(proxy_port).await {
            tracing::error!("Proxy server failed: {}", e);
        }
    });

    tauri::Builder::default()
        .manage(db)
        .manage(grok_provider)
        .invoke_handler(tauri::generate_handler![
            commands::get_accounts,
            commands::add_account,
            commands::delete_account,
            commands::update_account,
            commands::get_settings,
            commands::save_settings,
            commands::generate_image,
            commands::get_gallery,
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
