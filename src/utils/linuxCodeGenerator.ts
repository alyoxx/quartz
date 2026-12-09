import { AccentPreset, MemoryConfig, SearchEngine } from '../types/browser';

export type CodeLanguage = 'rust' | 'c';

export interface GeneratedLinuxFiles {
  manifestName: string;
  manifestCode: string;
  mainName: string;
  mainCode: string;
  styleName: string;
  styleCode: string;
  desktopName: string;
  desktopCode: string;
  installerName: string;
  installerCode: string;
  uninstallerName: string;
  uninstallerCode: string;
}

export const ACCENT_HEX: Record<AccentPreset, { light: string; dark: string; labelAr: string; labelEn: string }> = {
  blue: { light: '#0071E3', dark: '#0A84FF', labelAr: 'أزرق أبل', labelEn: 'Apple Blue' },
  emerald: { light: '#16A34A', dark: '#30D158', labelAr: 'أخضر زمردي', labelEn: 'Emerald' },
  amber: { light: '#D97706', dark: '#FF9F0A', labelAr: 'عنبر دافئ', labelEn: 'Amber' },
  rose: { light: '#E11D48', dark: '#FF375F', labelAr: 'ياقوتي', labelEn: 'Crimson' },
  graphite: { light: '#52525B', dark: '#A1A1AA', labelAr: 'غرافيت صافي', labelEn: 'Graphite' },
};

export function calculateProjectedRam(config: MemoryConfig, tabCount = 10) {
  const baseBrowserMb =
    config.allocator === 'mimalloc' ? 14 : config.allocator === 'jemalloc' ? 16 : 21;
  const processBaseMb = config.processModel === 'shared' ? 22 : 44;
  const gpuOverheadMb = config.disableWebGL ? 4 : config.waylandZeroCopy ? 7 : 12;
  const shieldFactor = config.extensions.rocketZeroJs
    ? 0.16
    : config.adShield
      ? 0.58
      : 1.0;

  const idleMb = Number((baseBrowserMb + processBaseMb + gpuOverheadMb).toFixed(1));
  const activeTabMb = Number(
    ((config.processModel === 'shared' ? 14.5 : 28.0) * shieldFactor).toFixed(1)
  );

  const activeTabs = config.sleepSeconds === 15 ? 1 : config.sleepSeconds === 60 ? 2 : 4;
  const frozenTabs = Math.max(0, tabCount - activeTabs);
  const tenTabsMb = Number((idleMb + activeTabs * activeTabMb + frozenTabs * 0.4).toFixed(1));
  const coldStartMs = config.waylandZeroCopy ? 118 : 165;

  return {
    idleMb,
    activeTabMb,
    tenTabsMb,
    coldStartMs,
  };
}

function buildSvgIcon(accentHex: string): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
  <defs>
    <linearGradient id="qbg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${accentHex}"/>
      <stop offset="100%" stop-color="#0D1117"/>
    </linearGradient>
    <linearGradient id="qring" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.96"/>
      <stop offset="100%" stop-color="#E5E7EB" stop-opacity="0.88"/>
    </linearGradient>
  </defs>
  <rect x="8" y="8" width="112" height="112" rx="28" fill="url(#qbg)"/>
  <circle cx="64" cy="64" r="34" fill="none" stroke="url(#qring)" stroke-width="11"/>
  <path d="M68 68 L94 94" stroke="#FFFFFF" stroke-width="11" stroke-linecap="round"/>
</svg>`;
}

const DESKTOP_ENTRY = `[Desktop Entry]
Version=1.0
Type=Application
Name=Quartz Browser
GenericName=Web Browser
Comment=Ultra-light Apple-style Linux browser with multi-engine search
Exec=__BIN_PATH__ %U
Icon=quartz-browser
Terminal=false
Categories=Network;WebBrowser;
MimeType=text/html;text/xml;application/xhtml+xml;x-scheme-handler/http;x-scheme-handler/https;
StartupNotify=true
StartupWMClass=dev.quartz.LinuxBrowser
Keywords=internet;web;browser;lightweight;search;`;

const UNINSTALL_SCRIPT = `#!/usr/bin/env bash
set -euo pipefail

echo "Removing Quartz Browser..."
rm -f "$HOME/.local/bin/quartz-browser"
if command -v sudo >/dev/null 2>&1 && [ -f /usr/local/bin/quartz-browser ]; then
  sudo rm -f /usr/local/bin/quartz-browser || true
fi
rm -f "$HOME/.local/share/applications/quartz-browser.desktop"
rm -f "$HOME/.local/share/icons/hicolor/scalable/apps/quartz-browser.svg"
rm -rf "\${XDG_CACHE_HOME:-$HOME/.cache}/quartz-browser-build"
command -v update-desktop-database >/dev/null 2>&1 && update-desktop-database "$HOME/.local/share/applications" || true
echo "Quartz Browser cleanly uninstalled."`;

function buildAutoInstallerScript(
  lang: CodeLanguage,
  manifestName: string,
  manifestCode: string,
  mainName: string,
  mainCode: string,
  styleName: string,
  styleCode: string,
  accentHex: string
): string {
  const buildStep =
    lang === 'rust'
      ? `if ! command -v cargo >/dev/null 2>&1; then
  echo "[2/5] Installing Rust toolchain (rustup)..."
  curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh -s -- -y
  export PATH="$HOME/.cargo/bin:$PATH"
