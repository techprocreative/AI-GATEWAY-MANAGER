#!/bin/bash
# Tauri Linux Dependencies Installation Script
# Run this script with sudo to install all required dependencies for Tauri 2.x
# 
# For Linux Mint 22.1 (Ubuntu 24.04 Noble) and similar Debian-based distributions

set -e

echo "Installing Tauri 2.x dependencies..."

# Update package lists
apt-get update

# Install webkit2gtk (required for Tauri)
apt-get install -y libwebkit2gtk-4.1-dev

# Install libsoup-3.0 dev package (required for Tauri network features)
apt-get install -y libsoup-3.0-dev

# Install other common Tauri dependencies
apt-get install -y \
    libgtk-3-dev \
    librsvg2-dev \
    libsecret-1-dev \
    libssl-dev

# Optional tray indicator dev package (some distros use Ayatana instead of libappindicator3)
# Install only if your app explicitly needs tray icons / appindicator integration:
#   apt-get install -y libayatana-appindicator3-dev

echo "Dependencies installed successfully!"
echo "You can now run: cd src-tauri && cargo check"
