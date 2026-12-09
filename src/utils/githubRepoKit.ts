export const GITHUB_OWNER = 'alyoxx';
export const GITHUB_REPO = 'quartz';
export const GITHUB_REPO_SLUG = `${GITHUB_OWNER}/${GITHUB_REPO}`;
export const GITHUB_REPO_URL = `https://github.com/${GITHUB_REPO_SLUG}`;
export const GITHUB_RELEASES_URL = `${GITHUB_REPO_URL}/releases/latest`;
export const GITHUB_RAW_INSTALL_URL = `https://raw.githubusercontent.com/${GITHUB_REPO_SLUG}/main/install.sh`;
export const GITHUB_INSTALL_COMMAND = `curl -fsSL ${GITHUB_RAW_INSTALL_URL} | bash`;

export interface GitHubRepoKit {
  readmeMd: string;
  installSh: string;
  releaseYml: string;
  buildDebSh: string;
  buildRpmSh: string;
  buildAppImageSh: string;
  cargoToml: string;
  mainRs: string;
  styleCss: string;
  desktopFile: string;
  svgIcon: string;
  setupRepoSh: string;
}

const SVG_ICON = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
  <defs>
    <linearGradient id="qbg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0A84FF"/>
      <stop offset="100%" stop-color="#1A73E8"/>
    </linearGradient>
    <linearGradient id="qring" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.98"/>
      <stop offset="100%" stop-color="#E8F0FE" stop-opacity="0.9"/>
    </linearGradient>
  </defs>
  <rect x="8" y="8" width="112" height="112" rx="28" fill="url(#qbg)"/>
  <circle cx="64" cy="64" r="33" fill="none" stroke="url(#qring)" stroke-width="11"/>
  <path d="M68 68 L94 94" stroke="#FFFFFF" stroke-width="11" stroke-linecap="round"/>
</svg>`;

const DESKTOP_FILE = `[Desktop Entry]
Version=1.0
Type=Application
Name=Quartz Browser
GenericName=Web Browser
Comment=Fast, quiet, ultra-light Linux browser
Exec=quartz-browser %U
Icon=quartz-browser
Terminal=false
Categories=Network;WebBrowser;
MimeType=text/html;text/xml;application/xhtml+xml;x-scheme-handler/http;x-scheme-handler/https;
StartupNotify=true
StartupWMClass=dev.quartz.LinuxBrowser
Keywords=internet;web;browser;lightweight;search;`;

const CARGO_TOML = `[package]
name = "quartz-browser"
version = "0.3.0"
edition = "2021"
description = "Fast, lightweight Linux browser with an Apple-inspired interface"
license = "MIT"
repository = "https://github.com/alyoxx/quartz"

[dependencies]
gtk4 = { version = "0.9", features = ["v4_12"] }
webkit6 = "0.4"
mimalloc = { version = "0.1", default-features = false }

[profile.release]
opt-level = 3
lto = "fat"
codegen-units = 1
panic = "abort"
strip = "symbols"`;

const STYLE_CSS = `/* Quartz Browser — Clean Apple & Google Inspired GTK4 Theme */
window.quartz-window {
  background-color: #f8f9fa;
  color: #1d1d1f;
}

headerbar.quartz-header {
  background-color: rgba(255, 255, 255, 0.90);
  border-bottom: 1px solid rgba(0, 0, 0, 0.08);
  min-height: 50px;
  padding: 6px 14px;
}

entry.quartz-omnibox {
  background-color: #f1f3f4;
  border: 1px solid transparent;
  border-radius: 999px;
  padding: 6px 16px;
  font-size: 13px;
}

entry.quartz-omnibox:focus-within {
  background-color: #ffffff;
  border-color: #1a73e8;
}

notebook.quartz-tabs > header {
  background-color: #f1f3f4;
  border-bottom: 1px solid rgba(0, 0, 0, 0.07);
  padding: 4px 10px 0 10px;
}

notebook.quartz-tabs > header tab {
  border-radius: 10px 10px 0 0;
  padding: 6px 14px;
  margin: 0 2px;
  font-size: 12px;
  font-weight: 500;
}

notebook.quartz-tabs > header tab:checked {
  background-color: #ffffff;
  color: #1a73e8;
}