fi

echo "[3/5] Compiling Quartz Browser with LTO & ${manifestCode.includes('mimalloc') ? 'mimalloc' : 'native'} optimization..."
cargo build --release
BIN_SRC="target/release/quartz-browser"`
      : `echo "[3/5] Compiling Quartz Browser (C23 + WebKitGTK 6.0)..."
make
BIN_SRC="./quartz"`;

  return `#!/usr/bin/env bash
set -euo pipefail

echo "=================================================="
echo "  Quartz Browser — Auto-Detecting Linux Installer"
echo "=================================================="

SUDO=""
if [ "\${EUID:-$(id -u)}" -ne 0 ] && command -v sudo >/dev/null 2>&1; then
  SUDO="sudo"
fi

DISTRO_ID="unknown"
DISTRO_LIKE=""
if [ -f /etc/os-release ]; then
  . /etc/os-release
  DISTRO_ID="\${ID:-unknown}"
  DISTRO_LIKE="\${ID_LIKE:-}"
fi

echo "[1/5] Detected Linux distribution: \${PRETTY_NAME:-$DISTRO_ID}"

install_deps() {
  case "$DISTRO_ID" in
    ubuntu|debian|linuxmint|pop|elementary|zorin|neon|kali)
      $SUDO apt-get update -qq
      $SUDO apt-get install -y libgtk-4-dev libwebkitgtk-6.0-dev build-essential pkg-config curl desktop-file-utils
      ;;
    arch|manjaro|endeavouros|cachyos|garuda|artix)
      $SUDO pacman -Sy --noconfirm --needed gtk4 webkitgtk-6.0 base-devel pkgconf curl desktop-file-utils
      ;;
    fedora|nobara|rhel|centos|rocky|almalinux)
      $SUDO dnf install -y gtk4-devel webkitgtk6.0-devel gcc gcc-c++ pkgconf-pkg-config curl desktop-file-utils
      ;;
    opensuse*|suse*)
      $SUDO zypper install -y gtk4-devel webkitgtk6-devel gcc pkg-config curl desktop-file-utils
      ;;
    void)
      $SUDO xbps-install -Sy gtk4-devel webkit2gtk-devel base-devel pkg-config curl desktop-file-utils
      ;;
    alpine)
      $SUDO apk add gtk4.0-dev webkit2gtk-6.0-dev build-base pkgconf curl desktop-file-utils
      ;;
    *)
      if echo "$DISTRO_LIKE" | grep -qiE "debian|ubuntu"; then
        $SUDO apt-get update -qq
        $SUDO apt-get install -y libgtk-4-dev libwebkitgtk-6.0-dev build-essential pkg-config curl desktop-file-utils
      elif echo "$DISTRO_LIKE" | grep -qi "arch"; then
        $SUDO pacman -Sy --noconfirm --needed gtk4 webkitgtk-6.0 base-devel pkgconf curl desktop-file-utils
      elif echo "$DISTRO_LIKE" | grep -qiE "fedora|rhel"; then
        $SUDO dnf install -y gtk4-devel webkitgtk6.0-devel gcc gcc-c++ pkgconf-pkg-config curl desktop-file-utils
      else
        echo "Warning: Unrecognized distro ($DISTRO_ID). Ensure GTK4 + WebKitGTK 6.0 dev headers are installed."
      fi
      ;;
  esac
}

install_deps

BUILD_DIR="\${XDG_CACHE_HOME:-$HOME/.cache}/quartz-browser-build"
mkdir -p "$BUILD_DIR/src"
cd "$BUILD_DIR"

cat << 'EOF' > ${manifestName}
${manifestCode}
EOF

cat << 'EOF' > ${styleName}
${styleCode}
EOF

cat << 'EOF' > ${mainName}
${mainCode}
EOF

${buildStep}

echo "[4/5] Installing Quartz Browser binary & desktop icon..."
INSTALL_BIN_DIR="$HOME/.local/bin"
mkdir -p "$INSTALL_BIN_DIR"
install -m 755 "$BIN_SRC" "$INSTALL_BIN_DIR/quartz-browser"
BIN_PATH="$INSTALL_BIN_DIR/quartz-browser"

if [ -n "$SUDO" ] && [ -d /usr/local/bin ]; then
  if $SUDO install -m 755 "$BIN_SRC" /usr/local/bin/quartz-browser 2>/dev/null; then
    BIN_PATH="/usr/local/bin/quartz-browser"
  fi
fi

