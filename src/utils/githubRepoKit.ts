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
  selfContainedInstallSh: string;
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
version = "0.4.0"
edition = "2021"
description = "Fast, complete Apple-inspired Linux browser built natively with GTK4 & WebKitGTK 6.0"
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

const STYLE_CSS = `/* Quartz Browser v0.4.0 — Flagship Apple-Inspired GTK4 & WebKitGTK Theme */

window.quartz-window.quartz-light {
  background-color: #f4f5f7;
  color: #1d1d1f;
}

window.quartz-window.quartz-dark {
  background-color: #0b0e14;
  color: #f5f5f7;
}

/* Unified Frosted HeaderBar */
window.quartz-light headerbar.quartz-header {
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.96), rgba(248, 249, 251, 0.94));
  border-bottom: 1px solid rgba(0, 0, 0, 0.06);
  box-shadow: none;
  min-height: 54px;
  padding: 6px 12px;
}

window.quartz-dark headerbar.quartz-header {
  background: linear-gradient(180deg, rgba(22, 26, 35, 0.98), rgba(16, 19, 27, 0.96));
  border-bottom: 1px solid rgba(255, 255, 255, 0.07);
  box-shadow: none;
  min-height: 54px;
  padding: 6px 12px;
}

/* Navigation & Toolbar Icon Buttons */
button.quartz-icon-btn,
menubutton.quartz-icon-btn > button {
  border-radius: 10px;
  min-width: 34px;
  min-height: 34px;
  padding: 0 8px;
  background: transparent;
  border: 1px solid transparent;
  box-shadow: none;
  transition: all 140ms ease;
}

window.quartz-light button.quartz-icon-btn:hover,
window.quartz-light menubutton.quartz-icon-btn > button:hover {
  background-color: rgba(0, 0, 0, 0.055);
}

window.quartz-dark button.quartz-icon-btn:hover,
window.quartz-dark menubutton.quartz-icon-btn > button:hover {
  background-color: rgba(255, 255, 255, 0.085);
}

button.quartz-icon-btn:disabled {
  opacity: 0.35;
}

/* Apple Capsule Smart Omnibox */
.quartz-omnibox-shell {
  border-radius: 999px;
  min-height: 38px;
  padding: 2px 6px;
  transition: all 150ms ease;
}

window.quartz-light .quartz-omnibox-shell {
  background-color: #eaedf2;
  border: 1px solid rgba(0, 0, 0, 0.06);
}

window.quartz-light .quartz-omnibox-shell:focus-within {
  background-color: #ffffff;
  border-color: #0a84ff;
  box-shadow: 0 0 0 3px rgba(10, 132, 255, 0.16), 0 4px 14px rgba(0, 0, 0, 0.05);
}

window.quartz-dark .quartz-omnibox-shell {
  background-color: #1c212d;
  border: 1px solid rgba(255, 255, 255, 0.08);
}

window.quartz-dark .quartz-omnibox-shell:focus-within {
  background-color: #12161f;
  border-color: #0a84ff;
  box-shadow: 0 0 0 3px rgba(10, 132, 255, 0.25), 0 6px 20px rgba(0, 0, 0, 0.45);
}

entry.quartz-omnibox-input {
  background: transparent;
  border: none;
  box-shadow: none;
  font-size: 13px;
  min-height: 32px;
  padding: 0 8px;
}

entry.quartz-omnibox-input:focus {
  outline: none;
}

/* Search Engine Chip Inside Omnibox */
menubutton.quartz-engine-chip > button {
  border-radius: 999px;
  min-height: 26px;
  padding: 2px 10px;
  font-size: 11px;
  font-weight: 600;
  border: none;
  box-shadow: none;
}

window.quartz-light menubutton.quartz-engine-chip > button {
  background-color: rgba(255, 255, 255, 0.92);
  color: #0071e3;
}

window.quartz-dark menubutton.quartz-engine-chip > button {
  background-color: rgba(255, 255, 255, 0.09);
  color: #60a5fa;
}

menubutton.quartz-shield-chip > button {
  border-radius: 999px;
  min-height: 26px;
  min-width: 28px;
  padding: 0 7px;
  background: transparent;
  border: none;
  box-shadow: none;
}

.quartz-shield-active {
  color: #30d158;
}

/* Floating Apple Pill Tab Bar */
.quartz-tabbar-wrap {
  padding: 6px 12px;
  min-height: 42px;
}

window.quartz-light .quartz-tabbar-wrap {
  background-color: #f4f5f7;
  border-bottom: 1px solid rgba(0, 0, 0, 0.06);
}

window.quartz-dark .quartz-tabbar-wrap {
  background-color: #0f131b;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
}

.quartz-tab-pill {
  border-radius: 11px;
  padding: 2px 6px 2px 8px;
  min-height: 30px;
  transition: all 140ms ease;
}

window.quartz-light .quartz-tab-pill {
  background-color: rgba(0, 0, 0, 0.035);
  color: #5f6368;
}

window.quartz-light .quartz-tab-pill:hover {
  background-color: rgba(0, 0, 0, 0.065);
}

window.quartz-light .quartz-tab-pill.quartz-tab-active {
  background-color: #ffffff;
  color: #1d1d1f;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08), 0 0 0 1px rgba(0, 0, 0, 0.04);
}

window.quartz-dark .quartz-tab-pill {
  background-color: rgba(255, 255, 255, 0.045);
  color: #9ca3af;
}

window.quartz-dark .quartz-tab-pill:hover {
  background-color: rgba(255, 255, 255, 0.085);
}

window.quartz-dark .quartz-tab-pill.quartz-tab-active {
  background-color: #232938;
  color: #f5f5f7;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.45), 0 0 0 1px rgba(255, 255, 255, 0.08);
}

.quartz-tab-pill.quartz-tab-private.quartz-tab-active {
  box-shadow: 0 0 0 1.5px rgba(175, 82, 222, 0.55);
}

button.quartz-tab-select {
  background: transparent;
  border: none;
  box-shadow: none;
  padding: 0 4px;
  min-height: 24px;
  font-size: 12px;
  font-weight: 500;
}

button.quartz-tab-close {
  background: transparent;
  border: none;
  box-shadow: none;
  border-radius: 999px;
  min-width: 20px;
  min-height: 20px;
  padding: 0;
  opacity: 0.55;
}

button.quartz-tab-close:hover {
  opacity: 1;
  background-color: rgba(128, 128, 128, 0.22);
}

.quartz-private-dot {
  color: #bf5af2;
  font-weight: 700;
  font-size: 11px;
}

/* Ultra-Slim Loading Progress Bar */
progressbar.quartz-progress {
  min-height: 2px;
  margin: 0;
  padding: 0;
}

progressbar.quartz-progress trough {
  min-height: 2px;
  background-color: transparent;
  border: none;
  border-radius: 0;
}

progressbar.quartz-progress progress {
  min-height: 2px;
  background: linear-gradient(90deg, #0a84ff, #5ac8fa);
  border-radius: 0;
}

/* Slide-Down In-Page Find Bar */
.quartz-findbar {
  padding: 8px 16px;
}

window.quartz-light .quartz-findbar {
  background-color: #ffffff;
  border-bottom: 1px solid rgba(0, 0, 0, 0.07);
}

window.quartz-dark .quartz-findbar {
  background-color: #151922;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

entry.quartz-find-entry {
  border-radius: 999px;
  padding: 4px 12px;
  min-width: 240px;
  font-size: 12.5px;
}

/* Clean Popovers & Menu Rows */
popover.quartz-popover > contents {
  border-radius: 16px;
  padding: 8px;
}

window.quartz-light popover.quartz-popover > contents {
  background-color: #ffffff;
  border: 1px solid rgba(0, 0, 0, 0.08);
  box-shadow: 0 18px 48px rgba(0, 0, 0, 0.14);
}

window.quartz-dark popover.quartz-popover > contents {
  background-color: #181c26;
  border: 1px solid rgba(255, 255, 255, 0.10);
  box-shadow: 0 22px 54px rgba(0, 0, 0, 0.65);
}

button.quartz-menu-row {
  background: transparent;
  border: none;
  box-shadow: none;
  border-radius: 10px;
  padding: 7px 12px;
  font-size: 13px;
}

window.quartz-light button.quartz-menu-row:hover {
  background-color: #f1f3f6;
}

window.quartz-dark button.quartz-menu-row:hover {
  background-color: rgba(255, 255, 255, 0.08);
}

.quartz-section-title {
  font-size: 11px;
  font-weight: 700;
  opacity: 0.6;
  padding: 4px 10px;
}

.quartz-muted-label {
  font-size: 12px;
  opacity: 0.65;
  padding: 8px 10px;
}`;