button.quartz-nav {
  border-radius: 999px;
  padding: 6px 10px;
  font-size: 12px;
}`;

const MAIN_RS = `// Quartz Browser — Native Linux Browser (GTK4 + WebKitGTK 6.0)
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

#[global_allocator]
static GLOBAL: mimalloc::MiMalloc = mimalloc::MiMalloc;

const ENGINES: &[(&str, &str, &str)] = &[
    ("!ddg", "DuckDuckGo", "https://duckduckgo.com/?q={}"),
    ("!g", "Google", "https://www.google.com/search?q={}"),
    ("!b", "Brave", "https://search.brave.com/search?q={}"),
    ("!sp", "Startpage", "https://www.startpage.com/do/search?query={}"),
    ("!arch", "ArchWiki", "https://wiki.archlinux.org/index.php?search={}"),
    ("!gh", "GitHub", "https://github.com/search?q={}&type=repositories"),
    ("!wiki", "Wikipedia", "https://en.wikipedia.org/w/index.php?search={}"),
];

const DEFAULT_URL_TEMPLATE: &str = "https://duckduckgo.com/?q={}";
const IDLE_SLEEP_SECS: u64 = 60;
const COOKIE_SHIELD_CSS: &str =
    r#"[class*="cookie"], [id*="cookie"], [class*="consent"], #onetrust-banner-sdk { display: none !important; }"#;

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
    settings.set_enable_webgl(false);
    settings.set_enable_javascript(true);
    settings.set_enable_page_cache(false);
    settings.set_enable_smooth_scrolling(true);
    settings.set_javascript_can_open_windows_automatically(false);
    settings
}

fn build_user_content() -> UserContentManager {
    let ucm = UserContentManager::new();
    let sheet = UserStyleSheet::new(
        COOKIE_SHIELD_CSS,
        UserContentInjectedFrames::AllFrames,
        UserStyleLevel::User,
        &[],
        &[],
    );
    ucm.add_style_sheet(&sheet);
    ucm
}