ICON_DIR="$HOME/.local/share/icons/hicolor/scalable/apps"
mkdir -p "$ICON_DIR"
cat << 'EOF' > "$ICON_DIR/quartz-browser.svg"
${buildSvgIcon(accentHex)}
EOF

echo "[5/5] Registering Quartz Browser in Linux Applications Menu..."
APP_DIR="$HOME/.local/share/applications"
mkdir -p "$APP_DIR"
cat << EOF > "$APP_DIR/quartz-browser.desktop"
${DESKTOP_ENTRY.replace('__BIN_PATH__', '$BIN_PATH')}
EOF

chmod +x "$APP_DIR/quartz-browser.desktop"
command -v update-desktop-database >/dev/null 2>&1 && update-desktop-database "$APP_DIR" || true
command -v gtk-update-icon-cache >/dev/null 2>&1 && gtk-update-icon-cache -f -t "$HOME/.local/share/icons/hicolor" 2>/dev/null || true

echo ""
echo "Success! Quartz Browser is installed and added to your Applications Menu."
echo "Launch anytime from your app launcher or by running: quartz-browser"
`;
}

export function generateLinuxProject(
  engines: SearchEngine[],
  defaultEngineId: string,
  config: MemoryConfig,
  lang: CodeLanguage,
  darkMode: boolean
): GeneratedLinuxFiles {
  const activeEngines = engines.filter((e) => e.enabled && e.id !== 'meta');
  const defaultEngine =
    activeEngines.find((e) => e.id === defaultEngineId) ||
    activeEngines[0] ||
    engines.find((e) => e.id === 'duckduckgo')!;

  const accent = ACCENT_HEX[config.accentPreset] || ACCENT_HEX.blue;
  const activeAccent = darkMode ? accent.dark : accent.light;

  const engineMatchArms = activeEngines
    .map((e) => {
      const tpl = e.urlTemplate.replace('{query}', '{}');
      return `        ("${e.bang}", "${e.name}", "${tpl}"),`;
    })
    .join('\n');

  const cssBlock = `/* Quartz Browser — Modern Apple-inspired GTK4 Theme (${config.accentPreset}) */
window.quartz-window {
  background-color: ${darkMode ? '#090a0d' : '#f5f5f7'};
  color: ${darkMode ? '#f5f5f7' : '#1d1d1f'};
}

headerbar.quartz-header {
  background-color: ${darkMode ? 'rgba(18, 20, 26, 0.90)' : 'rgba(255, 255, 255, 0.88)'};
  border-bottom: 1px solid ${darkMode ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.08)'};
  min-height: 48px;
  padding: 4px 12px;
}

entry.quartz-omnibox {
  background-color: ${darkMode ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.05)'};
  border: 1px solid ${darkMode ? 'rgba(255, 255, 255, 0.10)' : 'rgba(0, 0, 0, 0.08)'};
  border-radius: 12px;
  padding: 5px 14px;
  font-size: 13px;
}

entry.quartz-omnibox:focus-within {
  border-color: ${activeAccent};
  background-color: ${darkMode ? 'rgba(255, 255, 255, 0.12)' : '#ffffff'};
}

notebook.quartz-tabs > header {
  background-color: ${darkMode ? '#0c0e12' : '#ececef'};
  border-bottom: 1px solid ${darkMode ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.08)'};
  padding: 4px 8px 0 8px;
}

notebook.quartz-tabs > header tab {
  border-radius: 10px 10px 0 0;
  padding: 6px 12px;
  margin: 0 2px;
  font-size: 12px;
  font-weight: 500;
}

notebook.quartz-tabs > header tab:checked {
  background-color: ${darkMode ? '#181b22' : '#ffffff'};
  color: ${activeAccent};
}

button.quartz-nav {
  border-radius: 9px;
  padding: 5px 9px;
  font-size: 12px;
}`;

  const desktopPreview = DESKTOP_ENTRY.replace('__BIN_PATH__', '/usr/local/bin/quartz-browser');

  if (lang === 'c') {
    const cEngineEntries = activeEngines
      .map(
        (e) =>
          `    { "${e.bang}", "${e.name}", "${e.urlTemplate.replace('{query}', '%s')}" },`
      )
      .join('\n');

    const cMain = `/* Quartz Daily-Driver Browser — C23 + GTK4 + WebKitGTK 6.0 */
#include <gtk/gtk.h>
#include <webkit/webkit.h>
#include <string.h>
#include <stdio.h>

typedef struct {
    const char *bang;
    const char *name;
    const char *url_fmt;
} SearchEngine;

static const SearchEngine ENGINES[] = {
${cEngineEntries}
};

static const char *DEFAULT_URL_FMT = "${defaultEngine.urlTemplate.replace('{query}', '%s')}";

typedef struct {
    GtkNotebook *notebook;
    GtkEntry *omnibox;
} AppShell;

static WebKitWebView *current_webview(AppShell *shell) {
    int page = gtk_notebook_get_current_page(shell->notebook);
    if (page < 0) return NULL;
    return WEBKIT_WEB_VIEW(gtk_notebook_get_nth_page(shell->notebook, page));
}

