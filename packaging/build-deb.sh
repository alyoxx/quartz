#!/usr/bin/env bash
set -euo pipefail

VERSION="${1:-1.0.0}"
ARCH="amd64"
PKG_NAME="quartz-browser"
BUILD_ROOT="dist/deb/${PKG_NAME}_${VERSION}_${ARCH}"

echo "[deb] Building binary..."
cargo build --release

rm -rf "$BUILD_ROOT"
mkdir -p "$BUILD_ROOT/DEBIAN"
mkdir -p "$BUILD_ROOT/usr/local/bin"
mkdir -p "$BUILD_ROOT/usr/share/applications"
mkdir -p "$BUILD_ROOT/usr/share/icons/hicolor/scalable/apps"

install -m 755 "target/release/quartz-browser" "$BUILD_ROOT/usr/local/bin/quartz-browser"
ln -sf quartz-browser "$BUILD_ROOT/usr/local/bin/qb"
install -m 644 "packaging/quartz-browser.desktop" "$BUILD_ROOT/usr/share/applications/quartz-browser.desktop"
install -m 644 "packaging/quartz-browser.svg" "$BUILD_ROOT/usr/share/icons/hicolor/scalable/apps/quartz-browser.svg"

cat << EOF > "$BUILD_ROOT/DEBIAN/control"
Package: ${PKG_NAME}
Version: ${VERSION}
Section: web
Priority: optional
Architecture: ${ARCH}
Depends: libgtk-4-1, libwebkitgtk-6.0-4
Maintainer: alyoxx <https://github.com/alyoxx/quartz>
Description: Ultra-light Apple-inspired Linux browser
 Quartz is a fast, quiet Linux web browser built natively on GTK4 and WebKitGTK 6.0.
EOF

mkdir -p dist
dpkg-deb --build "$BUILD_ROOT" "dist/quartz-browser_amd64.deb"
echo "[deb] Built dist/quartz-browser_amd64.deb"