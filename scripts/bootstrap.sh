#!/bin/bash
# Environment Bootstrap Script for AI Gateway Manager (Tauri App)
# This script prepares the development environment for building the Tauri application

set -e

echo "=========================================="
echo "AI Gateway Manager - Environment Bootstrap"
echo "=========================================="

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Function to check if a command exists
command_exists() {
    command -v "$1" >/dev/null 2>&1
}

# Check Rust toolchain
echo ""
echo "Checking Rust toolchain..."
if command_exists rustc; then
    echo -e "${GREEN}✓ Rust installed:${NC}"
    rustc --version
    cargo --version
else
    echo -e "${YELLOW}! Rust not found, installing...${NC}"
    curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh -s -- -y --default-toolchain stable
    . "$HOME/.cargo/env"
    echo -e "${GREEN}✓ Rust installed:${NC}"
    rustc --version
    cargo --version
fi

# Check for Tauri system dependencies
echo ""
echo "Checking Tauri Linux dependencies..."
MISSING_DEPS=()

# Check webkit2gtk
if ! pkg-config --exists webkit2gtk-4.1 2>/dev/null; then
    MISSING_DEPS+=("libwebkit2gtk-4.1-dev")
fi

# Check libsoup-3.0
if ! pkg-config --exists libsoup-3.0 2>/dev/null; then
    MISSING_DEPS+=("libsoup-3.0-dev")
fi

# Check GTK
if ! pkg-config --exists gtk+-3.0 2>/dev/null; then
    MISSING_DEPS+=("libgtk-3-dev")
fi

if [ ${#MISSING_DEPS[@]} -gt 0 ]; then
    echo -e "${YELLOW}! Missing system dependencies:${NC}"
    echo "  ${MISSING_DEPS[@]}"
    echo ""
    echo "To install, run:"
    echo "  sudo apt-get update && sudo apt-get install -y ${MISSING_DEPS[@]}"
    echo ""
    echo "Or use the provided install script:"
    echo "  chmod +x scripts/install-deps.sh && sudo scripts/install-deps.sh"
else
    echo -e "${GREEN}✓ All Tauri dependencies are installed${NC}"
fi

# Verify cargo check works
echo ""
echo "Verifying Rust crate compilation..."
if . "$HOME/.cargo/env" && cargo check -p tauri 2>/dev/null; then
    echo -e "${GREEN}✓ Cargo check passed${NC}"
else
    echo -e "${YELLOW}! Cargo check failed - check dependencies above${NC}"
fi

echo ""
echo "=========================================="
echo "Bootstrap complete!"
echo "=========================================="
echo ""
echo "To run the development server:"
echo "  cd src-tauri && cargo check  # Verify build"
echo "  cd .. && npm run tauri dev    # Start Tauri dev mode"
echo ""