static gchar *resolve_omnibox_url(const char *input) {
    if (g_str_has_prefix(input, "http://") || g_str_has_prefix(input, "https://")) {
        return g_strdup(input);
    }
    if (strchr(input, '.') != NULL && strchr(input, ' ') == NULL) {
        return g_strdup_printf("https://%s", input);
    }
    size_t count = sizeof(ENGINES) / sizeof(ENGINES[0]);
    for (size_t i = 0; i < count; i++) {
        size_t len = strlen(ENGINES[i].bang);
        if (g_str_has_prefix(input, ENGINES[i].bang) && input[len] == ' ') {
            g_autofree gchar *enc = g_uri_escape_string(input + len + 1, NULL, TRUE);
            return g_strdup_printf(ENGINES[i].url_fmt, enc);
        }
    }
    g_autofree gchar *enc = g_uri_escape_string(input, NULL, TRUE);
    return g_strdup_printf(DEFAULT_URL_FMT, enc);
}

static void on_close_tab(GtkButton *btn, gpointer user_data) {
    GtkWidget *page_widget = GTK_WIDGET(g_object_get_data(G_OBJECT(btn), "tab-page"));
    GtkNotebook *nb = GTK_NOTEBOOK(user_data);
    if (gtk_notebook_get_n_pages(nb) > 1) {
        int idx = gtk_notebook_page_num(nb, page_widget);
        if (idx >= 0) gtk_notebook_remove_page(nb, idx);
    }
}

static void on_title_changed(WebKitWebView *wv, GParamSpec *pspec, gpointer user_data) {
    (void)pspec;
    GtkLabel *lbl = GTK_LABEL(user_data);
    const char *title = webkit_web_view_get_title(wv);
    gtk_label_set_text(lbl, (title && *title) ? title : "New Tab");
}

static void open_new_tab(AppShell *shell, const char *uri) {
    WebKitSettings *settings = webkit_settings_new();
    webkit_settings_set_enable_webgl(settings, ${config.disableWebGL ? 'FALSE' : 'TRUE'});
    webkit_settings_set_enable_javascript(settings, ${config.extensions.rocketZeroJs ? 'FALSE' : 'TRUE'});
    webkit_settings_set_enable_page_cache(settings, FALSE);
    webkit_settings_set_enable_smooth_scrolling(settings, TRUE);

    GtkWidget *wv = webkit_web_view_new_with_settings(settings);
    GtkWidget *tab_box = gtk_box_new(GTK_ORIENTATION_HORIZONTAL, 6);
    GtkWidget *tab_label = gtk_label_new("New Tab");
    gtk_label_set_max_width_chars(GTK_LABEL(tab_label), 20);
    gtk_label_set_ellipsize(GTK_LABEL(tab_label), PANGO_ELLIPSIZE_END);
    GtkWidget *close_btn = gtk_button_new_from_icon_name("window-close-symbolic");
    gtk_button_set_has_frame(GTK_BUTTON(close_btn), FALSE);

    g_object_set_data(G_OBJECT(close_btn), "tab-page", wv);
    g_signal_connect(close_btn, "clicked", G_CALLBACK(on_close_tab), shell->notebook);
    g_signal_connect(wv, "notify::title", G_CALLBACK(on_title_changed), tab_label);

    gtk_box_append(GTK_BOX(tab_box), tab_label);
    gtk_box_append(GTK_BOX(tab_box), close_btn);

    int idx = gtk_notebook_append_page(shell->notebook, wv, tab_box);
    gtk_notebook_set_tab_reorderable(shell->notebook, wv, TRUE);
    gtk_notebook_set_current_page(shell->notebook, idx);
    webkit_web_view_load_uri(WEBKIT_WEB_VIEW(wv), uri);
}

static void on_entry_activate(GtkEntry *entry, gpointer user_data) {
    AppShell *shell = (AppShell *)user_data;
    WebKitWebView *wv = current_webview(shell);
    if (!wv) return;
    g_autofree gchar *uri = resolve_omnibox_url(gtk_editable_get_text(GTK_EDITABLE(entry)));
    webkit_web_view_load_uri(wv, uri);
}

static void on_new_tab_btn(GtkButton *btn, gpointer user_data) {
    (void)btn;
    open_new_tab((AppShell *)user_data, "${defaultEngine.urlTemplate.replace('{query}', 'Linux')}");
}

static void on_back(GtkButton *b, gpointer d) { (void)b; WebKitWebView *w = current_webview((AppShell*)d); if (w) webkit_web_view_go_back(w); }
static void on_fwd(GtkButton *b, gpointer d) { (void)b; WebKitWebView *w = current_webview((AppShell*)d); if (w) webkit_web_view_go_forward(w); }
static void on_reload(GtkButton *b, gpointer d) { (void)b; WebKitWebView *w = current_webview((AppShell*)d); if (w) webkit_web_view_reload(w); }

