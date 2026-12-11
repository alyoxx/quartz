#!/usr/bin/env bash
set -euo pipefail

echo "[AppImage] Building binary..."
cargo build --release

APPDIR="dist/Quartz.AppDir"
rm -rf "$APPDIR"
mkdir -p "$APPDIR/usr/bin"
mkdir -p "$APPDIR/usr/share/applications"
mkdir -p "$APPDIR/usr/share/icons/hicolor/scalable/apps"

install -m 755 "target/release/quartz-browser" "$APPDIR/usr/bin/quartz-browser"
ln -sf quartz-browser "$APPDIR/usr/bin/qb"
install -m 644 "packaging/quartz-browser.desktop" "$APPDIR/quartz-browser.desktop"
install -m 644 "packaging/quartz-browser.desktop" "$APPDIR/usr/share/applications/quartz-browser.desktop"
install -m 644 "packaging/quartz-browser.svg" "$APPDIR/quartz-browser.svg"
install -m 644 "packaging/quartz-browser.svg" "$APPDIR/usr/share/icons/hicolor/scalable/apps/quartz-browser.svg"

cat << 'EOF' > "$APPDIR/AppRun"
#!/usr/bin/env bash
HERE="$(dirname "$(readlink -f "${0}")")"
export PATH="$HERE/usr/bin:$PATH"
exec "$HERE/usr/bin/quartz-browser" "$@"
EOF
chmod +x "$APPDIR/AppRun"

APPIMAGETOOL="appimagetool"
if ! command -v appimagetool >/dev/null 2>&1; then
  mkdir -p dist/tools
  APPIMAGETOOL="dist/tools/appimagetool-x86_64.AppImage"
  if [ ! -f "$APPIMAGETOOL" ]; then
    curl -fsSL -o "$APPIMAGETOOL" "https://github.com/AppImage/appimagetool/releases/download/continuous/appimagetool-x86_64.AppImage"
    chmod +x "$APPIMAGETOOL"
  fi
fi

mkdir -p dist
ARCH=x86_64 "$APPIMAGETOOL" --appimage-extract-and-run "$APPDIR" "dist/Quartz-Browser-x86_64.AppImage"
chmod +x "dist/Quartz-Browser-x86_64.AppImage"
echo "[AppImage] Built dist/Quartz-Browser-x86_64.AppImage"