const MAIN_RS = `// Quartz Browser v0.4.0 — Complete Apple-Inspired Native Linux Browser (GTK4 + WebKitGTK 6.0)
use gtk4 as gtk;
use gtk::prelude::*;
use gtk::{
    Application, ApplicationWindow, Box as GtkBox, Button, CssProvider, Entry, EventControllerKey,
    HeaderBar, Label, MenuButton, Orientation, PolicyType, Popover, ProgressBar, Revealer,
    RevealerTransitionType, ScrolledWindow, Separator, Stack, StackTransitionType,
};
use std::cell::{Cell, RefCell};
use std::fs::{self, OpenOptions};
use std::io::Write;
use std::path::PathBuf;
use std::rc::Rc;
use std::time::{Duration, Instant};
use webkit6 as webkit;
use webkit::prelude::*;
use webkit::{
    CacheModel, FindOptions, MemoryPressureSettings, NetworkSession, Settings,
    UserContentInjectedFrames, UserContentManager, UserStyleLevel, UserStyleSheet, WebContext,
    WebView,
};

#[global_allocator]
static GLOBAL: mimalloc::MiMalloc = mimalloc::MiMalloc;

#[derive(Clone, Copy)]
struct SearchEngineSpec {
    id: &'static str,
    short: &'static str,
    name: &'static str,
    bang: &'static str,
    template: &'static str,
}

const ENGINES: &[SearchEngineSpec] = &[
    SearchEngineSpec { id: "ddg", short: "DDG", name: "DuckDuckGo", bang: "!ddg", template: "https://duckduckgo.com/?q={}" },
    SearchEngineSpec { id: "google", short: "Google", name: "Google", bang: "!g", template: "https://www.google.com/search?q={}" },
    SearchEngineSpec { id: "brave", short: "Brave", name: "Brave Search", bang: "!b", template: "https://search.brave.com/search?q={}" },
    SearchEngineSpec { id: "sp", short: "Startpage", name: "Startpage", bang: "!sp", template: "https://www.startpage.com/do/search?query={}" },
    SearchEngineSpec { id: "arch", short: "ArchWiki", name: "ArchWiki", bang: "!arch", template: "https://wiki.archlinux.org/index.php?search={}" },
    SearchEngineSpec { id: "gh", short: "GitHub", name: "GitHub", bang: "!gh", template: "https://github.com/search?q={}&type=repositories" },
    SearchEngineSpec { id: "wiki", short: "Wiki", name: "Wikipedia", bang: "!wiki", template: "https://en.wikipedia.org/w/index.php?search={}" },
];

const IDLE_SLEEP_SECS: u64 = 60;
const SHIELD_CSS: &str = r#"
[class*="cookie-banner"], [class*="cookie-consent"], [id*="cookie"], [class*="consent"],
#onetrust-banner-sdk, .qc-cmp2-container, [aria-label*="cookie" i],
[class*="ad-banner"], [id*="google_ads"], iframe[id*="google_ads"], ins.adsbygoogle {
  display: none !important;
}
"#;

#[derive(Clone)]
struct TabEntry {
    id: String,
    webview: WebView,
    pill_box: GtkBox,
    title_label: Label,
    last_active: Instant,
    frozen: bool,
    is_private: bool,
    is_start_page: bool,
    saved_uri: String,
}

#[derive(Clone)]
struct DownloadRecord {
    filename: String,
    progress: f64,
    done: bool,
}

struct BrowserState {
    tabs: Vec<TabEntry>,
    active_id: String,
    default_engine_idx: usize,
    shield_enabled: bool,
    dark_mode: bool,
    next_tab_seq: u64,
    downloads: Vec<DownloadRecord>,
}

fn config_dir() -> PathBuf {
    let base = std::env::var("XDG_CONFIG_HOME")
        .map(PathBuf::from)
        .unwrap_or_else(|_| PathBuf::from(std::env::var("HOME").unwrap_or_default()).join(".config"));
    let dir = base.join("quartz-browser");
    let _ = fs::create_dir_all(&dir);
    dir
}

fn downloads_dir() -> PathBuf {
    let home = std::env::var("HOME").unwrap_or_else(|_| "/tmp".to_string());
    let dir = PathBuf::from(home).join("Downloads");
    let _ = fs::create_dir_all(&dir);
    dir
}

fn load_dark_pref() -> bool {
    fs::read_to_string(config_dir().join("theme.txt"))
        .map(|s| s.trim() == "dark")
        .unwrap_or(false)
}

fn save_dark_pref(dark: bool) {
    let _ = fs::write(config_dir().join("theme.txt"), if dark { "dark" } else { "light" });
}

fn load_bookmarks() -> Vec<(String, String)> {
    let path = config_dir().join("bookmarks.txt");
    let content = fs::read_to_string(path).unwrap_or_default();
    content
        .lines()
        .filter_map(|line| {
            let trimmed = line.trim();
            if trimmed.is_empty() {
                return None;
            }
            if let Some((title, url)) = trimmed.split_once('|') {
                Some((title.to_string(), url.to_string()))
            } else {
                Some((trimmed.to_string(), trimmed.to_string()))
            }
        })
        .collect()
}

fn add_bookmark(title: &str, url: &str) {
    if url.is_empty() || url.starts_with("about:") {
        return;
    }
    let existing = load_bookmarks();
    if existing.iter().any(|(_, u)| u == url) {
        return;
    }
    let clean_title = title.replace('|', "-").trim().to_string();
    let label = if clean_title.is_empty() { url.to_string() } else { clean_title };
    if let Ok(mut f) = OpenOptions::new().create(true).append(true).open(config_dir().join("bookmarks.txt")) {
        let _ = writeln!(f, "{}|{}", label, url);
    }
}

fn remove_bookmark(url: &str) {
    let kept: Vec<String> = load_bookmarks()
        .into_iter()
        .filter(|(_, u)| u != url)
        .map(|(t, u)| format!("{}|{}", t, u))
        .collect();
    let _ = fs::write(config_dir().join("bookmarks.txt"), kept.join("\\n") + "\\n");
}

fn resolve_query(raw: &str, default_engine_idx: usize) -> String {
    let trimmed = raw.trim();
    if trimmed.is_empty() {
        return "quartz://start".to_string();
    }
    if trimmed.starts_with("http://") || trimmed.starts_with("https://") {
        return trimmed.to_string();
    }
    if trimmed.contains('.') && !trimmed.contains(' ') {
        return format!("https://{}", trimmed);
    }
    for eng in ENGINES {
        if let Some(rest) = trimmed.strip_prefix(eng.bang) {
            if let Some(query) = rest.strip_prefix(' ') {
                let encoded = gtk::glib::Uri::escape_string(query.trim(), None, true);
                return eng.template.replacen("{}", encoded.as_str(), 1);
            }
        }
    }
    let encoded = gtk::glib::Uri::escape_string(trimmed, None, true);
    let eng = ENGINES.get(default_engine_idx).unwrap_or(&ENGINES[0]);
    eng.template.replacen("{}", encoded.as_str(), 1)
}

fn html_escape(s: &str) -> String {
    s.replace('&', "&amp;")
        .replace('<', "&lt;")
        .replace('>', "&gt;")
        .replace('"', "&quot;")
}

fn build_start_page_html(dark: bool, engine_idx: usize, is_private: bool) -> String {
    let eng = ENGINES.get(engine_idx).unwrap_or(&ENGINES[0]);
    let bookmarks = load_bookmarks();

    let bg = if dark {
        "radial-gradient(ellipse 80% 55% at 50% -10%, rgba(10,132,255,0.22), transparent), linear-gradient(180deg, #0b0e14 0%, #111622 100%)"
    } else {
        "radial-gradient(ellipse 80% 55% at 50% -10%, rgba(10,132,255,0.12), transparent), linear-gradient(180deg, #f6f8fb 0%, #eef2f8 100%)"
    };
    let fg = if dark { "#f5f5f7" } else { "#1d1d1f" };
    let muted = if dark { "#a1a1aa" } else { "#5f6368" };
    let glass = if dark { "rgba(24, 29, 40, 0.78)" } else { "rgba(255, 255, 255, 0.85)" };
    let glass_border = if dark { "rgba(255, 255, 255, 0.10)" } else { "rgba(0, 0, 0, 0.07)" };
    let tile_bg = if dark { "rgba(255, 255, 255, 0.06)" } else { "rgba(255, 255, 255, 0.78)" };

    let mut fav_cards = String::new();
    let defaults = [
        ("GitHub", "https://github.com", "G"),
        ("DuckDuckGo", "https://duckduckgo.com", "D"),
        ("ArchWiki", "https://wiki.archlinux.org", "A"),
        ("Wikipedia", "https://en.wikipedia.org", "W"),
        ("Proton", "https://proton.me", "P"),
        ("Quartz Repo", "https://github.com/alyoxx/quartz", "Q"),
    ];
    for (name, url, letter) in defaults {
        fav_cards.push_str(&format!(
            "<a class='tile' href='{}'><div class='badge'>{}</div><span>{}</span></a>",
            url, letter, name
        ));
    }
    for (title, url) in bookmarks.into_iter().take(6) {
        let initial = title.chars().next().unwrap_or('★');
        fav_cards.push_str(&format!(
            "<a class='tile' href='{}'><div class='badge bm'>{}</div><span>{}</span></a>",
            html_escape(&url),
            html_escape(&initial.to_string()),
            html_escape(&title)
        ));
    }

    let mut engine_chips = String::new();
    for (i, e) in ENGINES.iter().enumerate() {
        let active_cls = if i == engine_idx { " active" } else { "" };
        engine_chips.push_str(&format!(
            "<button type='button' class='chip{}' data-template='{}' data-name='{}'>{}</button>",
            active_cls, e.template, e.name, e.name
        ));
    }

    let badge_text = if is_private {
        "Private Tab · History & cookies vanish on close"
    } else {
        "Quartz Shield Active · mimalloc Ultra-Light Engine"
    };

    format!(
        r#"<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<title>Quartz Start Page</title>
<style>
  * {{ box-sizing: border-box; margin: 0; padding: 0; }}
  body {{
    min-height: 100vh;
    font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Plus Jakarta Sans", "IBM Plex Sans Arabic", "Inter", system-ui, sans-serif;
    background: {bg};
    color: {fg};
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 40px 24px;
  }}
  .wrap {{ width: 100%; max-width: 720px; text-align: center; }}
  .logo {{
    width: 64px; height: 64px; margin: 0 auto 20px;
    border-radius: 19px;
    background: linear-gradient(135deg, #3495ff, #0a84ff, #0b57d0);
    display: flex; align-items: center; justify-content: center;
    box-shadow: 0 18px 36px -12px rgba(10, 132, 255, 0.48);
  }}
  h1 {{ font-size: 32px; font-weight: 700; letter-spacing: -0.02em; margin-bottom: 8px; }}
  .sub {{ font-size: 13px; color: {muted}; margin-bottom: 28px; }}
  .search-box {{
    display: flex; align-items: center; gap: 10px;
    background: {glass};
    border: 1px solid {glass_border};
    border-radius: 999px;
    padding: 7px 8px 7px 20px;
    box-shadow: 0 20px 50px -18px rgba(0, 0, 0, 0.16);
    margin-bottom: 16px;
  }}
  .search-box input {{
    flex: 1; background: transparent; border: none; outline: none;
    font-size: 15px; color: {fg};
  }}
  .search-box button {{
    background: #0a84ff; color: #fff; border: none;
    border-radius: 999px; padding: 10px 20px; font-size: 13px; font-weight: 600;
    cursor: pointer;
  }}
  .search-box button:hover {{ background: #0071e3; }}
  .chips {{ display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; margin-bottom: 36px; }}
  .chip {{
    border: 1px solid {glass_border};
    background: {tile_bg};
    color: {muted};
    border-radius: 999px;
    padding: 6px 13px;
    font-size: 12px; font-weight: 500;
    cursor: pointer;
  }}
  .chip.active {{ background: #0a84ff; color: #fff; border-color: transparent; }}
  .section-label {{
    text-align: left; font-size: 12px; font-weight: 600; color: {muted};
    margin-bottom: 12px; padding-left: 4px;
  }}
  .grid {{
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(104px, 1fr));
    gap: 12px;
  }}
  .tile {{
    text-decoration: none; color: {fg};
    background: {tile_bg};
    border: 1px solid {glass_border};
    border-radius: 18px;
    padding: 16px 10px;
    display: flex; flex-direction: column; align-items: center; gap: 9px;
    transition: transform 0.15s ease;
  }}
  .tile:hover {{ transform: translateY(-2px); }}
  .badge {{
    width: 40px; height: 40px; border-radius: 12px;
    background: rgba(10, 132, 255, 0.14); color: #0a84ff;
    display: flex; align-items: center; justify-content: center;
    font-weight: 700; font-size: 16px;
  }}
  .badge.bm {{ background: rgba(48, 209, 88, 0.15); color: #30d158; }}
  .tile span {{
    font-size: 12px; font-weight: 500;
    max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
  }}
</style>
</head>
<body>
  <div class="wrap">
    <div class="logo">
      <svg viewBox="0 0 128 128" width="34" height="34">
        <circle cx="64" cy="64" r="32" fill="none" stroke="#fff" stroke-width="11"/>
        <path d="M68 68 L94 94" stroke="#fff" stroke-width="11" stroke-linecap="round"/>
      </svg>
    </div>
    <h1>Quartz</h1>
    <p class="sub">{badge_text}</p>
    <form id="sf" class="search-box">
      <input id="sq" type="text" placeholder="Search {eng_name} or enter a website..." autofocus />
      <button type="submit">Search</button>
    </form>
    <div class="chips" id="chips">{engine_chips}</div>
    <div class="section-label">Favorites</div>
    <div class="grid">{fav_cards}</div>
  </div>
  <script>
    let tpl = "{eng_tpl}";
    const sq = document.getElementById("sq");
    document.querySelectorAll(".chip").forEach(btn => {{
      btn.addEventListener("click", () => {{
        document.querySelectorAll(".chip").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        tpl = btn.dataset.template;
        sq.placeholder = "Search " + btn.dataset.name + " or enter a website...";
        sq.focus();
      }});
    }});
    document.getElementById("sf").addEventListener("submit", (e) => {{
      e.preventDefault();
      const q = sq.value.trim();
      if (!q) return;
      if (q.startsWith("http://") || q.startsWith("https://")) {{ window.location.href = q; return; }}
      if (q.includes(".") && !q.includes(" ")) {{ window.location.href = "https://" + q; return; }}
      window.location.href = tpl.replace("{{}}", encodeURIComponent(q));
    }});
  </script>
</body>
</html>"#,
        bg = bg,
        fg = fg,
        muted = muted,
        glass = glass,
        glass_border = glass_border,
        tile_bg = tile_bg,
        badge_text = badge_text,
        eng_name = eng.name,
        eng_tpl = eng.template,
        engine_chips = engine_chips,
        fav_cards = fav_cards
    )
}

fn build_settings() -> Settings {
    let settings = Settings::new();
    settings.set_enable_webgl(false);
    settings.set_enable_javascript(true);
    settings.set_enable_page_cache(false);
    settings.set_enable_smooth_scrolling(true);
    settings.set_enable_developer_extras(true);
    settings.set_enable_back_forward_navigation_gestures(true);
    settings.set_javascript_can_open_windows_automatically(false);
    settings
}

fn build_user_content(shield_enabled: bool) -> UserContentManager {
    let ucm = UserContentManager::new();
    if shield_enabled {
        let sheet = UserStyleSheet::new(
            SHIELD_CSS,
            UserContentInjectedFrames::AllFrames,
            UserStyleLevel::User,
            &[],
            &[],
        );
        ucm.add_style_sheet(&sheet);
    }
    ucm
}

fn apply_theme(window: &ApplicationWindow, dark: bool) {
    if dark {
        window.remove_css_class("quartz-light");
        window.add_css_class("quartz-dark");
    } else {
        window.remove_css_class("quartz-dark");
        window.add_css_class("quartz-light");
    }
    if let Some(gtk_settings) = gtk::Settings::default() {
        gtk_settings.set_gtk_application_prefer_dark_theme(dark);
    }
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

fn sync_active_tab_ui(
    state: &BrowserState,
    stack: &Stack,
    omnibox: &Entry,
    reload_btn: &Button,
    progress_bar: &ProgressBar,
) {
    for t in &state.tabs {
        if t.id == state.active_id {
            t.pill_box.add_css_class("quartz-tab-active");
            stack.set_visible_child(&t.webview);

            if t.is_start_page {
                omnibox.set_text("");
            } else if let Some(u) = t.webview.uri() {
                if u == "about:blank" {
                    omnibox.set_text("");
                } else {
                    omnibox.set_text(&u);
                }
            }

            if t.webview.is_loading() {
                reload_btn.set_icon_name("process-stop-symbolic");
                let p = t.webview.estimated_load_progress();
                progress_bar.set_fraction(p);
                progress_bar.set_visible(p < 1.0);
            } else {
                reload_btn.set_icon_name("view-refresh-symbolic");
                progress_bar.set_visible(false);
            }
        } else {
            t.pill_box.remove_css_class("quartz-tab-active");
        }
    }
}

fn attach_download_handler(session: &NetworkSession, state: &Rc<RefCell<BrowserState>>) {
    let st = state.clone();
    session.connect_download_started(move |_, download| {
        let st_dest = st.clone();
        let idx_cell: Rc<Cell<Option<usize>>> = Rc::new(Cell::new(None));
        let idx_for_dest = idx_cell.clone();

        download.connect_decide_destination(move |dl, suggested| {
            let clean_name = if suggested.is_empty() { "download.bin" } else { suggested };
            let mut dest = downloads_dir().join(clean_name);
            if dest.exists() {
                let ts = std::time::SystemTime::now()
                    .duration_since(std::time::UNIX_EPOCH)
                    .map(|d| d.as_secs())
                    .unwrap_or(0);
                dest = downloads_dir().join(format!("{}-{}", ts, clean_name));
            }
            dl.set_destination(&dest.to_string_lossy());
            let mut s = st_dest.borrow_mut();
            let pos = s.downloads.len();
            s.downloads.push(DownloadRecord {
                filename: clean_name.to_string(),
                progress: 0.0,
                done: false,
            });
            idx_for_dest.set(Some(pos));
            true
        });

        let st_prog = st.clone();
        let idx_for_prog = idx_cell.clone();
        download.connect_estimated_progress_notify(move |dl| {
            if let Some(pos) = idx_for_prog.get() {
                if let Some(rec) = st_prog.borrow_mut().downloads.get_mut(pos) {
                    rec.progress = dl.estimated_progress();
                    if rec.progress >= 1.0 {
                        rec.done = true;
                    }
                }
            }
        });

        let st_fin = st.clone();
        download.connect_finished(move |_| {
            if let Some(pos) = idx_cell.get() {
                if let Some(rec) = st_fin.borrow_mut().downloads.get_mut(pos) {
                    rec.progress = 1.0;
                    rec.done = true;
                }
            }
        });
    });
}

#[allow(clippy::too_many_arguments)]
fn open_tab(
    state: &Rc<RefCell<BrowserState>>,
    stack: &Stack,
    tab_strip: &GtkBox,
    omnibox: &Entry,
    reload_btn: &Button,
    progress_bar: &ProgressBar,
    normal_session: &NetworkSession,
    private_session: &NetworkSession,
    context: &WebContext,
    initial_uri: Option<&str>,
    is_private: bool,
) {
    let (tab_id, shield_enabled, dark_mode, engine_idx) = {
        let mut s = state.borrow_mut();
        s.next_tab_seq += 1;
        (
            format!("tab-{}", s.next_tab_seq),
            s.shield_enabled,
            s.dark_mode,
            s.default_engine_idx,
        )
    };

    let sess = if is_private { private_session } else { normal_session };
    let ucm = build_user_content(shield_enabled);
    let webview = WebView::builder()
        .web_context(context)
        .network_session(sess)
        .user_content_manager(&ucm)
        .settings(&build_settings())
        .build();
    webview.set_hexpand(true);
    webview.set_vexpand(true);

    let is_start = initial_uri.is_none() || initial_uri == Some("quartz://start");
    if is_start {
        let html = build_start_page_html(dark_mode, engine_idx, is_private);
        webview.load_html(&html, Some("about:blank"));
    } else if let Some(u) = initial_uri {
        webview.load_uri(u);
    }

    stack.add_named(&webview, Some(&tab_id));

    let pill_box = GtkBox::new(Orientation::Horizontal, 4);
    pill_box.add_css_class("quartz-tab-pill");
    if is_private {
        pill_box.add_css_class("quartz-tab-private");
    }

    let select_inner = GtkBox::new(Orientation::Horizontal, 6);
    if is_private {
        let priv_dot = Label::new(Some("●"));
        priv_dot.add_css_class("quartz-private-dot");
        select_inner.append(&priv_dot);
    }

    let initial_title = if is_private && is_start {
        "Private Tab"
    } else if is_start {
        "Start Page"
    } else {
        "Loading..."
    };
    let title_label = Label::new(Some(initial_title));
    title_label.set_max_width_chars(18);
    title_label.set_ellipsize(gtk::pango::EllipsizeMode::End);
    select_inner.append(&title_label);

    let select_btn = Button::new();
    select_btn.set_has_frame(false);
    select_btn.add_css_class("quartz-tab-select");
    select_btn.set_child(Some(&select_inner));

    let close_btn = Button::from_icon_name("window-close-symbolic");
    close_btn.set_has_frame(false);
    close_btn.add_css_class("quartz-tab-close");

    pill_box.append(&select_btn);
    pill_box.append(&close_btn);
    tab_strip.append(&pill_box);

    {
        let mut s = state.borrow_mut();
        s.tabs.push(TabEntry {
            id: tab_id.clone(),
            webview: webview.clone(),
            pill_box: pill_box.clone(),
            title_label: title_label.clone(),
            last_active: Instant::now(),
            frozen: false,
            is_private,
            is_start_page: is_start,
            saved_uri: initial_uri.unwrap_or("quartz://start").to_string(),
        });
        s.active_id = tab_id.clone();
        sync_active_tab_ui(&s, stack, omnibox, reload_btn, progress_bar);
    }

    // Select Tab
    {
        let st = state.clone();
        let tid = tab_id.clone();
        let stk = stack.clone();
        let omni = omnibox.clone();
        let rbtn = reload_btn.clone();
        let pbar = progress_bar.clone();
        select_btn.connect_clicked(move |_| {
            let mut s = st.borrow_mut();
            s.active_id = tid.clone();
            let dark = s.dark_mode;
            let eng_idx = s.default_engine_idx;
            for t in &mut s.tabs {
                if t.id == tid {
                    t.last_active = Instant::now();
                    if t.frozen {
                        t.frozen = false;
                        if t.is_start_page {
                            t.webview.load_html(&build_start_page_html(dark, eng_idx, t.is_private), Some("about:blank"));
                        } else {
                            t.webview.load_uri(&t.saved_uri);
                        }
                    }
                }
            }
            sync_active_tab_ui(&s, &stk, &omni, &rbtn, &pbar);
        });
    }

    // Close Tab
    {
        let st = state.clone();
        let tid = tab_id.clone();
        let stk = stack.clone();
        let strip = tab_strip.clone();
        let omni = omnibox.clone();
        let rbtn = reload_btn.clone();
        let pbar = progress_bar.clone();
        close_btn.connect_clicked(move |_| {
            let mut s = st.borrow_mut();
            if s.tabs.len() <= 1 {
                if let Some(only) = s.tabs.first_mut() {
                    only.is_start_page = true;
                    only.saved_uri = "quartz://start".to_string();
                    only.title_label.set_text(if only.is_private { "Private Tab" } else { "Start Page" });
                    only.webview.load_html(&build_start_page_html(s.dark_mode, s.default_engine_idx, only.is_private), Some("about:blank"));
                    sync_active_tab_ui(&s, &stk, &omni, &rbtn, &pbar);
                }
                return;
            }
            if let Some(pos) = s.tabs.iter().position(|t| t.id == tid) {
                let removed = s.tabs.remove(pos);
                strip.remove(&removed.pill_box);
                stk.remove(&removed.webview);
                if s.active_id == tid {
                    let next_idx = pos.min(s.tabs.len() - 1);
                    s.active_id = s.tabs[next_idx].id.clone();
                }
                sync_active_tab_ui(&s, &stk, &omni, &rbtn, &pbar);
            }
        });
    }

    // Title updates
    {
        let st = state.clone();
        let tid = tab_id.clone();
        let lbl = title_label.clone();
        webview.connect_title_notify(move |wv| {
            if let Some(title) = wv.title() {
                if !title.is_empty() {
                    let is_start_title = title == "Quartz Start Page";
                    if !is_start_title {
                        lbl.set_text(&title);
                    }
                    if let Some(t) = st.borrow_mut().tabs.iter_mut().find(|t| t.id == tid) {
                        if !is_start_title {
                            t.is_start_page = false;
                        }
                    }
                }
            }
        });
    }

    // URI updates
    {
        let st = state.clone();
        let tid = tab_id.clone();
        let omni = omnibox.clone();
        webview.connect_uri_notify(move |wv| {
            let mut s = st.borrow_mut();
            let u_str = wv.uri().map(|u| u.to_string()).unwrap_or_default();
            let real_page = !u_str.is_empty() && u_str != "about:blank";
            if let Some(t) = s.tabs.iter_mut().find(|t| t.id == tid) {
                if real_page {
                    t.is_start_page = false;
                    t.saved_uri = u_str.clone();
                }
            }
            if s.active_id == tid {
                omni.set_text(if real_page { &u_str } else { "" });
            }
        });
    }

    // Progress & Loading icon updates
    {
        let st = state.clone();
        let tid = tab_id.clone();
        let pbar = progress_bar.clone();
        let rbtn = reload_btn.clone();
        webview.connect_estimated_load_progress_notify(move |wv| {
            if st.borrow().active_id == tid {
                let p = wv.estimated_load_progress();
                pbar.set_fraction(p);
                pbar.set_visible(p > 0.0 && p < 1.0);
                if p >= 1.0 {
                    rbtn.set_icon_name("view-refresh-symbolic");
                }
            }
        });

        let st2 = state.clone();
        let tid2 = tab_id;
        let pbar2 = progress_bar.clone();
        let rbtn2 = reload_btn.clone();
        webview.connect_is_loading_notify(move |wv| {
            if st2.borrow().active_id == tid2 {
                if wv.is_loading() {
                    rbtn2.set_icon_name("process-stop-symbolic");
                    pbar2.set_visible(true);
                } else {
                    rbtn2.set_icon_name("view-refresh-symbolic");
                    pbar2.set_visible(false);
                }
            }
        });
    }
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
        let normal_session = NetworkSession::new(
            Some(&format!("{}/quartz-browser/data", data_dir)),
            Some(&format!("{}/quartz-browser/cache", data_dir)),
        );
        let private_session = NetworkSession::new_ephemeral();

        let initial_dark = load_dark_pref();
        let state = Rc::new(RefCell::new(BrowserState {
            tabs: Vec::new(),
            active_id: String::new(),
            default_engine_idx: 0,
            shield_enabled: true,
            dark_mode: initial_dark,
            next_tab_seq: 0,
            downloads: Vec::new(),
        }));
        attach_download_handler(&normal_session, &state);
        attach_download_handler(&private_session, &state);

        let window = ApplicationWindow::builder()
            .application(app)
            .title("Quartz")
            .default_width(1320)
            .default_height(860)
            .build();
        window.add_css_class("quartz-window");
        apply_theme(&window, initial_dark);

        // Unified Apple Safari-Style HeaderBar
        let header = HeaderBar::new();
        header.add_css_class("quartz-header");

        let back_btn = Button::from_icon_name("go-previous-symbolic");
        let fwd_btn = Button::from_icon_name("go-next-symbolic");
        let reload_btn = Button::from_icon_name("view-refresh-symbolic");
        let home_btn = Button::from_icon_name("go-home-symbolic");
        for b in [&back_btn, &fwd_btn, &reload_btn, &home_btn] {
            b.add_css_class("quartz-icon-btn");
            header.pack_start(b);
        }

        // Smart Omnibox Capsule
        let omnibox_shell = GtkBox::new(Orientation::Horizontal, 4);
        omnibox_shell.add_css_class("quartz-omnibox-shell");
        omnibox_shell.set_hexpand(true);

        let engine_btn = MenuButton::new();
        engine_btn.add_css_class("quartz-engine-chip");
        engine_btn.set_label(ENGINES[0].short);
        let engine_popover = Popover::new();
        engine_popover.add_css_class("quartz-popover");
        engine_btn.set_popover(Some(&engine_popover));

        let omnibox = Entry::builder()
            .placeholder_text("Search or enter website name")
            .hexpand(true)
            .has_frame(false)
            .build();
        omnibox.add_css_class("quartz-omnibox-input");

        let shield_btn = MenuButton::new();
        shield_btn.set_icon_name("security-high-symbolic");
        shield_btn.add_css_class("quartz-shield-chip");
        shield_btn.add_css_class("quartz-shield-active");
        let shield_popover = Popover::new();
        shield_popover.add_css_class("quartz-popover");
        shield_btn.set_popover(Some(&shield_popover));

        omnibox_shell.append(&engine_btn);
        omnibox_shell.append(&omnibox);
        omnibox_shell.append(&shield_btn);
        header.set_title_widget(Some(&omnibox_shell));

        // Right Toolbar Actions (pack_end packs right-to-left)
        let menu_btn = MenuButton::new();
        menu_btn.set_icon_name("open-menu-symbolic");
        menu_btn.add_css_class("quartz-icon-btn");
        let menu_popover = Popover::new();
        menu_popover.add_css_class("quartz-popover");
        menu_btn.set_popover(Some(&menu_popover));

        let downloads_btn = MenuButton::new();
        downloads_btn.set_icon_name("folder-download-symbolic");
        downloads_btn.add_css_class("quartz-icon-btn");
        let downloads_popover = Popover::new();
        downloads_popover.add_css_class("quartz-popover");
        downloads_btn.set_popover(Some(&downloads_popover));

        let private_btn = Button::from_icon_name("user-not-tracked-symbolic");
        private_btn.set_tooltip_text(Some("New Private Tab (Ctrl+Shift+P)"));
        private_btn.add_css_class("quartz-icon-btn");

        let bookmarks_btn = MenuButton::new();
        bookmarks_btn.set_icon_name("starred-symbolic");
        bookmarks_btn.add_css_class("quartz-icon-btn");
        let bookmarks_popover = Popover::new();
        bookmarks_popover.add_css_class("quartz-popover");
        bookmarks_btn.set_popover(Some(&bookmarks_popover));

        header.pack_end(&menu_btn);
        header.pack_end(&downloads_btn);
        header.pack_end(&private_btn);
        header.pack_end(&bookmarks_btn);
        window.set_titlebar(Some(&header));

        // Root Layout: Pill Tab Strip + Slim Progress Bar + Find Bar + WebView Stack
        let root_vbox = GtkBox::new(Orientation::Vertical, 0);

        let tabbar_wrap = GtkBox::new(Orientation::Horizontal, 8);
        tabbar_wrap.add_css_class("quartz-tabbar-wrap");

        let tab_scroll = ScrolledWindow::builder()
            .hscrollbar_policy(PolicyType::Automatic)
            .vscrollbar_policy(PolicyType::Never)
            .hexpand(true)
            .build();
        let tab_strip = GtkBox::new(Orientation::Horizontal, 6);
        tab_scroll.set_child(Some(&tab_strip));

        let new_tab_btn = Button::from_icon_name("list-add-symbolic");
        new_tab_btn.set_tooltip_text(Some("New Tab (Ctrl+T)"));
        new_tab_btn.add_css_class("quartz-icon-btn");

        tabbar_wrap.append(&tab_scroll);
        tabbar_wrap.append(&new_tab_btn);

        let progress_bar = ProgressBar::new();
        progress_bar.add_css_class("quartz-progress");
        progress_bar.set_visible(false);

        // Slide-Down Find Bar
        let find_revealer = Revealer::builder()
            .transition_type(RevealerTransitionType::SlideDown)
            .reveal_child(false)
            .build();
        let find_box = GtkBox::new(Orientation::Horizontal, 8);
        find_box.add_css_class("quartz-findbar");
        let find_entry = Entry::builder().placeholder_text("Find in page...").build();
        find_entry.add_css_class("quartz-find-entry");
        let find_prev = Button::from_icon_name("go-up-symbolic");
        let find_next = Button::from_icon_name("go-down-symbolic");
        let find_close = Button::from_icon_name("window-close-symbolic");
        for b in [&find_prev, &find_next, &find_close] {
            b.add_css_class("quartz-icon-btn");
        }
        find_box.append(&find_entry);
        find_box.append(&find_prev);
        find_box.append(&find_next);
        find_box.append(&find_close);
        find_revealer.set_child(Some(&find_box));

        let stack = Stack::new();
        stack.set_transition_type(StackTransitionType::Crossfade);
        stack.set_transition_duration(120);
        stack.set_hexpand(true);
        stack.set_vexpand(true);

        root_vbox.append(&tabbar_wrap);
        root_vbox.append(&progress_bar);
        root_vbox.append(&find_revealer);
        root_vbox.append(&stack);
        window.set_child(Some(&root_vbox));

        // Open initial Apple-Style Start Page Tab
        open_tab(
            &state, &stack, &tab_strip, &omnibox, &reload_btn, &progress_bar,
            &normal_session, &private_session, &context, None, false,
        );

        // Engine Picker Popover Content
        {
            let box_list = GtkBox::new(Orientation::Vertical, 2);
            let hdr = Label::new(Some("SEARCH ENGINE"));
            hdr.add_css_class("quartz-section-title");
            hdr.set_xalign(0.0);
            box_list.append(&hdr);
            for (idx, eng) in ENGINES.iter().enumerate() {
                let row = Button::with_label(&format!("{} ({})", eng.name, eng.bang));
                row.add_css_class("quartz-menu-row");
                if let Some(child) = row.child().and_then(|c| c.downcast::<Label>().ok()) {
                    child.set_xalign(0.0);
                }
                let st = state.clone();
                let ebtn = engine_btn.clone();
                let epop = engine_popover.clone();
                row.connect_clicked(move |_| {
                    st.borrow_mut().default_engine_idx = idx;
                    ebtn.set_label(eng.short);
                    epop.popdown();
                });
                box_list.append(&row);
            }
            engine_popover.set_child(Some(&box_list));
        }

        // Shield Popover Content
        {
            let sbox = GtkBox::new(Orientation::Vertical, 6);
            let title = Label::new(Some("Quartz Privacy Shield"));
            title.add_css_class("quartz-section-title");
            title.set_xalign(0.0);
            let status_lbl = Label::new(Some("Cookie banners & common trackers are hidden."));
            status_lbl.add_css_class("quartz-muted-label");
            let toggle_btn = Button::with_label("Toggle Shield (Reloads Tab)");
            toggle_btn.add_css_class("quartz-menu-row");
            let st = state.clone();
            let sbtn = shield_btn.clone();
            let stk = stack.clone();
            let slbl = status_lbl.clone();
            let spop = shield_popover.clone();
            toggle_btn.connect_clicked(move |_| {
                let enabled = {
                    let mut s = st.borrow_mut();
                    s.shield_enabled = !s.shield_enabled;
                    s.shield_enabled
                };
                if enabled {
                    sbtn.add_css_class("quartz-shield-active");
                    slbl.set_text("Cookie banners & common trackers are hidden.");
                } else {
                    sbtn.remove_css_class("quartz-shield-active");
                    slbl.set_text("Shield paused for new tabs.");
                }
                if let Some(wv) = stk.visible_child().and_then(|w| w.downcast::<WebView>().ok()) {
                    wv.reload();
                }
                spop.popdown();
            });
            sbox.append(&title);
            sbox.append(&status_lbl);
            sbox.append(&toggle_btn);
            shield_popover.set_child(Some(&sbox));
        }

        // Bookmarks Popover Dynamic Refresh
        {
            let bpop = bookmarks_popover.clone();
            let stk = stack.clone();
            let omni = omnibox.clone();
            let st = state.clone();
            let n_sess = normal_session.clone();
            let p_sess = private_session.clone();
            let ctx = context.clone();
            let tstrip = tab_strip.clone();
            let rbtn = reload_btn.clone();
            let pbar = progress_bar.clone();
            bpop.connect_show(move |pop| {
                let vbox = GtkBox::new(Orientation::Vertical, 4);
                let add_row = Button::with_label("★  Bookmark Current Page");
                add_row.add_css_class("quartz-menu-row");
                let stk_a = stk.clone();
                let pop_a = pop.clone();
                add_row.connect_clicked(move |_| {
                    if let Some(wv) = stk_a.visible_child().and_then(|w| w.downcast::<WebView>().ok()) {
                        let u = wv.uri().map(|s| s.to_string()).unwrap_or_default();
                        let t = wv.title().map(|s| s.to_string()).unwrap_or_default();
                        add_bookmark(&t, &u);
                    }
                    pop_a.popdown();
                });
                vbox.append(&add_row);
                vbox.append(&Separator::new(Orientation::Horizontal));

                let items = load_bookmarks();
                if items.is_empty() {
                    let empty = Label::new(Some("No saved bookmarks yet."));
                    empty.add_css_class("quartz-muted-label");
                    vbox.append(&empty);
                } else {
                    for (title, url) in items.into_iter().take(12) {
                        let row_box = GtkBox::new(Orientation::Horizontal, 4);
                        let open_b = Button::with_label(&title);
                        open_b.add_css_class("quartz-menu-row");
                        open_b.set_hexpand(true);
                        if let Some(l) = open_b.child().and_then(|c| c.downcast::<Label>().ok()) {
                            l.set_xalign(0.0);
                            l.set_max_width_chars(28);
                            l.set_ellipsize(gtk::pango::EllipsizeMode::End);
                        }
                        let del_b = Button::from_icon_name("user-trash-symbolic");
                        del_b.add_css_class("quartz-icon-btn");

                        let url_open = url.clone();
                        let st_o = st.clone();
                        let stk_o = stk.clone();
                        let tstrip_o = tstrip.clone();
                        let omni_o = omni.clone();
                        let rbtn_o = rbtn.clone();
                        let pbar_o = pbar.clone();
                        let ns_o = n_sess.clone();
                        let ps_o = p_sess.clone();
                        let ctx_o = ctx.clone();
                        let pop_o = pop.clone();
                        open_b.connect_clicked(move |_| {
                            open_tab(
                                &st_o, &stk_o, &tstrip_o, &omni_o, &rbtn_o, &pbar_o,
                                &ns_o, &ps_o, &ctx_o, Some(&url_open), false,
                            );
                            pop_o.popdown();
                        });

                        let url_del = url;
                        let pop_d = pop.clone();
                        del_b.connect_clicked(move |_| {
                            remove_bookmark(&url_del);
                            pop_d.popdown();
                        });

                        row_box.append(&open_b);
                        row_box.append(&del_b);
                        vbox.append(&row_box);
                    }
                }
                pop.set_child(Some(&vbox));
            });
        }

        // Downloads Popover Dynamic Refresh
        {
            let dpop = downloads_popover.clone();
            let st = state.clone();
            dpop.connect_show(move |pop| {
                let vbox = GtkBox::new(Orientation::Vertical, 4);
                let hdr = Label::new(Some("DOWNLOADS (~/Downloads)"));
                hdr.add_css_class("quartz-section-title");
                hdr.set_xalign(0.0);
                vbox.append(&hdr);
                let list = st.borrow().downloads.clone();
                if list.is_empty() {
                    let empty = Label::new(Some("No downloads in this session."));
                    empty.add_css_class("quartz-muted-label");
                    vbox.append(&empty);
                } else {
                    for rec in list.iter().rev().take(8) {
                        let status = if rec.done {
                            "Done".to_string()
                        } else {
                            format!("{:.0}%", rec.progress * 100.0)
                        };
                        let lbl = Label::new(Some(&format!("{}  ·  {}", rec.filename, status)));
                        lbl.set_xalign(0.0);
                        lbl.add_css_class("quartz-muted-label");
                        vbox.append(&lbl);
                    }
                }
                pop.set_child(Some(&vbox));
            });
        }

        // Main Browser Menu Popover (Theme, Zoom, Find, New Private Tab)
        {
            let mbox = GtkBox::new(Orientation::Vertical, 3);
            let new_priv_row = Button::with_label("New Private Tab   (Ctrl+Shift+P)");
            let find_row = Button::with_label("Find in Page   (Ctrl+F)");
            let theme_row = Button::with_label("Toggle Light / Dark Theme");
            let zoom_row = GtkBox::new(Orientation::Horizontal, 4);
            let z_out = Button::with_label("A-");
            let z_rst = Button::with_label("100%");
            let z_in = Button::with_label("A+");

            for b in [&new_priv_row, &find_row, &theme_row] {
                b.add_css_class("quartz-menu-row");
                if let Some(l) = b.child().and_then(|c| c.downcast::<Label>().ok()) {
                    l.set_xalign(0.0);
                }
            }
            for b in [&z_out, &z_rst, &z_in] {
                b.add_css_class("quartz-menu-row");
                b.set_hexpand(true);
            }
            zoom_row.append(&z_out);
            zoom_row.append(&z_rst);
            zoom_row.append(&z_in);

            mbox.append(&new_priv_row);
            mbox.append(&find_row);
            mbox.append(&theme_row);
            mbox.append(&Separator::new(Orientation::Horizontal));
            mbox.append(&zoom_row);
            menu_popover.set_child(Some(&mbox));

            let st_p = state.clone();
            let stk_p = stack.clone();
            let ts_p = tab_strip.clone();
            let om_p = omnibox.clone();
            let rb_p = reload_btn.clone();
            let pb_p = progress_bar.clone();
            let ns_p = normal_session.clone();
            let ps_p = private_session.clone();
            let cx_p = context.clone();
            let mpop_p = menu_popover.clone();
            new_priv_row.connect_clicked(move |_| {
                open_tab(&st_p, &stk_p, &ts_p, &om_p, &rb_p, &pb_p, &ns_p, &ps_p, &cx_p, None, true);
                mpop_p.popdown();
            });

            let frev = find_revealer.clone();
            let fentry = find_entry.clone();
            let mpop_f = menu_popover.clone();
            find_row.connect_clicked(move |_| {
                frev.set_reveal_child(true);
                fentry.grab_focus();
                mpop_f.popdown();
            });

            let st_t = state.clone();
            let win_t = window.clone();
            let mpop_t = menu_popover.clone();
            theme_row.connect_clicked(move |_| {
                let (dark, eng_idx) = {
                    let mut s = st_t.borrow_mut();
                    s.dark_mode = !s.dark_mode;
                    save_dark_pref(s.dark_mode);
                    (s.dark_mode, s.default_engine_idx)
                };
                apply_theme(&win_t, dark);
                for t in &st_t.borrow().tabs {
                    if t.is_start_page {
                        t.webview.load_html(&build_start_page_html(dark, eng_idx, t.is_private), Some("about:blank"));
                    }
                }
                mpop_t.popdown();
            });

            let stk_zo = stack.clone();
            z_out.connect_clicked(move |_| {
                if let Some(wv) = stk_zo.visible_child().and_then(|w| w.downcast::<WebView>().ok()) {
                    wv.set_zoom_level((wv.zoom_level() - 0.1).max(0.5));
                }
            });
            let stk_zr = stack.clone();
            z_rst.connect_clicked(move |_| {
                if let Some(wv) = stk_zr.visible_child().and_then(|w| w.downcast::<WebView>().ok()) {
                    wv.set_zoom_level(1.0);
                }
            });
            let stk_zi = stack.clone();
            z_in.connect_clicked(move |_| {
                if let Some(wv) = stk_zi.visible_child().and_then(|w| w.downcast::<WebView>().ok()) {
                    wv.set_zoom_level((wv.zoom_level() + 0.1).min(2.5));
                }
            });
        }

        // Toolbar Actions
        {
            let stk = stack.clone();
            back_btn.connect_clicked(move |_| {
                if let Some(wv) = stk.visible_child().and_then(|w| w.downcast::<WebView>().ok()) {
                    wv.go_back();
                }
            });
        }
        {
            let stk = stack.clone();
            fwd_btn.connect_clicked(move |_| {
                if let Some(wv) = stk.visible_child().and_then(|w| w.downcast::<WebView>().ok()) {
                    wv.go_forward();
                }
            });
        }
        {
            let stk = stack.clone();
            reload_btn.connect_clicked(move |_| {
                if let Some(wv) = stk.visible_child().and_then(|w| w.downcast::<WebView>().ok()) {
                    if wv.is_loading() { wv.stop_loading(); } else { wv.reload(); }
                }
            });
        }
        {
            let st = state.clone();
            let stk = stack.clone();
            let om = omnibox.clone();
            home_btn.connect_clicked(move |_| {
                let mut s = st.borrow_mut();
                let dark = s.dark_mode;
                let eng = s.default_engine_idx;
                let aid = s.active_id.clone();
                if let Some(t) = s.tabs.iter_mut().find(|t| t.id == aid) {
                    t.is_start_page = true;
                    t.saved_uri = "quartz://start".to_string();
                    t.title_label.set_text(if t.is_private { "Private Tab" } else { "Start Page" });
                    t.webview.load_html(&build_start_page_html(dark, eng, t.is_private), Some("about:blank"));
                    om.set_text("");
                    stk.set_visible_child(&t.webview);
                }
            });
        }
        {
            let st = state.clone();
            let stk = stack.clone();
            let ts = tab_strip.clone();
            let om = omnibox.clone();
            let rb = reload_btn.clone();
            let pb = progress_bar.clone();
            let ns = normal_session.clone();
            let ps = private_session.clone();
            let cx = context.clone();
            new_tab_btn.connect_clicked(move |_| {
                open_tab(&st, &stk, &ts, &om, &rb, &pb, &ns, &ps, &cx, None, false);
            });
        }
        {
            let st = state.clone();
            let stk = stack.clone();
            let ts = tab_strip.clone();
            let om = omnibox.clone();
            let rb = reload_btn.clone();
            let pb = progress_bar.clone();
            let ns = normal_session.clone();
            let ps = private_session.clone();
            let cx = context.clone();
            private_btn.connect_clicked(move |_| {
                open_tab(&st, &stk, &ts, &om, &rb, &pb, &ns, &ps, &cx, None, true);
            });
        }

        // Omnibox Enter Navigation
        {
            let st = state.clone();
            let stk = stack.clone();
            omnibox.connect_activate(move |entry| {
                let (eng_idx, dark, aid) = {
                    let s = st.borrow();
                    (s.default_engine_idx, s.dark_mode, s.active_id.clone())
                };
                let target = resolve_query(entry.text().as_str(), eng_idx);
                if target == "quartz://start" {
                    let mut s = st.borrow_mut();
                    if let Some(t) = s.tabs.iter_mut().find(|t| t.id == aid) {
                        t.is_start_page = true;
                        t.webview.load_html(&build_start_page_html(dark, eng_idx, t.is_private), Some("about:blank"));
                    }
                } else if let Some(wv) = stk.visible_child().and_then(|w| w.downcast::<WebView>().ok()) {
                    wv.load_uri(&target);
                }
            });
        }

        // Find Bar Wiring
        {
            let stk = stack.clone();
            find_entry.connect_changed(move |e| {
                if let Some(wv) = stk.visible_child().and_then(|w| w.downcast::<WebView>().ok()) {
                    if let Some(fc) = wv.find_controller() {
                        let txt = e.text();
                        if txt.is_empty() {
                            fc.search_finish();
                        } else {
                            fc.search(
                                txt.as_str(),
                                (FindOptions::CASE_INSENSITIVE | FindOptions::WRAP_AROUND).bits(),
                                512,
                            );
                        }
                    }
                }
            });
            let stk_n = stack.clone();
            find_next.connect_clicked(move |_| {
                if let Some(wv) = stk_n.visible_child().and_then(|w| w.downcast::<WebView>().ok()) {
                    if let Some(fc) = wv.find_controller() { fc.search_next(); }
                }
            });
            let stk_p = stack.clone();
            find_prev.connect_clicked(move |_| {
                if let Some(wv) = stk_p.visible_child().and_then(|w| w.downcast::<WebView>().ok()) {
                    if let Some(fc) = wv.find_controller() { fc.search_previous(); }
                }
            });
            let stk_c = stack.clone();
            let frev_c = find_revealer.clone();
            find_close.connect_clicked(move |_| {
                frev_c.set_reveal_child(false);
                if let Some(wv) = stk_c.visible_child().and_then(|w| w.downcast::<WebView>().ok()) {
                    if let Some(fc) = wv.find_controller() { fc.search_finish(); }
                }
            });
        }

        // Keyboard Shortcuts
        {
            let key_ctrl = EventControllerKey::new();
            let st_k = state.clone();
            let stk_k = stack.clone();
            let ts_k = tab_strip.clone();
            let om_k = omnibox.clone();
            let rb_k = reload_btn.clone();
            let pb_k = progress_bar.clone();
            let ns_k = normal_session.clone();
            let ps_k = private_session.clone();
            let cx_k = context.clone();
            let frev_k = find_revealer.clone();
            let fentry_k = find_entry.clone();
            let win_k = window.clone();

            key_ctrl.connect_key_pressed(move |_, key, _, mods| {
                let ctrl = mods.contains(gtk::gdk::ModifierType::CONTROL_MASK);
                let shift = mods.contains(gtk::gdk::ModifierType::SHIFT_MASK);

                if key == gtk::gdk::Key::F11 {
                    win_k.set_fullscreened(!win_k.is_fullscreen());
                    return gtk::glib::Propagation::Stop;
                }
                if key == gtk::gdk::Key::F5 {
                    if let Some(wv) = stk_k.visible_child().and_then(|w| w.downcast::<WebView>().ok()) {
                        wv.reload();
                    }
                    return gtk::glib::Propagation::Stop;
                }
                if key == gtk::gdk::Key::Escape && frev_k.reveals_child() {
                    frev_k.set_reveal_child(false);
                    if let Some(wv) = stk_k.visible_child().and_then(|w| w.downcast::<WebView>().ok()) {
                        if let Some(fc) = wv.find_controller() { fc.search_finish(); }
                    }
                    return gtk::glib::Propagation::Stop;
                }
                if ctrl {
                    match key {
                        gtk::gdk::Key::t | gtk::gdk::Key::T => {
                            open_tab(&st_k, &stk_k, &ts_k, &om_k, &rb_k, &pb_k, &ns_k, &ps_k, &cx_k, None, false);
                            return gtk::glib::Propagation::Stop;
                        }
                        gtk::gdk::Key::p | gtk::gdk::Key::P if shift => {
                            open_tab(&st_k, &stk_k, &ts_k, &om_k, &rb_k, &pb_k, &ns_k, &ps_k, &cx_k, None, true);
                            return gtk::glib::Propagation::Stop;
                        }
                        gtk::gdk::Key::w | gtk::gdk::Key::W => {
                            let mut s = st_k.borrow_mut();
                            let aid = s.active_id.clone();
                            if s.tabs.len() > 1 {
                                if let Some(pos) = s.tabs.iter().position(|t| t.id == aid) {
                                    let removed = s.tabs.remove(pos);
                                    ts_k.remove(&removed.pill_box);
                                    stk_k.remove(&removed.webview);
                                    let next_idx = pos.min(s.tabs.len() - 1);
                                    s.active_id = s.tabs[next_idx].id.clone();
                                    sync_active_tab_ui(&s, &stk_k, &om_k, &rb_k, &pb_k);
                                }
                            }
                            return gtk::glib::Propagation::Stop;
                        }
                        gtk::gdk::Key::l | gtk::gdk::Key::L => {
                            om_k.grab_focus();
                            om_k.select_region(0, -1);
                            return gtk::glib::Propagation::Stop;
                        }
                        gtk::gdk::Key::r | gtk::gdk::Key::R => {
                            if let Some(wv) = stk_k.visible_child().and_then(|w| w.downcast::<WebView>().ok()) {
                                wv.reload();
                            }
                            return gtk::glib::Propagation::Stop;
                        }
                        gtk::gdk::Key::f | gtk::gdk::Key::F => {
                            frev_k.set_reveal_child(true);
                            fentry_k.grab_focus();
                            return gtk::glib::Propagation::Stop;
                        }
                        gtk::gdk::Key::equal | gtk::gdk::Key::plus => {
                            if let Some(wv) = stk_k.visible_child().and_then(|w| w.downcast::<WebView>().ok()) {
                                wv.set_zoom_level((wv.zoom_level() + 0.1).min(2.5));
                            }
                            return gtk::glib::Propagation::Stop;
                        }
                        gtk::gdk::Key::minus => {
                            if let Some(wv) = stk_k.visible_child().and_then(|w| w.downcast::<WebView>().ok()) {
                                wv.set_zoom_level((wv.zoom_level() - 0.1).max(0.5));
                            }
                            return gtk::glib::Propagation::Stop;
                        }
                        gtk::gdk::Key::_0 => {
                            if let Some(wv) = stk_k.visible_child().and_then(|w| w.downcast::<WebView>().ok()) {
                                wv.set_zoom_level(1.0);
                            }
                            return gtk::glib::Propagation::Stop;
                        }
                        _ => {}
                    }
                }
                gtk::glib::Propagation::Proceed
            });
            window.add_controller(key_ctrl);
        }

        // Idle Background Tab Hibernation (RAM Optimization)
        let st_idle = state.clone();
        gtk::glib::timeout_add_local(Duration::from_secs(10), move || {
            let now = Instant::now();
            let mut s = st_idle.borrow_mut();
            let active_id = s.active_id.clone();
            for t in &mut s.tabs {
                if t.id != active_id && !t.frozen && now.duration_since(t.last_active).as_secs() >= IDLE_SLEEP_SECS {
                    if !t.is_start_page {
                        if let Some(u) = t.webview.uri() {
                            if u != "about:blank" {
                                t.saved_uri = u.to_string();
                            }
                        }
                    }
                    t.webview.terminate_web_process();
                    t.frozen = true;
                }
            }
            gtk::glib::ControlFlow::Continue
        });

        window.present();
    });

    app.run();
}`;