static void on_activate(GtkApplication *app, gpointer user_data) {
    (void)user_data;
    WebKitWebContext *ctx = webkit_web_context_get_default();
    webkit_web_context_set_cache_model(ctx, WEBKIT_CACHE_MODEL_DOCUMENT_VIEWER);

    WebKitMemoryPressureSettings *mem = webkit_memory_pressure_settings_new();
    webkit_memory_pressure_settings_set_memory_limit(mem, ${config.cacheLimitMb + 128});
    webkit_memory_pressure_settings_set_poll_interval(mem, 2.0);
    webkit_memory_pressure_settings_set_kill_threshold(mem, 0.90);
    webkit_network_session_set_memory_pressure_settings(mem);

    GtkCssProvider *provider = gtk_css_provider_new();
    gtk_css_provider_load_from_path(provider, "style.css");
    gtk_style_context_add_provider_for_display(gdk_display_get_default(), GTK_STYLE_PROVIDER(provider), GTK_STYLE_PROVIDER_PRIORITY_APPLICATION);

    GtkWidget *window = gtk_application_window_new(app);
    gtk_window_set_title(GTK_WINDOW(window), "Quartz");
    gtk_window_set_default_size(GTK_WINDOW(window), 1280, 840);
    gtk_widget_add_css_class(window, "quartz-window");

    GtkWidget *header = gtk_header_bar_new();
    gtk_widget_add_css_class(header, "quartz-header");

    GtkWidget *notebook = gtk_notebook_new();
    gtk_widget_add_css_class(notebook, "quartz-tabs");
    gtk_notebook_set_scrollable(GTK_NOTEBOOK(notebook), TRUE);

    GtkWidget *entry = gtk_entry_new();
    gtk_widget_add_css_class(entry, "quartz-omnibox");
    gtk_widget_set_hexpand(entry, TRUE);
    gtk_entry_set_placeholder_text(GTK_ENTRY(entry), "Search (!ddg, !g, !b, !arch) or enter URL");

    AppShell *shell = g_new0(AppShell, 1);
    shell->notebook = GTK_NOTEBOOK(notebook);
    shell->omnibox = GTK_ENTRY(entry);

    GtkWidget *back = gtk_button_new_from_icon_name("go-previous-symbolic");
    GtkWidget *fwd = gtk_button_new_from_icon_name("go-next-symbolic");
    GtkWidget *reload = gtk_button_new_from_icon_name("view-refresh-symbolic");
    GtkWidget *new_tab = gtk_button_new_from_icon_name("tab-new-symbolic");
    gtk_widget_add_css_class(back, "quartz-nav");
    gtk_widget_add_css_class(fwd, "quartz-nav");
    gtk_widget_add_css_class(reload, "quartz-nav");
    gtk_widget_add_css_class(new_tab, "quartz-nav");

    g_signal_connect(back, "clicked", G_CALLBACK(on_back), shell);
    g_signal_connect(fwd, "clicked", G_CALLBACK(on_fwd), shell);
    g_signal_connect(reload, "clicked", G_CALLBACK(on_reload), shell);
    g_signal_connect(new_tab, "clicked", G_CALLBACK(on_new_tab_btn), shell);
    g_signal_connect(entry, "activate", G_CALLBACK(on_entry_activate), shell);

    gtk_header_bar_pack_start(GTK_HEADER_BAR(header), back);
    gtk_header_bar_pack_start(GTK_HEADER_BAR(header), fwd);
    gtk_header_bar_pack_start(GTK_HEADER_BAR(header), reload);
    gtk_header_bar_set_title_widget(GTK_HEADER_BAR(header), entry);
    gtk_header_bar_pack_end(GTK_HEADER_BAR(header), new_tab);

    gtk_window_set_titlebar(GTK_WINDOW(window), header);
    gtk_window_set_child(GTK_WINDOW(window), notebook);

    open_new_tab(shell, "${defaultEngine.urlTemplate.replace('{query}', 'Linux')}");
    gtk_window_present(GTK_WINDOW(window));
}

int main(int argc, char **argv) {
    g_autoptr(GtkApplication) app = gtk_application_new("dev.quartz.LinuxBrowser", G_APPLICATION_DEFAULT_FLAGS);
    g_signal_connect(app, "activate", G_CALLBACK(on_activate), NULL);
    return g_application_run(G_APPLICATION(app), argc, argv);
}`;

    const makefile = `CC = gcc
CFLAGS = -O3 -march=native -flto -Wall -Wextra $(shell pkg-config --cflags gtk4 webkitgtk-6.0)
LDFLAGS = -flto $(shell pkg-config --libs gtk4 webkitgtk-6.0)

