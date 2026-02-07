# AI Gateway Manager dengan Dukungan Grok

Aplikasi desktop yang menggabungkan fitur dari Antigravity Manager dengan dukungan Grok API seperti GrokPi.

## Fitur

- **Account Management**: Kelola akun AI provider (Grok, Gemini, Claude, OpenAI)
- **API Proxy Server**: OpenAI-compatible endpoints (`/v1/chat/completions`, `/v1/images/generations`)
- **Grok Integration**: Image generation via Grok Imagine
- **Dashboard**: Overview quota dan quick actions
- **Gallery**: Koleksi gambar yang dihasilkan

## Prasyarat Lingkungan

### Diperlukan:
- **Node.js** >= 18.0.0
- **Rust** >= 1.70.0 (untuk Tauri backend)
- **Cargo** (termasuk dalam Rust installation)
- **webkit2gtk-4.1** (Tauri dependency - Linux)
- **libsoup-3.0** (Tauri dependency - Linux untuk HTTP features)
- **rsvg2** (Tauri dependency - Linux)

### Install Dependencies (Linux - Debian/Ubuntu/Linux Mint):
```bash
# Rust toolchain
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh -s -- -y --default-toolchain stable
source "$HOME/.cargo/env"

# Tauri system dependencies (REQUIRES SUDO)
sudo apt-get update
sudo apt-get install -y \
    libwebkit2gtk-4.1-dev \
    libsoup-3.0-dev \
    librsvg2-dev \
    libgtk-3-dev \
    libsecret-1-dev \
    libssl-dev

# Optional (only if you need tray/appindicator integration)
# sudo apt-get install -y libayatana-appindicator3-dev

# Alternative: Use provided install script
chmod +x scripts/install-deps.sh
sudo scripts/install-deps.sh
```

## Instalasi

### 1. Install Dependencies

```bash
# Install frontend dependencies
npm install

# Install Rust dependencies
cd src-tauri
cargo build
```

### 2. Jalankan Development

```bash
# Run frontend + Tauri dev
npm run tauri dev
```

### 3. Build untuk Production

```bash
# Build frontend
npm run build

# Build Tauri app
npm run tauri build
```

## Hasil Validasi Lingkungan Ini

| Command | Status | Catatan |
|---------|--------|---------|
| npm install | ✅ PASSED | Frontend dependencies terinstall |
| npm run build | ✅ PASSED | Frontend build berhasil |
| cargo --version | ✅ PASSED | cargo 1.93.0 (setelah PATH memuat ~/.cargo/bin) |
| rustc --version | ✅ PASSED | rustc 1.93.0 (setelah PATH memuat ~/.cargo/bin) |
| cd src-tauri && cargo check | ✅ PASSED | Build check selesai, warning non-blocking |
| npm run tauri dev | ⚠️ PARTIAL | Frontend + Rust startup jalan; proses crash di runtime GUI karena DRM/GBM permission pada environment saat ini |

### Catatan untuk Lingkungan Ini:
- Frontend berhasil di-build tanpa error
- Rust toolchain terinstall via rustup, tetapi shell perlu PATH memuat ~/.cargo/bin
- Validasi cargo check sudah berhasil
- npm run tauri dev sudah mencapai fase startup (Vite ready, cargo run berjalan, proxy start), namun GUI panic karena keterbatasan akses DRM/GBM device pada sesi ini
- Tidak ada kebutuhan wajib untuk libappindicator3 dalam setup ini

**Perintah validasi yang dipakai:**
```bash
export PATH="$HOME/.cargo/bin:$PATH"
cargo --version
rustc --version
cd src-tauri && cargo check
npm run tauri dev
```

## Struktur Project

```
/media/d88k/01D9C5CA3CB3C3E0/edo/experiment/
├── src/                      # React frontend
│   ├── components/
│   │   └── GrokImageGenerator/
│   ├── pages/
│   │   ├── Dashboard/
│   │   ├── Accounts/
│   │   ├── Settings/
│   │   └── Gallery/
│   ├── App.tsx
│   └── main.tsx
├── src-tauri/                # Rust backend
│   ├── src/
│   │   ├── main.rs
│   │   ├── commands/        # Tauri commands
│   │   ├── proxy/           # Axum proxy server
│   │   ├── providers/       # Grok, Gemini, Claude
│   │   └── db/              # SQLite database
│   ├── Cargo.toml
│   └── tauri.conf.json
├── package.json
└── README.md
```

## Known Limitations

1. **Token Encryption**: Tokens disimpan plain-text di SQLite. Untuk production, implement encryption dengan `sqlcipher`.

2. **Grok WebSocket**: Implementasi Grok stub-only. Perlu implement full WebSocket connection seperti [GrokPi](https://github.com/imnoob59/grokpi).

3. **Age Verification**: Grok memerlukan age verification yang belum diimplementasi.

4. **Provider Routing**: Proxy stub, perlu implement routing ke actual providers.

5. **Image Caching**: Gallery placeholder, perlu implement caching logic.

6. **Account Rotation**: Auto-rotation pada error 429/401 belum implement.

## Roadmap

- [ ] Implement token encryption
- [ ] Full Grok WebSocket implementation
- [ ] Provider routing (Gemini, Claude)
- [ ] Account rotation strategies
- [ ] Quota monitoring & alerts
- [ ] Image caching system

## Referensi

- [GrokPi](https://github.com/imnoob59/grokpi) - Grok API approach
- [Antigravity Manager](https://github.com/lbjlaq/Antigravity-Manager) - Architecture & UI patterns