const BUILD_DEB_SH = `#!/usr/bin/env bash
set -euo pipefail

VERSION="\${1:-0.4.0}"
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

VERSION="\${1:-0.4.0}"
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

  export PATH="$HOME/.cargo/bin:$PATH"
  if [ -f "$HOME/.cargo/env" ]; then
    . "$HOME/.cargo/env"
  fi
  if ! command -v cargo >/dev/null 2>&1; then
    curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh -s -- -y
    export PATH="$HOME/.cargo/bin:$PATH"
    [ -f "$HOME/.cargo/env" ] && . "$HOME/.cargo/env"
  fi

  if ! git clone --depth 1 "$REPO_URL.git" "$TMP_DIR/quartz" 2>/dev/null; then
    if declare -F write_embedded_source >/dev/null 2>&1; then
      echo "[2/3] GitHub repo not reachable — using embedded Quartz v0.4.0 source..."
      write_embedded_source "$TMP_DIR/quartz"
    else
      echo "Error: Could not clone $REPO_URL.git. Push the repo kit to GitHub or use the direct installer from the website."
      exit 1
    fi
  elif [ ! -f "$TMP_DIR/quartz/packaging/build-deb.sh" ] || [ ! -f "$TMP_DIR/quartz/Cargo.toml" ]; then
    if declare -F write_embedded_source >/dev/null 2>&1; then
      echo "[2/3] Native build scripts not in repo yet — injecting embedded Quartz v0.4.0 source..."
      write_embedded_source "$TMP_DIR/quartz"
    else
      echo "Error: packaging/build-deb.sh not found in $REPO_URL."
      exit 1
    fi
  fi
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
echo "  git tag v0.4.0 && git push origin v0.4.0  # Triggers GitHub Actions to publish .deb, .rpm, and .AppImage!"
`;
}