quartz: main.c
\t$(CC) main.c -o quartz $(CFLAGS) $(LDFLAGS)
\tstrip --strip-all quartz`;

    return {
      manifestName: 'Makefile',
      manifestCode: makefile,
      mainName: 'main.c',
      mainCode: cMain,
      styleName: 'style.css',
      styleCode: cssBlock,
      desktopName: 'quartz-browser.desktop',
      desktopCode: desktopPreview,
      installerName: 'install-quartz.sh',
      installerCode: buildAutoInstallerScript(
        'c',
        'Makefile',
        makefile,
        'main.c',
        cMain,
        'style.css',
        cssBlock,
        activeAccent
      ),
      uninstallerName: 'uninstall-quartz.sh',
      uninstallerCode: UNINSTALL_SCRIPT,
    };
  }

  const cargoToml = `[package]
name = "quartz-browser"
version = "0.3.0"
edition = "2021"

[dependencies]
gtk4 = { version = "0.9", features = ["v4_12"] }
webkit6 = "0.4"
${config.allocator === 'mimalloc' ? 'mimalloc = { version = "0.1", default-features = false }' : ''}
${config.allocator === 'jemalloc' ? 'tikv-jemallocator = "0.6"' : ''}

[profile.release]
opt-level = 3
lto = "fat"
codegen-units = 1
panic = "abort"
strip = "symbols"`;

  const cookieCss = config.extensions.cookieKiller
    ? `[class*="cookie"], [id*="cookie"], [class*="consent"], #onetrust-banner-sdk { display: none !important; }`
    : '';
  const darkWebCss = config.extensions.forceDarkWeb
    ? `html { filter: invert(0.92) hue-rotate(180deg); background: #0b0c0e !important; } img, video { filter: invert(1) hue-rotate(180deg); }`
    : '';
  const injectedStyle = `${cookieCss} ${darkWebCss}`.trim();

  const rustMain = `// Quartz Daily-Driver Browser — Native Rust + GTK4 + WebKitGTK 6.0 (${config.allocator})
use gtk4 as gtk;
use gtk::prelude::*;
use gtk::{
    Application, ApplicationWindow, Box as GtkBox, Button, CssProvider, Entry, HeaderBar, Label,
    Notebook, Orientation,
};
use std::cell::RefCell;
use std::fs::{self, OpenOptions};
use std::io::Write;
use std::path::PathBuf;
use std::rc::Rc;
use std::time::{Duration, Instant};
use webkit6 as webkit;
use webkit::prelude::*;
use webkit::{
    CacheModel, MemoryPressureSettings, NetworkSession, Settings, UserContentInjectedFrames,
    UserContentManager, UserStyleLevel, UserStyleSheet, WebContext, WebView,
};

${
  config.allocator === 'mimalloc'
    ? `#[global_allocator]
static GLOBAL: mimalloc::MiMalloc = mimalloc::MiMalloc;`
    : config.allocator === 'jemalloc'
      ? `#[global_allocator]
static GLOBAL: tikv_jemallocator::Jemalloc = tikv_jemallocator::Jemalloc;`
      : `// Using system glibc allocator`
}

const ENGINES: &[(&str, &str, &str)] = &[
${engineMatchArms}
];

const DEFAULT_URL_TEMPLATE: &str = "${defaultEngine.urlTemplate.replace('{query}', '{}')}";
const IDLE_SLEEP_SECS: u64 = ${config.sleepSeconds};
const INJECTED_USER_CSS: &str = ${JSON.stringify(injectedStyle)};

struct TabEntry {
    webview: WebView,
    last_active: Instant,
    frozen: bool,
    saved_uri: String,
}

fn resolve_query(raw: &str) -> String {
    let trimmed = raw.trim();
    if trimmed.starts_with("http://") || trimmed.starts_with("https://") {
        return trimmed.to_string();
    }
    if trimmed.contains('.') && !trimmed.contains(' ') {
        return format!("https://{}", trimmed);
    }
    for (bang, _name, template) in ENGINES {
        if let Some(rest) = trimmed.strip_prefix(bang) {
            if let Some(query) = rest.strip_prefix(' ') {
                let encoded = gtk::glib::Uri::escape_string(query.trim(), None, true);
                return template.replacen("{}", encoded.as_str(), 1);
            }
        }
    }
    let encoded = gtk::glib::Uri::escape_string(trimmed, None, true);
    DEFAULT_URL_TEMPLATE.replacen("{}", encoded.as_str(), 1)
}

fn bookmarks_path() -> PathBuf {
    let base = std::env::var("XDG_CONFIG_HOME")
        .map(PathBuf::from)
        .unwrap_or_else(|_| PathBuf::from(std::env::var("HOME").unwrap_or_default()).join(".config"));
    let dir = base.join("quartz-browser");
    let _ = fs::create_dir_all(&dir);
    dir.join("bookmarks.txt")
}

fn build_settings() -> Settings {
    let settings = Settings::new();
    settings.set_enable_webgl(${!config.disableWebGL});
    settings.set_enable_javascript(${!config.extensions.rocketZeroJs});
    settings.set_enable_page_cache(false);
    settings.set_enable_smooth_scrolling(true);
    settings.set_javascript_can_open_windows_automatically(false);
    settings
}

