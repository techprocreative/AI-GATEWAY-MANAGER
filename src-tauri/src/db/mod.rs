use rusqlite::{params, Connection, OptionalExtension};
use std::sync::Arc;
use tokio::sync::Mutex;
use uuid::Uuid;

use super::commands::{Account, GalleryItem, Settings};

#[derive(Clone)]
pub struct Database {
    conn: Arc<Mutex<Connection>>,
}

impl Database {
    pub async fn new() -> Result<Self, rusqlite::Error> {
        // TODO: Use encrypted storage for tokens
        // For now, use a simple SQLite database
        let conn = Connection::open("data.db")?;
        
        // Initialize tables
        conn.execute(
            "CREATE TABLE IF NOT EXISTS accounts (
                id TEXT PRIMARY KEY,
                provider TEXT NOT NULL,
                name TEXT NOT NULL,
                token TEXT NOT NULL,
                status TEXT DEFAULT 'active',
                quota_used INTEGER DEFAULT 0,
                quota_total INTEGER DEFAULT 0,
                created_at TEXT DEFAULT CURRENT_TIMESTAMP
            )",
            [],
        )?;

        conn.execute(
            "CREATE TABLE IF NOT EXISTS settings (
                key TEXT PRIMARY KEY,
                value TEXT NOT NULL
            )",
            [],
        )?;

        conn.execute(
            "CREATE TABLE IF NOT EXISTS gallery (
                id TEXT PRIMARY KEY,
                prompt TEXT NOT NULL,
                image_url TEXT NOT NULL,
                provider TEXT NOT NULL,
                created_at TEXT DEFAULT CURRENT_TIMESTAMP
            )",
            [],
        )?;

        Ok(Self { 
            conn: Arc::new(Mutex::new(conn)) 
        })
    }

    pub async fn get_accounts(&self) -> Result<Vec<Account>, rusqlite::Error> {
        let conn = self.conn.lock().await;
        let mut stmt = conn.prepare(
            "SELECT 
                id, 
                provider, 
                name, 
                status, 
                quota_used, 
                quota_total 
            FROM accounts"
        )?;
        
        let accounts = stmt.query_map([], |row| {
            Ok(Account {
                id: row.get(0)?,
                provider: row.get(1)?,
                name: row.get(2)?,
                status: row.get(3)?,
                quota_used: row.get(4)?,
                quota_total: row.get(5)?,
            })
        })?
        .collect::<Result<Vec<_>, _>>()?;
        
        Ok(accounts)
    }

    pub async fn add_account(
        &self,
        provider: &str,
        name: &str,
        token: &str,
    ) -> Result<Account, rusqlite::Error> {
        let id = Uuid::new_v4().to_string();
        
        let conn = self.conn.lock().await;
        conn.execute(
            "INSERT INTO accounts (id, provider, name, token) VALUES (?, ?, ?, ?)",
            params![id, provider, name, token],
        )?;

        let account = conn.query_row(
            "SELECT 
                id, 
                provider, 
                name, 
                status, 
                quota_used, 
                quota_total 
            FROM accounts WHERE id = ?",
            params![id],
            |row| {
                Ok(Account {
                    id: row.get(0)?,
                    provider: row.get(1)?,
                    name: row.get(2)?,
                    status: row.get(3)?,
                    quota_used: row.get(4)?,
                    quota_total: row.get(5)?,
                })
            },
        )?;

        Ok(account)
    }

    pub async fn delete_account(&self, id: &str) -> Result<(), rusqlite::Error> {
        let conn = self.conn.lock().await;
        conn.execute("DELETE FROM accounts WHERE id = ?", params![id])?;
        Ok(())
    }

    pub async fn update_account(
        &self,
        id: &str,
        name: Option<&str>,
        status: Option<&str>,
    ) -> Result<Account, rusqlite::Error> {
        let conn = self.conn.lock().await;
        
        if let Some(name) = name {
            conn.execute(
                "UPDATE accounts SET name = ? WHERE id = ?",
                params![name, id],
            )?;
        }
        
        if let Some(status) = status {
            conn.execute(
                "UPDATE accounts SET status = ? WHERE id = ?",
                params![status, id],
            )?;
        }

        let account = conn.query_row(
            "SELECT 
                id, 
                provider, 
                name, 
                status, 
                quota_used, 
                quota_total 
            FROM accounts WHERE id = ?",
            params![id],
            |row| {
                Ok(Account {
                    id: row.get(0)?,
                    provider: row.get(1)?,
                    name: row.get(2)?,
                    status: row.get(3)?,
                    quota_used: row.get(4)?,
                    quota_total: row.get(5)?,
                })
            },
        )?;

        Ok(account)
    }

    pub async fn get_settings(&self) -> Result<Settings, rusqlite::Error> {
        // TODO: Load from database, for now return defaults
        Ok(Settings::default())
    }

    pub async fn save_settings(&self, _settings: &Settings) -> Result<(), rusqlite::Error> {
        // TODO: Implement settings persistence
        Ok(())
    }

    pub async fn get_gallery(&self) -> Result<Vec<GalleryItem>, rusqlite::Error> {
        let conn = self.conn.lock().await;
        let mut stmt = conn.prepare(
            "SELECT 
                id, 
                prompt, 
                image_url, 
                provider, 
                created_at 
            FROM gallery ORDER BY created_at DESC"
        )?;
        
        let items = stmt.query_map([], |row| {
            Ok(GalleryItem {
                id: row.get(0)?,
                prompt: row.get(1)?,
                image_url: row.get(2)?,
                provider: row.get(3)?,
                created_at: row.get(4)?,
            })
        })?
        .collect::<Result<Vec<_>, _>>()?;
        
        Ok(items)
    }
}