fn apply_quartz_css() {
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
        apply_quartz_css();

        let mut mem = MemoryPressureSettings::new();
        mem.set_memory_limit(192);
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
        let home_url = "https://duckduckgo.com/?q=Quartz";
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

const BUILD_DEB_SH = `#!/usr/bin/env bash
set -euo pipefail

VERSION="\${1:-0.3.0}"
ARCH="amd64"
PKG_NAME="quartz-browser"
BUILD_ROOT="dist/deb/\${PKG_NAME}_\${VERSION}_\${ARCH}"

echo "[deb] Building binary..."
cargo build --release

rm -rf "$BUILD_ROOT"
mkdir -p "$BUILD_ROOT/DEBIAN"
mkdir -p "$BUILD_ROOT/usr/local/bin"
mkdir -p "$BUILD_ROOT/usr/share/applications"
mkdir -p "$BUILD_ROOT/usr/share/icons/hicolor/scalable/apps"

install -m 755 "target/release/quartz-browser" "$BUILD_ROOT/usr/local/bin/quartz-browser"
install -m 644 "packaging/quartz-browser.desktop" "$BUILD_ROOT/usr/share/applications/quartz-browser.desktop"
install -m 644 "packaging/quartz-browser.svg" "$BUILD_ROOT/usr/share/icons/hicolor/scalable/apps/quartz-browser.svg"

cat << EOF > "$BUILD_ROOT/DEBIAN/control"
Package: \${PKG_NAME}
Version: \${VERSION}
Section: web
Priority: optional
Architecture: \${ARCH}
Depends: libgtk-4-1, libwebkitgtk-6.0-4
Maintainer: alyoxx <https://github.com/alyoxx/quartz>
Description: Ultra-light Apple-inspired Linux browser
 Quartz is a fast, quiet Linux web browser built natively on GTK4 and WebKitGTK 6.0.
EOF

mkdir -p dist
dpkg-deb --build "$BUILD_ROOT" "dist/quartz-browser_amd64.deb"
echo "[deb] Built dist/quartz-browser_amd64.deb"`;

const BUILD_RPM_SH = `#!/usr/bin/env bash
set -euo pipefail

VERSION="\${1:-0.3.0}"
echo "[rpm] Building binary..."
cargo build --release

RPM_TOP="$PWD/dist/rpmbuild"
rm -rf "$RPM_TOP"
mkdir -p "$RPM_TOP"/{BUILD,RPMS,SOURCES,SPECS,SRPMS}

cat << EOF > "$RPM_TOP/SPECS/quartz-browser.spec"
Name:           quartz-browser
Version:        \${VERSION}
Release:        1%{?dist}
Summary:        Ultra-light Apple-inspired Linux web browser
License:        MIT
URL:            https://github.com/alyoxx/quartz
Requires:       gtk4, webkitgtk6.0

%description
Quartz is a fast, quiet Linux web browser built natively on GTK4 and WebKitGTK 6.0.

%install
mkdir -p %{buildroot}/usr/local/bin
mkdir -p %{buildroot}/usr/share/applications
mkdir -p %{buildroot}/usr/share/icons/hicolor/scalable/apps
install -m 755 $PWD/target/release/quartz-browser %{buildroot}/usr/local/bin/quartz-browser
install -m 644 $PWD/packaging/quartz-browser.desktop %{buildroot}/usr/share/applications/quartz-browser.desktop
install -m 644 $PWD/packaging/quartz-browser.svg %{buildroot}/usr/share/icons/hicolor/scalable/apps/quartz-browser.svg

%files
/usr/local/bin/quartz-browser
/usr/share/applications/quartz-browser.desktop
/usr/share/icons/hicolor/scalable/apps/quartz-browser.svg
EOF

rpmbuild --define "_topdir $RPM_TOP" -bb "$RPM_TOP/SPECS/quartz-browser.spec"
mkdir -p dist
cp "$RPM_TOP"/RPMS/x86_64/*.rpm "dist/quartz-browser-x86_64.rpm"
echo "[rpm] Built dist/quartz-browser-x86_64.rpm"`;

const BUILD_APPIMAGE_SH = `#!/usr/bin/env bash
set -euo pipefail

echo "[AppImage] Building binary..."
cargo build --release

APPDIR="dist/Quartz.AppDir"
rm -rf "$APPDIR"
mkdir -p "$APPDIR/usr/bin"
mkdir -p "$APPDIR/usr/share/applications"
mkdir -p "$APPDIR/usr/share/icons/hicolor/scalable/apps"

install -m 755 "target/release/quartz-browser" "$APPDIR/usr/bin/quartz-browser"
install -m 644 "packaging/quartz-browser.desktop" "$APPDIR/quartz-browser.desktop"
install -m 644 "packaging/quartz-browser.desktop" "$APPDIR/usr/share/applications/quartz-browser.desktop"
install -m 644 "packaging/quartz-browser.svg" "$APPDIR/quartz-browser.svg"
install -m 644 "packaging/quartz-browser.svg" "$APPDIR/usr/share/icons/hicolor/scalable/apps/quartz-browser.svg"

cat << 'EOF' > "$APPDIR/AppRun"
#!/usr/bin/env bash
HERE="$(dirname "$(readlink -f "\${0}")")"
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
echo "[AppImage] Built dist/Quartz-Browser-x86_64.AppImage"`;

const INSTALL_SH = `#!/usr/bin/env bash
set -euo pipefail

REPO_SLUG="alyoxx/quartz"
REPO_URL="https://github.com/$REPO_SLUG"
RELEASE_BASE="$REPO_URL/releases/latest/download"

echo "=================================================="
echo "  Quartz Browser — Smart Linux Installer"
echo "  Repository: $REPO_URL"
echo "=================================================="

SUDO=""
if [ "\${EUID:-$(id -u)}" -ne 0 ] && command -v sudo >/dev/null 2>&1; then
  SUDO="sudo"
fi

DISTRO_ID="unknown"
DISTRO_LIKE=""
PRETTY_NAME="Linux"
if [ -f /etc/os-release ]; then
  . /etc/os-release
  DISTRO_ID="\${ID:-unknown}"
  DISTRO_LIKE="\${ID_LIKE:-}"
  PRETTY_NAME="\${PRETTY_NAME:-$DISTRO_ID}"
fi

# Classify into: deb (Debian/Ubuntu) | rpm (Fedora/RHEL/SUSE) | appimage (everything else)
PKG_FORMAT="appimage"
case "$DISTRO_ID" in
  debian|ubuntu|linuxmint|pop|elementary|zorin|neon|kali|mx|parrot|deepin)
    PKG_FORMAT="deb"
    ;;
  fedora|nobara|rhel|centos|rocky|almalinux|opensuse*|suse*)
    PKG_FORMAT="rpm"
    ;;
  *)
    if echo "$DISTRO_LIKE" | grep -qiE "debian|ubuntu"; then
      PKG_FORMAT="deb"
    elif echo "$DISTRO_LIKE" | grep -qiE "fedora|rhel|suse"; then
      PKG_FORMAT="rpm"
    else
      PKG_FORMAT="appimage"
    fi
    ;;
esac

echo "[1/3] Detected: $PRETTY_NAME -> Package format: .$PKG_FORMAT"

TMP_DIR="$(mktemp -d)"
trap 'rm -rf "$TMP_DIR"' EXIT

install_from_source_or_package() {
  local mode="$1"
  echo "[2/3] Release binary not found yet — building .$mode package from source..."

  if [ "$mode" = "deb" ]; then
    $SUDO apt-get update -qq
    $SUDO apt-get install -y libgtk-4-dev libwebkitgtk-6.0-dev build-essential pkg-config curl git dpkg-dev desktop-file-utils
  elif [ "$mode" = "rpm" ]; then
    if command -v dnf >/dev/null 2>&1; then
      $SUDO dnf install -y gtk4-devel webkitgtk6.0-devel gcc pkgconf-pkg-config curl git rpm-build desktop-file-utils
    elif command -v zypper >/dev/null 2>&1; then
      $SUDO zypper install -y gtk4-devel webkitgtk6-devel gcc pkg-config curl git rpm-build desktop-file-utils
    fi
  else
    if command -v pacman >/dev/null 2>&1; then
      $SUDO pacman -Sy --noconfirm --needed gtk4 webkitgtk-6.0 base-devel pkgconf curl git desktop-file-utils
    elif command -v xbps-install >/dev/null 2>&1; then
      $SUDO xbps-install -Sy gtk4-devel webkit2gtk-devel base-devel pkg-config curl git desktop-file-utils
    elif command -v apk >/dev/null 2>&1; then
      $SUDO apk add gtk4.0-dev webkit2gtk-6.0-dev build-base pkgconf curl git desktop-file-utils
    fi
  fi

  if ! command -v cargo >/dev/null 2>&1; then
    curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh -s -- -y
    export PATH="$HOME/.cargo/bin:$PATH"
  fi

  git clone --depth 1 "$REPO_URL.git" "$TMP_DIR/quartz"
  cd "$TMP_DIR/quartz"

  if [ "$mode" = "deb" ]; then
    bash packaging/build-deb.sh
    $SUDO apt-get install -y ./dist/quartz-browser_amd64.deb
  elif [ "$mode" = "rpm" ]; then
    bash packaging/build-rpm.sh
    if command -v dnf >/dev/null 2>&1; then
      $SUDO dnf install -y ./dist/quartz-browser-x86_64.rpm
    else
      $SUDO zypper install -y --allow-unsigned-rpm ./dist/quartz-browser-x86_64.rpm
    fi
  else
    bash packaging/build-appimage.sh
    install_appimage_file "./dist/Quartz-Browser-x86_64.AppImage"
  fi
}

install_appimage_file() {
  local src_file="$1"
  local bin_dir="$HOME/.local/bin"
  local app_dir="$HOME/.local/share/applications"
  local icon_dir="$HOME/.local/share/icons/hicolor/scalable/apps"

  mkdir -p "$bin_dir" "$app_dir" "$icon_dir"
  install -m 755 "$src_file" "$bin_dir/Quartz-Browser.AppImage"
  ln -sf "$bin_dir/Quartz-Browser.AppImage" "$bin_dir/quartz-browser"

  curl -fsSL "https://raw.githubusercontent.com/$REPO_SLUG/main/packaging/quartz-browser.svg" -o "$icon_dir/quartz-browser.svg" 2>/dev/null || true

  cat << EOF > "$app_dir/quartz-browser.desktop"
[Desktop Entry]
Version=1.0
Type=Application
Name=Quartz Browser
GenericName=Web Browser
Comment=Fast, quiet, ultra-light Linux browser
Exec=$bin_dir/Quartz-Browser.AppImage %U
Icon=quartz-browser
Terminal=false
Categories=Network;WebBrowser;
StartupNotify=true
EOF
  chmod +x "$app_dir/quartz-browser.desktop"
  command -v update-desktop-database >/dev/null 2>&1 && update-desktop-database "$app_dir" || true
}

if [ "$PKG_FORMAT" = "deb" ]; then
  echo "[2/3] Downloading .deb package from GitHub Releases..."
  if curl -fsSL -o "$TMP_DIR/quartz-browser_amd64.deb" "$RELEASE_BASE/quartz-browser_amd64.deb"; then
    echo "[3/3] Installing .deb via apt..."
    $SUDO apt-get update -qq
    $SUDO apt-get install -y "$TMP_DIR/quartz-browser_amd64.deb"
  else
    install_from_source_or_package "deb"
  fi
elif [ "$PKG_FORMAT" = "rpm" ]; then
  echo "[2/3] Downloading .rpm package from GitHub Releases..."
  if curl -fsSL -o "$TMP_DIR/quartz-browser-x86_64.rpm" "$RELEASE_BASE/quartz-browser-x86_64.rpm"; then
    echo "[3/3] Installing .rpm..."
    if command -v dnf >/dev/null 2>&1; then
      $SUDO dnf install -y "$TMP_DIR/quartz-browser-x86_64.rpm"
    elif command -v zypper >/dev/null 2>&1; then
      $SUDO zypper install -y --allow-unsigned-rpm "$TMP_DIR/quartz-browser-x86_64.rpm"
    else
      $SUDO rpm -Uvh "$TMP_DIR/quartz-browser-x86_64.rpm"
    fi
  else
    install_from_source_or_package "rpm"
  fi
else
  echo "[2/3] Distro is not Debian or Fedora — installing universal .AppImage..."
  if curl -fsSL -o "$TMP_DIR/Quartz-Browser-x86_64.AppImage" "$RELEASE_BASE/Quartz-Browser-x86_64.AppImage"; then
    echo "[3/3] Installing AppImage & desktop shortcut..."
    install_appimage_file "$TMP_DIR/Quartz-Browser-x86_64.AppImage"
  else
    install_from_source_or_package "appimage"
  fi
fi

echo ""
echo "Quartz Browser is ready! Launch it from your Applications Menu or run: quartz-browser"`;

const RELEASE_YML = `name: Build & Release Linux Packages

on:
  push:
    tags:
      - 'v*'
  workflow_dispatch:

permissions:
  contents: write

jobs:
  build-deb-and-appimage:
    runs-on: ubuntu-24.04
    steps:
      - name: Checkout repository
        uses: actions/checkout@v4

      - name: Install GTK4 & WebKitGTK 6.0 dependencies
        run: |
          sudo apt-get update
          sudo apt-get install -y libgtk-4-dev libwebkitgtk-6.0-dev build-essential pkg-config dpkg-dev desktop-file-utils file

      - name: Setup Rust toolchain
        uses: dtolnay/rust-toolchain@stable

      - name: Cache Cargo dependencies
        uses: actions/cache@v4
        with:
          path: |
            ~/.cargo/registry
            ~/.cargo/git
            target
          key: \${{ runner.os }}-cargo-\${{ hashFiles('**/Cargo.lock') }}

      - name: Build .deb package
        run: bash packaging/build-deb.sh "\${GITHUB_REF_NAME#v}"

      - name: Build .AppImage package
        run: bash packaging/build-appimage.sh

      - name: Upload .deb and .AppImage artifacts
        uses: actions/upload-artifact@v4
        with:
          name: linux-deb-appimage
          path: |
            dist/quartz-browser_amd64.deb
            dist/Quartz-Browser-x86_64.AppImage

  build-rpm:
    runs-on: ubuntu-24.04
    container:
      image: fedora:41
    steps:
      - name: Install Fedora build tools & WebKitGTK 6.0
        run: |
          dnf install -y git curl gcc pkgconf-pkg-config gtk4-devel webkitgtk6.0-devel rpm-build desktop-file-utils

      - name: Checkout repository
        uses: actions/checkout@v4

      - name: Install Rust
        run: |
          curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh -s -- -y
          echo "$HOME/.cargo/bin" >> $GITHUB_PATH

      - name: Build .rpm package
        run: bash packaging/build-rpm.sh "\${GITHUB_REF_NAME#v}"

      - name: Upload .rpm artifact
        uses: actions/upload-artifact@v4
        with:
          name: linux-rpm
          path: dist/quartz-browser-x86_64.rpm

  publish-release:
    needs: [build-deb-and-appimage, build-rpm]
    runs-on: ubuntu-latest
    steps:
      - name: Download all Linux packages
        uses: actions/download-artifact@v4
        with:
          path: release-assets
          merge-multiple: true

      - name: Generate SHA256 Checksums
        run: |
          cd release-assets
          sha256sum quartz-browser_amd64.deb quartz-browser-x86_64.rpm Quartz-Browser-x86_64.AppImage > SHA256SUMS.txt

      - name: Publish GitHub Release
        uses: softprops/action-gh-release@v2
        with:
          generate_release_notes: true
          files: |
            release-assets/quartz-browser_amd64.deb
            release-assets/quartz-browser-x86_64.rpm
            release-assets/Quartz-Browser-x86_64.AppImage
            release-assets/SHA256SUMS.txt`;

const README_MD = `<div align="center">

<img src="packaging/quartz-browser.svg" width="92" height="92" alt="Quartz Browser Logo" />

# Quartz Browser

**The quiet, ultra-light Linux browser crafted with Apple minimalism & Google clarity.**

[![GitHub Release](https://img.shields.io/github/v/release/alyoxx/quartz?style=for-the-badge&color=0A84FF&label=Release)](https://github.com/alyoxx/quartz/releases/latest)
[![Debian Package](https://img.shields.io/badge/Debian%20%2F%20Ubuntu-.deb-A81D33?style=for-the-badge&logo=debian&logoColor=white)](https://github.com/alyoxx/quartz/releases/latest/download/quartz-browser_amd64.deb)
[![Fedora Package](https://img.shields.io/badge/Fedora%20%2F%20RHEL-.rpm-51A2DA?style=for-the-badge&logo=fedora&logoColor=white)](https://github.com/alyoxx/quartz/releases/latest/download/quartz-browser-x86_64.rpm)
[![Universal AppImage](https://img.shields.io/badge/All%20Other%20Distros-.AppImage-2E7D32?style=for-the-badge&logo=linux&logoColor=white)](https://github.com/alyoxx/quartz/releases/latest/download/Quartz-Browser-x86_64.AppImage)
[![License: MIT](https://img.shields.io/badge/License-MIT-1D1D1F?style=for-the-badge)](LICENSE)

[Download](#-instant-install) · [Packages](#-packages-for-every-linux-distro) · [Features](#-why-quartz) · [Build from Source](#-build-from-source)

</div>

---

## ⚡ Instant Install

Run this single command in your terminal. Quartz automatically detects your distribution and installs the right package (**.deb** for Debian/Ubuntu, **.rpm** for Fedora/openSUSE, or **.AppImage** for any other Linux distro):

\`\`\`bash
curl -fsSL https://raw.githubusercontent.com/alyoxx/quartz/main/install.sh | bash
\`\`\`

---

## 📦 Packages for Every Linux Distro

| Distribution Family | Package Format | Direct Download |
| :--- | :--- | :--- |
| **Debian, Ubuntu, Linux Mint, Pop!_OS** | \`.deb\` | [quartz-browser_amd64.deb](https://github.com/alyoxx/quartz/releases/latest/download/quartz-browser_amd64.deb) |
| **Fedora, RHEL, Rocky, openSUSE** | \`.rpm\` | [quartz-browser-x86_64.rpm](https://github.com/alyoxx/quartz/releases/latest/download/quartz-browser-x86_64.rpm) |
| **Arch, Manjaro, Void, Alpine & Others** | \`.AppImage\` | [Quartz-Browser-x86_64.AppImage](https://github.com/alyoxx/quartz/releases/latest/download/Quartz-Browser-x86_64.AppImage) |

> **Manual install:**
> - **Debian / Ubuntu:** \`sudo apt install ./quartz-browser_amd64.deb\`
> - **Fedora:** \`sudo dnf install ./quartz-browser-x86_64.rpm\`
> - **Other Distros:** \`chmod +x Quartz-Browser-x86_64.AppImage && ./Quartz-Browser-x86_64.AppImage\`

---

## ✨ Why Quartz

- **Clean, Calm Interface** — Designed with frosted Apple-style simplicity and Google's effortless clarity.
- **Featherweight Memory Footprint** — Idle tabs hibernate automatically so your laptop stays cool and quiet.
- **Built-in Multi-Engine Search** — Switch instantly between DuckDuckGo (\`!ddg\`), Google (\`!g\`), Brave (\`!b\`), ArchWiki (\`!arch\`), and GitHub (\`!gh\`) right from the address bar.
- **Native Wayland & X11** — No Electron wrapper, no background bloat. Launches instantaneously.

---

## 🛠 Build from Source

\`\`\`bash
git clone https://github.com/alyoxx/quartz.git
cd quartz

# Build native packages locally
bash packaging/build-deb.sh       # outputs dist/quartz-browser_amd64.deb
bash packaging/build-rpm.sh       # outputs dist/quartz-browser-x86_64.rpm
bash packaging/build-appimage.sh  # outputs dist/Quartz-Browser-x86_64.AppImage
\`\`\`

---

<div align="center">
Made for Linux · <a href="https://github.com/alyoxx/quartz">github.com/alyoxx/quartz</a>
</div>`;

function buildSetupRepoScript(): string {
  return `#!/usr/bin/env bash
set -euo pipefail

echo "Creating complete GitHub repository structure in ./quartz ..."
mkdir -p quartz/src quartz/packaging quartz/.github/workflows
cd quartz

cat << 'EOF' > README.md
${README_MD}
EOF

cat << 'EOF' > install.sh
${INSTALL_SH}
EOF
chmod +x install.sh

cat << 'EOF' > Cargo.toml
${CARGO_TOML}
EOF

cat << 'EOF' > src/main.rs
${MAIN_RS}
EOF

cat << 'EOF' > src/style.css
${STYLE_CSS}
EOF

cat << 'EOF' > packaging/quartz-browser.desktop
${DESKTOP_FILE}
EOF

cat << 'EOF' > packaging/quartz-browser.svg
${SVG_ICON}
EOF

cat << 'EOF' > packaging/build-deb.sh
${BUILD_DEB_SH}
EOF
chmod +x packaging/build-deb.sh

cat << 'EOF' > packaging/build-rpm.sh
${BUILD_RPM_SH}
EOF
chmod +x packaging/build-rpm.sh

cat << 'EOF' > packaging/build-appimage.sh
${BUILD_APPIMAGE_SH}
EOF
chmod +x packaging/build-appimage.sh

cat << 'EOF' > .github/workflows/release.yml
${RELEASE_YML}
EOF

echo ""
echo "Done! Next steps to publish on https://github.com/alyoxx/quartz:"
echo "  cd quartz"
echo "  git init && git branch -M main"
echo "  git add . && git commit -m 'Initial Quartz Browser release with .deb, .rpm & .AppImage'"
echo "  git remote add origin https://github.com/alyoxx/quartz.git"
echo "  git push -u origin main"
echo "  git tag v0.3.0 && git push origin v0.3.0  # Triggers GitHub Actions to publish .deb, .rpm, and .AppImage!"
`;
}

export function getGitHubRepoKit(): GitHubRepoKit {
  return {
    readmeMd: README_MD,
    installSh: INSTALL_SH,
    releaseYml: RELEASE_YML,
    buildDebSh: BUILD_DEB_SH,
    buildRpmSh: BUILD_RPM_SH,
    buildAppImageSh: BUILD_APPIMAGE_SH,
    cargoToml: CARGO_TOML,
    mainRs: MAIN_RS,
    styleCss: STYLE_CSS,
    desktopFile: DESKTOP_FILE,
    svgIcon: SVG_ICON,
    setupRepoSh: buildSetupRepoScript(),
  };
}