fn build_user_content() -> UserContentManager {
    let ucm = UserContentManager::new();
    if !INJECTED_USER_CSS.is_empty() {
        let sheet = UserStyleSheet::new(
            INJECTED_USER_CSS,
            UserContentInjectedFrames::AllFrames,
            UserStyleLevel::User,
            &[],
            &[],
        );
        ucm.add_style_sheet(&sheet);
    }
    ucm
}

fn apply_apple_css() {
    let provider = CssProvider::new();
    provider.load_from_string(include_str!("style.css"));
    if let Some(display) = gtk::gdk::Display::default() {
        gtk::style_context_add_provider_for_display(
            &display,
            &provider,
            gtk::STYLE_PROVIDER_PRIORITY_APPLICATION,
        );
    }
}

fn create_tab(
    notebook: &Notebook,
    omnibox: &Entry,
    tabs: &Rc<RefCell<Vec<TabEntry>>>,
    session: &NetworkSession,
    context: &WebContext,
    uri: &str,
) {
    let ucm = build_user_content();
    let webview = WebView::builder()
        .web_context(context)
        .network_session(session)
        .user_content_manager(&ucm)
        .settings(&build_settings())
        .build();
    webview.set_vexpand(true);
    webview.load_uri(uri);

    let tab_header = GtkBox::new(Orientation::Horizontal, 6);
    let label = Label::new(Some("New Tab"));
    label.set_max_width_chars(20);
    label.set_ellipsize(gtk::pango::EllipsizeMode::End);

    let close_btn = Button::from_icon_name("window-close-symbolic");
    close_btn.set_has_frame(false);

    tab_header.append(&label);
    tab_header.append(&close_btn);

    let page_num = notebook.append_page(&webview, Some(&tab_header));
    notebook.set_tab_reorderable(&webview, true);
    notebook.set_current_page(Some(page_num));

    let label_ref = label.clone();
    webview.connect_title_notify(move |wv| {
        if let Some(title) = wv.title() {
            if !title.is_empty() {
                label_ref.set_text(&title);
            }
        }
    });

    let omnibox_ref = omnibox.clone();
    let nb_ref = notebook.clone();
    webview.connect_uri_notify(move |wv| {
        if let Some(curr) = nb_ref.current_page() {
            if nb_ref.nth_page(Some(curr)).as_ref() == Some(wv.upcast_ref()) {
                if let Some(u) = wv.uri() {
                    omnibox_ref.set_text(&u);
                }
            }
        }
    });

    let nb_close = notebook.clone();
    let wv_close = webview.clone();
    let tabs_close = tabs.clone();
    close_btn.connect_clicked(move |_| {
        if nb_close.n_pages() > 1 {
            if let Some(idx) = nb_close.page_num(&wv_close) {
                nb_close.remove_page(Some(idx));
                tabs_close.borrow_mut().retain(|t| t.webview != wv_close);
            }
        }
    });

    tabs.borrow_mut().push(TabEntry {
        webview,
        last_active: Instant::now(),
        frozen: false,
        saved_uri: uri.to_string(),
    });
}