function buildSelfContainedInstaller(): string {
  const embeddedHelper = `write_embedded_source() {
  local target_dir="$1"
  mkdir -p "$target_dir/src" "$target_dir/packaging"

  cat << 'EOF' > "$target_dir/Cargo.toml"
${CARGO_TOML}
EOF

  cat << 'EOF' > "$target_dir/src/main.rs"
${MAIN_RS}
EOF

  cat << 'EOF' > "$target_dir/src/style.css"
${STYLE_CSS}
EOF

  cat << 'EOF' > "$target_dir/packaging/quartz-browser.desktop"
${DESKTOP_FILE}
EOF

  cat << 'EOF' > "$target_dir/packaging/quartz-browser.svg"
${SVG_ICON}
EOF

  cat << 'EOF' > "$target_dir/packaging/build-deb.sh"
${BUILD_DEB_SH}
EOF
  chmod +x "$target_dir/packaging/build-deb.sh"

  cat << 'EOF' > "$target_dir/packaging/build-rpm.sh"
${BUILD_RPM_SH}
EOF
  chmod +x "$target_dir/packaging/build-rpm.sh"

  cat << 'EOF' > "$target_dir/packaging/build-appimage.sh"
${BUILD_APPIMAGE_SH}
EOF
  chmod +x "$target_dir/packaging/build-appimage.sh"
}
`;

  return INSTALL_SH.replace(
    'TMP_DIR="$(mktemp -d)"',
    `${embeddedHelper}\nTMP_DIR="$(mktemp -d)"`
  );
}

export function getGitHubRepoKit(): GitHubRepoKit {
  return {
    readmeMd: README_MD,
    installSh: INSTALL_SH,
    selfContainedInstallSh: buildSelfContainedInstaller(),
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