fn main() {
    let app = Application::builder()
        .application_id("dev.quartz.LinuxBrowser")
        .build();

    app.connect_activate(|app| {
        apply_apple_css();

        let mut mem = MemoryPressureSettings::new();
        mem.set_memory_limit(${config.cacheLimitMb + 128});
        mem.set_poll_interval(2.0);
        mem.set_kill_threshold(0.90);

        let context: WebContext = gtk::glib::Object::builder::<WebContext>()
            .property("memory-pressure-settings", &mem)
            .build();
        context.set_cache_model(CacheModel::DocumentViewer);

        let data_dir = std::env::var("XDG_DATA_HOME")
            .unwrap_or_else(|_| format!("{}/.local/share", std::env::var("HOME").unwrap_or_default()));
        let session = NetworkSession::new(
            Some(&format!("{}/quartz-browser/data", data_dir)),
            Some(&format!("{}/quartz-browser/cache", data_dir)),
        );

        let window = ApplicationWindow::builder()
            .application(app)
            .title("Quartz")
            .default_width(1280)
            .default_height(840)
            .build();
        window.add_css_class("quartz-window");

        let header = HeaderBar::new();
        header.add_css_class("quartz-header");

        let back_btn = Button::from_icon_name("go-previous-symbolic");
        let fwd_btn = Button::from_icon_name("go-next-symbolic");
        let reload_btn = Button::from_icon_name("view-refresh-symbolic");
        let star_btn = Button::from_icon_name("starred-symbolic");
        let new_tab_btn = Button::from_icon_name("tab-new-symbolic");
        for b in [&back_btn, &fwd_btn, &reload_btn, &star_btn, &new_tab_btn] {
            b.add_css_class("quartz-nav");
        }

        let omnibox = Entry::builder()
            .placeholder_text("Search (!ddg, !g, !b, !arch, !gh) or enter URL...")
            .hexpand(true)
            .build();
        omnibox.add_css_class("quartz-omnibox");

        header.pack_start(&back_btn);
        header.pack_start(&fwd_btn);
        header.pack_start(&reload_btn);
        header.set_title_widget(Some(&omnibox));
        header.pack_end(&new_tab_btn);
        header.pack_end(&star_btn);
        window.set_titlebar(Some(&header));

        let notebook = Notebook::new();
        notebook.add_css_class("quartz-tabs");
        notebook.set_scrollable(true);

        let tabs: Rc<RefCell<Vec<TabEntry>>> = Rc::new(RefCell::new(Vec::new()));
        let home_url = "${defaultEngine.urlTemplate.replace('{query}', 'Linux')}";
        create_tab(&notebook, &omnibox, &tabs, &session, &context, home_url);

        let nb_back = notebook.clone();
        back_btn.connect_clicked(move |_| {
            if let Some(p) = nb_back.current_page().and_then(|i| nb_back.nth_page(Some(i))) {
                if let Ok(wv) = p.downcast::<WebView>() { wv.go_back(); }
            }
        });
        let nb_fwd = notebook.clone();
        fwd_btn.connect_clicked(move |_| {
            if let Some(p) = nb_fwd.current_page().and_then(|i| nb_fwd.nth_page(Some(i))) {
                if let Ok(wv) = p.downcast::<WebView>() { wv.go_forward(); }
            }
        });
        let nb_rel = notebook.clone();
        reload_btn.connect_clicked(move |_| {
            if let Some(p) = nb_rel.current_page().and_then(|i| nb_rel.nth_page(Some(i))) {
                if let Ok(wv) = p.downcast::<WebView>() { wv.reload(); }
            }
        });
        let nb_star = notebook.clone();
        star_btn.connect_clicked(move |_| {
            if let Some(p) = nb_star.current_page().and_then(|i| nb_star.nth_page(Some(i))) {
                if let Ok(wv) = p.downcast::<WebView>() {
                    if let Some(uri) = wv.uri() {
                        if let Ok(mut f) = OpenOptions::new().create(true).append(true).open(bookmarks_path()) {
                            let _ = writeln!(f, "{}", uri);
                        }
                    }
                }
            }
        });

        let nb_new = notebook.clone();
        let omni_new = omnibox.clone();
        let tabs_new = tabs.clone();
        let sess_new = session.clone();
        let ctx_new = context.clone();
        new_tab_btn.connect_clicked(move |_| {
            create_tab(&nb_new, &omni_new, &tabs_new, &sess_new, &ctx_new, home_url);
        });

        let nb_nav = notebook.clone();
        omnibox.connect_activate(move |entry| {
            let uri = resolve_query(entry.text().as_str());
            if let Some(p) = nb_nav.current_page().and_then(|i| nb_nav.nth_page(Some(i))) {
                if let Ok(wv) = p.downcast::<WebView>() { wv.load_uri(&uri); }
            }
        });

        let tabs_sw = tabs.clone();
        let omni_sw = omnibox.clone();
        notebook.connect_switch_page(move |_, page, _| {
            if let Ok(wv) = page.clone().downcast::<WebView>() {
                for t in tabs_sw.borrow_mut().iter_mut() {
                    if t.webview == wv {
                        t.last_active = Instant::now();
                        if t.frozen {
                            t.frozen = false;
                            wv.load_uri(&t.saved_uri);
                        }
                    }
                }
                if let Some(u) = wv.uri() {
                    omni_sw.set_text(&u);
                }
            }
        });

        let tabs_idle = tabs.clone();
        let nb_idle = notebook.clone();
        gtk::glib::timeout_add_local(Duration::from_secs(10), move || {
            let now = Instant::now();
            let current = nb_idle.current_page().and_then(|i| nb_idle.nth_page(Some(i)));
            for t in tabs_idle.borrow_mut().iter_mut() {
                let is_active = current.as_ref() == Some(t.webview.upcast_ref());
                if !is_active && !t.frozen && now.duration_since(t.last_active).as_secs() >= IDLE_SLEEP_SECS {
                    if let Some(u) = t.webview.uri() {
                        t.saved_uri = u.to_string();
                    }
                    t.webview.terminate_web_process();
                    t.frozen = true;
                }
            }
            gtk::glib::ControlFlow::Continue
        });

        window.set_child(Some(&notebook));
        window.present();
    });

    app.run();
}`;

  return {
    manifestName: 'Cargo.toml',
    manifestCode: cargoToml,
    mainName: 'src/main.rs',
    mainCode: rustMain,
    styleName: 'src/style.css',
    styleCode: cssBlock,
    desktopName: 'quartz-browser.desktop',
    desktopCode: desktopPreview,
    installerName: 'install-quartz.sh',
    installerCode: buildAutoInstallerScript(
      'rust',
      'Cargo.toml',
      cargoToml,
      'src/main.rs',
      rustMain,
      'src/style.css',
      cssBlock,
      activeAccent
    ),
    uninstallerName: 'uninstall-quartz.sh',
    uninstallerCode: UNINSTALL_SCRIPT,
  };
}
