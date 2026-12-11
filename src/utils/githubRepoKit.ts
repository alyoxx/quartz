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
version = "1.0.0"
edition = "2021"
description = "Quartz Browser v1.0 — Apple-styled ultra-light Linux browser with extensions, tab workspaces, split view & Chromium-grade settings"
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

const STYLE_CSS = `/* Quartz Browser v1.0.0 — Apple Sequoia × Modern SaaS GTK4 Theme */

window.quartz-window.quartz-light {
  background-color: #f3f5f8;
  color: #1d1d1f;
}

window.quartz-window.quartz-dark {
  background-color: #090c12;
  color: #f5f5f7;
}

/* Unified Frosted HeaderBar */
window.quartz-light headerbar.quartz-header {
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.98), rgba(247, 249, 252, 0.96));
  border-bottom: 1px solid rgba(0, 0, 0, 0.06);
  box-shadow: none;
  min-height: 54px;
  padding: 6px 12px;
}

window.quartz-dark headerbar.quartz-header {
  background: linear-gradient(180deg, rgba(20, 24, 34, 0.98), rgba(14, 18, 26, 0.96));
  border-bottom: 1px solid rgba(255, 255, 255, 0.07);
  box-shadow: none;
  min-height: 54px;
  padding: 6px 12px;
}

button.quartz-icon-btn,
menubutton.quartz-icon-btn > button {
  border-radius: 10px;
  min-width: 32px;
  min-height: 32px;
  padding: 0 7px;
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
  background-color: rgba(255, 255, 255, 0.09);
}

.quartz-active-toggle,
menubutton.quartz-active-toggle > button {
  background-color: rgba(10, 132, 255, 0.14);
  color: #0a84ff;
}

/* Smart Apple Omnibox */
.quartz-omnibox-shell {
  border-radius: 999px;
  min-height: 38px;
  padding: 2px 6px;
  transition: all 150ms ease;
}

window.quartz-light .quartz-omnibox-shell {
  background-color: #e9edf3;
  border: 1px solid rgba(0, 0, 0, 0.055);
}

window.quartz-light .quartz-omnibox-shell:focus-within {
  background-color: #ffffff;
  border-color: #0a84ff;
  box-shadow: 0 0 0 3px rgba(10, 132, 255, 0.16);
}

window.quartz-dark .quartz-omnibox-shell {
  background-color: #191e2a;
  border: 1px solid rgba(255, 255, 255, 0.08);
}

window.quartz-dark .quartz-omnibox-shell:focus-within {
  background-color: #10141e;
  border-color: #0a84ff;
  box-shadow: 0 0 0 3px rgba(10, 132, 255, 0.25);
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
  background-color: rgba(255, 255, 255, 0.95);
  color: #0071e3;
}

window.quartz-dark menubutton.quartz-engine-chip > button {
  background-color: rgba(255, 255, 255, 0.09);
  color: #60a5fa;
}

menubutton.quartz-shield-chip > button,
button.quartz-mini-pill {
  border-radius: 999px;
  min-height: 26px;
  min-width: 26px;
  padding: 0 7px;
  background: transparent;
  border: none;
  box-shadow: none;
  font-size: 11px;
  font-weight: 600;
}

.quartz-shield-active {
  color: #30d158;
}

/* Horizontal Capsule Tab Bar & Vertical Arc-Style Sidebar */
.quartz-tabbar-wrap {
  padding: 6px 12px;
  min-height: 42px;
}

window.quartz-light .quartz-tabbar-wrap {
  background-color: #f3f5f8;
  border-bottom: 1px solid rgba(0, 0, 0, 0.06);
}

window.quartz-dark .quartz-tabbar-wrap {
  background-color: #0d1119;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
}

.quartz-sidebar {
  min-width: 235px;
  padding: 10px;
}

window.quartz-light .quartz-sidebar {
  background-color: #f1f3f7;
  border-right: 1px solid rgba(0, 0, 0, 0.07);
}

window.quartz-dark .quartz-sidebar {
  background-color: #0d1119;
  border-right: 1px solid rgba(255, 255, 255, 0.07);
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
  background-color: rgba(255, 255, 255, 0.04);
  color: #9ca3af;
}

window.quartz-dark .quartz-tab-pill:hover {
  background-color: rgba(255, 255, 255, 0.085);
}

window.quartz-dark .quartz-tab-pill.quartz-tab-active {
  background-color: #212838;
  color: #f5f5f7;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.45), 0 0 0 1px rgba(255, 255, 255, 0.08);
}

.quartz-tab-pill.quartz-tab-private.quartz-tab-active {
  box-shadow: 0 0 0 1.5px rgba(191, 90, 242, 0.6);
}

.quartz-tab-pill.quartz-tab-pinned {
  border-left: 2px solid #0a84ff;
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

/* Bookmarks Bar */
.quartz-bookmarks-bar {
  padding: 4px 12px;
  min-height: 32px;
}

window.quartz-light .quartz-bookmarks-bar {
  background-color: #f9fafc;
  border-bottom: 1px solid rgba(0, 0, 0, 0.05);
}

window.quartz-dark .quartz-bookmarks-bar {
  background-color: #111621;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
}

button.quartz-bm-chip {
  background: transparent;
  border: none;
  border-radius: 8px;
  padding: 2px 9px;
  font-size: 11.5px;
  box-shadow: none;
}

window.quartz-light button.quartz-bm-chip:hover {
  background-color: rgba(0, 0, 0, 0.05);
}

window.quartz-dark button.quartz-bm-chip:hover {
  background-color: rgba(255, 255, 255, 0.08);
}

/* Group Badge */
.quartz-group-chip {
  border-radius: 8px;
  padding: 3px 8px;
  font-size: 11px;
  font-weight: 600;
  border: none;
  box-shadow: none;
}

.quartz-group-active {
  background-color: #0a84ff;
  color: #ffffff;
}

.quartz-private-dot {
  color: #bf5af2;
  font-weight: 700;
  font-size: 11px;
}

.quartz-pin-dot {
  color: #0a84ff;
  font-weight: 700;
  font-size: 11px;
}

/* Slim Progress Bar */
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

/* Find Bar */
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

/* Popovers & Menu Rows */
popover.quartz-popover > contents {
  border-radius: 16px;
  padding: 10px;
}

window.quartz-light popover.quartz-popover > contents {
  background-color: #ffffff;
  border: 1px solid rgba(0, 0, 0, 0.08);
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.14);
}

window.quartz-dark popover.quartz-popover > contents {
  background-color: #161b26;
  border: 1px solid rgba(255, 255, 255, 0.10);
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.7);
}

button.quartz-menu-row {
  background: transparent;
  border: none;
  box-shadow: none;
  border-radius: 10px;
  padding: 7px 11px;
  font-size: 12.5px;
}

window.quartz-light button.quartz-menu-row:hover {
  background-color: #f1f3f6;
}

window.quartz-dark button.quartz-menu-row:hover {
  background-color: rgba(255, 255, 255, 0.08);
}

.quartz-section-title {
  font-size: 10.5px;
  font-weight: 700;
  opacity: 0.55;
  padding: 5px 10px 3px 10px;
}

.quartz-muted-label {
  font-size: 12px;
  opacity: 0.7;
  padding: 6px 10px;
}`;

const MAIN_RS = `// Quartz Browser v1.0.0 — Complete Apple-Style Linux Browser (GTK4 + WebKitGTK 6.0)
// Incorporates Chromium-style settings, extensions engine, tab workspaces, pin/sleep, split view & Firefox privacy
use gtk4 as gtk;
use gtk::prelude::*;
use gtk::{
    Application, ApplicationWindow, Box as GtkBox, Button, CssProvider, Entry, EventControllerKey,
    HeaderBar, Label, MenuButton, Orientation, Paned, PolicyType, Popover, ProgressBar, Revealer,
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
    UserContentInjectedFrames, UserContentManager, UserScript, UserScriptInjectionTime,
    UserStyleLevel, UserStyleSheet, WebContext, WebView,
};

#[global_allocator]
static GLOBAL: mimalloc::MiMalloc = mimalloc::MiMalloc;

#[derive(Clone, Copy)]
struct SearchEngineSpec {
    short: &'static str,
    name: &'static str,
    bang: &'static str,
    template: &'static str,
}

const ENGINES: &[SearchEngineSpec] = &[
    SearchEngineSpec { short: "DDG", name: "DuckDuckGo", bang: "!ddg", template: "https://duckduckgo.com/?q={}" },
    SearchEngineSpec { short: "Google", name: "Google", bang: "!g", template: "https://www.google.com/search?q={}" },
    SearchEngineSpec { short: "Brave", name: "Brave Search", bang: "!b", template: "https://search.brave.com/search?q={}" },
    SearchEngineSpec { short: "Startpage", name: "Startpage", bang: "!sp", template: "https://www.startpage.com/do/search?query={}" },
    SearchEngineSpec { short: "ArchWiki", name: "ArchWiki", bang: "!arch", template: "https://wiki.archlinux.org/index.php?search={}" },
    SearchEngineSpec { short: "GitHub", name: "GitHub", bang: "!gh", template: "https://github.com/search?q={}&type=repositories" },
    SearchEngineSpec { short: "Wiki", name: "Wikipedia", bang: "!wiki", template: "https://en.wikipedia.org/w/index.php?search={}" },
];

const UBLOCK_LITE_CSS: &str = r###"
[class*="cookie-banner"], [class*="cookie-consent"], [id*="cookie"], [class*="consent"],
#onetrust-banner-sdk, .qc-cmp2-container, [aria-label*="cookie" i],
[class*="ad-banner"], [id*="google_ads"], iframe[id*="google_ads"], ins.adsbygoogle,
[data-ad-slot], [class*="sponsored-ad"] {
  display: none !important;
}
"###;

const MIDNIGHT_DARK_CSS: &str = r###"
html { filter: invert(0.90) hue-rotate(180deg) !important; background: #111 !important; }
img, video, picture, canvas, svg { filter: invert(1) hue-rotate(180deg) !important; }
"###;

const READER_MODE_CSS: &str = r###"
body {
  max-width: 720px !important;
  margin: 40px auto !important;
  padding: 0 24px !important;
  font-family: Georgia, "Charter", "IBM Plex Sans Arabic", serif !important;
  font-size: 19px !important;
  line-height: 1.78 !important;
}
nav, aside, footer, header, [role="banner"], [role="navigation"], [class*="sidebar"] {
  opacity: 0.25 !important;
}
"###;

#[derive(Clone, Copy, PartialEq, Eq)]
enum Workspace {
    Personal,
    Work,
    Dev,
}

#[allow(dead_code)]
impl Workspace {
    fn label(self) -> &'static str {
        match self {
            Workspace::Personal => "Personal",
            Workspace::Work => "Work",
            Workspace::Dev => "Dev",
        }
    }
    fn code(self) -> &'static str {
        match self {
            Workspace::Personal => "personal",
            Workspace::Work => "work",
            Workspace::Dev => "dev",
        }
    }
    fn from_code(s: &str) -> Self {
        match s {
            "work" => Workspace::Work,
            "dev" => Workspace::Dev,
            _ => Workspace::Personal,
        }
    }
}

#[derive(Clone)]
struct BrowserPrefs {
    dark_mode: bool,
    vertical_tabs: bool,
    bookmarks_bar: bool,
    default_engine_idx: usize,
    sleep_secs: u64,
    ext_shield: bool,
    ext_midnight: bool,
    ext_clean_urls: bool,
    ext_reader: bool,
}

impl Default for BrowserPrefs {
    fn default() -> Self {
        Self {
            dark_mode: false,
            vertical_tabs: false,
            bookmarks_bar: true,
            default_engine_idx: 0,
            sleep_secs: 60,
            ext_shield: true,
            ext_midnight: false,
            ext_clean_urls: true,
            ext_reader: false,
        }
    }
}

#[derive(Clone)]
struct TabEntry {
    id: String,
    webview: WebView,
    pill_box: GtkBox,
    title_label: Label,
    last_active: Instant,
    frozen: bool,
    pinned: bool,
    is_private: bool,
    is_start_page: bool,
    workspace: Workspace,
    saved_uri: String,
    title_text: String,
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
    active_workspace: Option<Workspace>,
    split_mode: bool,
    prefs: BrowserPrefs,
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

fn extensions_dir() -> PathBuf {
    let dir = config_dir().join("extensions");
    let _ = fs::create_dir_all(&dir);
    dir
}

fn downloads_dir() -> PathBuf {
    let home = std::env::var("HOME").unwrap_or_else(|_| "/tmp".to_string());
    let dir = PathBuf::from(home).join("Downloads");
    let _ = fs::create_dir_all(&dir);
    dir
}

fn load_prefs() -> BrowserPrefs {
    let mut prefs = BrowserPrefs::default();
    let content = fs::read_to_string(config_dir().join("prefs.txt")).unwrap_or_default();
    for line in content.lines() {
        if let Some((k, v)) = line.split_once('=') {
            match k.trim() {
                "dark_mode" => prefs.dark_mode = v.trim() == "1",
                "vertical_tabs" => prefs.vertical_tabs = v.trim() == "1",
                "bookmarks_bar" => prefs.bookmarks_bar = v.trim() == "1",
                "default_engine_idx" => prefs.default_engine_idx = v.trim().parse().unwrap_or(0),
                "sleep_secs" => prefs.sleep_secs = v.trim().parse().unwrap_or(60),
                "ext_shield" => prefs.ext_shield = v.trim() == "1",
                "ext_midnight" => prefs.ext_midnight = v.trim() == "1",
                "ext_clean_urls" => prefs.ext_clean_urls = v.trim() == "1",
                "ext_reader" => prefs.ext_reader = v.trim() == "1",
                _ => {}
            }
        }
    }
    prefs
}

fn save_prefs(p: &BrowserPrefs) {
    let data = format!(
        "dark_mode={}\\nvertical_tabs={}\\nbookmarks_bar={}\\ndefault_engine_idx={}\\nsleep_secs={}\\next_shield={}\\next_midnight={}\\next_clean_urls={}\\next_reader={}\\n",
        if p.dark_mode { 1 } else { 0 },
        if p.vertical_tabs { 1 } else { 0 },
        if p.bookmarks_bar { 1 } else { 0 },
        p.default_engine_idx,
        p.sleep_secs,
        if p.ext_shield { 1 } else { 0 },
        if p.ext_midnight { 1 } else { 0 },
        if p.ext_clean_urls { 1 } else { 0 },
        if p.ext_reader { 1 } else { 0 },
    );
    let _ = fs::write(config_dir().join("prefs.txt"), data);
}

fn load_custom_extensions() -> Vec<(String, String, bool)> {
    let mut list = Vec::new();
    if let Ok(entries) = fs::read_dir(extensions_dir()) {
        for entry in entries.flatten() {
            let path = entry.path();
            if let Some(name) = path.file_name().and_then(|n| n.to_str()) {
                if name.ends_with(".js") || name.ends_with(".css") {
                    if let Ok(code) = fs::read_to_string(&path) {
                        list.push((name.to_string(), code, name.ends_with(".js")));
                    }
                }
            }
        }
    }
    list
}

fn load_bookmarks() -> Vec<(String, String)> {
    let path = config_dir().join("bookmarks.txt");
    let content = fs::read_to_string(path).unwrap_or_default();
    let items: Vec<(String, String)> = content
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
        .collect();
    if items.is_empty() {
        vec![
            ("GitHub".to_string(), "https://github.com".to_string()),
            ("Quartz Repo".to_string(), "https://github.com/alyoxx/quartz".to_string()),
            ("ArchWiki".to_string(), "https://wiki.archlinux.org".to_string()),
            ("DuckDuckGo".to_string(), "https://duckduckgo.com".to_string()),
        ]
    } else {
        items
    }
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

fn clean_tracking_url(url: &str) -> String {
    if let Some((base, query)) = url.split_once('?') {
        let filtered: Vec<&str> = query
            .split('&')
            .filter(|kv| {
                let k = kv.split('=').next().unwrap_or("");
                !k.starts_with("utm_") && k != "fbclid" && k != "gclid" && k != "mc_cid" && k != "igshid"
            })
            .collect();
        if filtered.is_empty() {
            base.to_string()
        } else {
            format!("{}?{}", base, filtered.join("&"))
        }
    } else {
        url.to_string()
    }
}

fn resolve_query(raw: &str, prefs: &BrowserPrefs) -> String {
    let trimmed = raw.trim();
    if trimmed.is_empty() {
        return "quartz://start".to_string();
    }
    if trimmed.starts_with("http://") || trimmed.starts_with("https://") {
        return if prefs.ext_clean_urls { clean_tracking_url(trimmed) } else { trimmed.to_string() };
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
    let eng = ENGINES.get(prefs.default_engine_idx).unwrap_or(&ENGINES[0]);
    eng.template.replacen("{}", encoded.as_str(), 1)
}

fn html_escape(s: &str) -> String {
    s.replace('&', "&amp;")
        .replace('<', "&lt;")
        .replace('>', "&gt;")
        .replace('"', "&quot;")
}

fn build_start_page_html(prefs: &BrowserPrefs, is_private: bool, custom_ext_count: usize) -> String {
    let eng = ENGINES.get(prefs.default_engine_idx).unwrap_or(&ENGINES[0]);
    let bookmarks = load_bookmarks();

    let bg = if prefs.dark_mode {
        "radial-gradient(ellipse 80% 55% at 50% -10%, rgba(10,132,255,0.22), transparent), linear-gradient(180deg, #090c12 0%, #101521 100%)"
    } else {
        "radial-gradient(ellipse 80% 55% at 50% -10%, rgba(10,132,255,0.12), transparent), linear-gradient(180deg, #f5f7fb 0%, #eaeff7 100%)"
    };
    let fg = if prefs.dark_mode { "#f5f5f7" } else { "#1d1d1f" };
    let muted = if prefs.dark_mode { "#a1a1aa" } else { "#5f6368" };
    let glass = if prefs.dark_mode { "rgba(22, 27, 38, 0.82)" } else { "rgba(255, 255, 255, 0.88)" };
    let glass_border = if prefs.dark_mode { "rgba(255, 255, 255, 0.10)" } else { "rgba(0, 0, 0, 0.07)" };
    let tile_bg = if prefs.dark_mode { "rgba(255, 255, 255, 0.055)" } else { "rgba(255, 255, 255, 0.82)" };

    let mut fav_cards = String::new();
    for (title, url) in bookmarks.into_iter().take(8) {
        let initial = title.chars().next().unwrap_or('★');
        fav_cards.push_str(&format!(
            "<a class='tile' href='{}'><div class='badge'>{}</div><span>{}</span></a>",
            html_escape(&url),
            html_escape(&initial.to_string()),
            html_escape(&title)
        ));
    }

    let mut engine_chips = String::new();
    for (i, e) in ENGINES.iter().enumerate() {
        let active_cls = if i == prefs.default_engine_idx { " active" } else { "" };
        engine_chips.push_str(&format!(
            "<button type='button' class='chip{}' data-template='{}' data-name='{}'>{}</button>",
            active_cls, e.template, e.name, e.name
        ));
    }

    let status_line = if is_private {
        "Private Browsing · Zero History, Zero Cookies".to_string()
    } else {
        let shield_txt = if prefs.ext_shield { "Shield ON" } else { "Shield OFF" };
        format!("Quartz v1.0 · {} · {} Custom Extensions · mimalloc Engine", shield_txt, custom_ext_count)
    };

    format!(
        r###"<!doctype html>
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
    padding: 36px 24px;
  }}
  .wrap {{ width: 100%; max-width: 740px; text-align: center; }}
  .logo {{
    width: 64px; height: 64px; margin: 0 auto 18px;
    border-radius: 19px;
    background: linear-gradient(135deg, #3495ff, #0a84ff, #0b57d0);
    display: flex; align-items: center; justify-content: center;
    box-shadow: 0 18px 36px -12px rgba(10, 132, 255, 0.48);
  }}
  h1 {{ font-size: 32px; font-weight: 700; letter-spacing: -0.02em; margin-bottom: 6px; }}
  .sub {{ font-size: 12.5px; color: {muted}; margin-bottom: 26px; }}
  .search-box {{
    display: flex; align-items: center; gap: 10px;
    background: {glass};
    border: 1px solid {glass_border};
    border-radius: 999px;
    padding: 7px 8px 7px 20px;
    box-shadow: 0 20px 50px -18px rgba(0, 0, 0, 0.16);
    margin-bottom: 14px;
  }}
  .search-box input {{
    flex: 1; background: transparent; border: none; outline: none;
    font-size: 15px; color: {fg};
  }}
  .search-box button {{
    background: #0a84ff; color: #fff; border: none;
    border-radius: 999px; padding: 10px 22px; font-size: 13px; font-weight: 600;
    cursor: pointer;
  }}
  .search-box button:hover {{ background: #0071e3; }}
  .chips {{ display: flex; flex-wrap: wrap; justify-content: center; gap: 7px; margin-bottom: 34px; }}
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
  .grid {{
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(112px, 1fr));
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
    <p class="sub">{status_line}</p>
    <form id="sf" class="search-box">
      <input id="sq" type="text" placeholder="Search {eng_name} or enter a website..." autofocus />
      <button type="submit">Search</button>
    </form>
    <div class="chips" id="chips">{engine_chips}</div>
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
</html>"###,
        bg = bg,
        fg = fg,
        muted = muted,
        glass = glass,
        glass_border = glass_border,
        tile_bg = tile_bg,
        status_line = status_line,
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

fn apply_extensions_to_manager(ucm: &UserContentManager, prefs: &BrowserPrefs) {
    ucm.remove_all_style_sheets();
    ucm.remove_all_scripts();

    if prefs.ext_shield {
        let sheet = UserStyleSheet::new(
            UBLOCK_LITE_CSS,
            UserContentInjectedFrames::AllFrames,
            UserStyleLevel::User,
            &[],
            &[],
        );
        ucm.add_style_sheet(&sheet);
    }
    if prefs.ext_midnight {
        let sheet = UserStyleSheet::new(
            MIDNIGHT_DARK_CSS,
            UserContentInjectedFrames::TopFrame,
            UserStyleLevel::User,
            &[],
            &[],
        );
        ucm.add_style_sheet(&sheet);
    }
    if prefs.ext_reader {
        let sheet = UserStyleSheet::new(
            READER_MODE_CSS,
            UserContentInjectedFrames::TopFrame,
            UserStyleLevel::User,
            &[],
            &[],
        );
        ucm.add_style_sheet(&sheet);
    }

    for (_name, code, is_js) in load_custom_extensions() {
        if is_js {
            let script = UserScript::new(
                &code,
                UserContentInjectedFrames::AllFrames,
                UserScriptInjectionTime::End,
                &[],
                &[],
            );
            ucm.add_script(&script);
        } else {
            let sheet = UserStyleSheet::new(
                &code,
                UserContentInjectedFrames::AllFrames,
                UserStyleLevel::User,
                &[],
                &[],
            );
            ucm.add_style_sheet(&sheet);
        }
    }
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
        let visible_in_ws = state.active_workspace.map(|ws| ws == t.workspace).unwrap_or(true);
        t.pill_box.set_visible(visible_in_ws || t.pinned || t.id == state.active_id);
        if t.pinned {
            t.pill_box.add_css_class("quartz-tab-pinned");
        } else {
            t.pill_box.remove_css_class("quartz-tab-pinned");
        }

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

fn rebuild_bookmarks_bar(
    bar_box: &GtkBox,
    state: &Rc<RefCell<BrowserState>>,
    stack: &Stack,
    h_strip: &GtkBox,
    v_strip: &GtkBox,
    omnibox: &Entry,
    reload_btn: &Button,
    progress_bar: &ProgressBar,
    normal_session: &NetworkSession,
    private_session: &NetworkSession,
    context: &WebContext,
) {
    while let Some(child) = bar_box.first_child() {
        bar_box.remove(&child);
    }
    for (title, url) in load_bookmarks().into_iter().take(10) {
        let btn = Button::with_label(&title);
        btn.add_css_class("quartz-bm-chip");
        let st = state.clone();
        let stk = stack.clone();
        let hs = h_strip.clone();
        let vs = v_strip.clone();
        let om = omnibox.clone();
        let rb = reload_btn.clone();
        let pb = progress_bar.clone();
        let ns = normal_session.clone();
        let ps = private_session.clone();
        let cx = context.clone();
        let u = url.clone();
        btn.connect_clicked(move |_| {
            let ws = st.borrow().active_workspace.unwrap_or(Workspace::Personal);
            open_tab(&st, &stk, &hs, &vs, &om, &rb, &pb, &ns, &ps, &cx, Some(&u), false, ws);
        });
        bar_box.append(&btn);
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
    h_strip: &GtkBox,
    v_strip: &GtkBox,
    omnibox: &Entry,
    reload_btn: &Button,
    progress_bar: &ProgressBar,
    normal_session: &NetworkSession,
    private_session: &NetworkSession,
    context: &WebContext,
    initial_uri: Option<&str>,
    is_private: bool,
    workspace: Workspace,
) {
    let (tab_id, prefs) = {
        let mut s = state.borrow_mut();
        s.next_tab_seq += 1;
        (format!("tab-{}", s.next_tab_seq), s.prefs.clone())
    };

    let sess = if is_private { private_session } else { normal_session };
    let ucm = UserContentManager::new();
    apply_extensions_to_manager(&ucm, &prefs);

    let webview = WebView::builder()
        .web_context(context)
        .network_session(sess)
        .user_content_manager(&ucm)
        .settings(&build_settings())
        .build();
    webview.set_hexpand(true);
    webview.set_vexpand(true);

    let ext_count = load_custom_extensions().len();
    let is_start = initial_uri.is_none() || initial_uri == Some("quartz://start");
    if is_start {
        let html = build_start_page_html(&prefs, is_private, ext_count);
        webview.load_html(&html, Some("about:blank"));
    } else if let Some(u) = initial_uri {
        let clean = if prefs.ext_clean_urls { clean_tracking_url(u) } else { u.to_string() };
        webview.load_uri(&clean);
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
    select_btn.set_hexpand(true);
    select_btn.set_child(Some(&select_inner));

    let close_btn = Button::from_icon_name("window-close-symbolic");
    close_btn.set_has_frame(false);
    close_btn.add_css_class("quartz-tab-close");

    pill_box.append(&select_btn);
    pill_box.append(&close_btn);

    if prefs.vertical_tabs {
        v_strip.append(&pill_box);
    } else {
        h_strip.append(&pill_box);
    }

    {
        let mut s = state.borrow_mut();
        s.tabs.push(TabEntry {
            id: tab_id.clone(),
            webview: webview.clone(),
            pill_box: pill_box.clone(),
            title_label: title_label.clone(),
            last_active: Instant::now(),
            frozen: false,
            pinned: false,
            is_private,
            is_start_page: is_start,
            workspace,
            saved_uri: initial_uri.unwrap_or("quartz://start").to_string(),
            title_text: initial_title.to_string(),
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
            let prefs_snap = s.prefs.clone();
            let ec = load_custom_extensions().len();
            for t in &mut s.tabs {
                if t.id == tid {
                    t.last_active = Instant::now();
                    if t.frozen {
                        t.frozen = false;
                        if t.is_start_page {
                            t.webview.load_html(&build_start_page_html(&prefs_snap, t.is_private, ec), Some("about:blank"));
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
        let hs = h_strip.clone();
        let vs = v_strip.clone();
        let omni = omnibox.clone();
        let rbtn = reload_btn.clone();
        let pbar = progress_bar.clone();
        close_btn.connect_clicked(move |_| {
            let mut s = st.borrow_mut();
            let prefs_snap = s.prefs.clone();
            let ec = load_custom_extensions().len();
            if s.tabs.len() <= 1 {
                if let Some(only) = s.tabs.first_mut() {
                    only.is_start_page = true;
                    only.saved_uri = "quartz://start".to_string();
                    only.title_label.set_text(if only.is_private { "Private Tab" } else { "Start Page" });
                    only.webview.load_html(&build_start_page_html(&prefs_snap, only.is_private, ec), Some("about:blank"));
                    sync_active_tab_ui(&s, &stk, &omni, &rbtn, &pbar);
                }
                return;
            }
            if let Some(pos) = s.tabs.iter().position(|t| t.id == tid) {
                let removed = s.tabs.remove(pos);
                if removed.pill_box.parent().as_ref() == Some(hs.upcast_ref()) {
                    hs.remove(&removed.pill_box);
                } else if removed.pill_box.parent().as_ref() == Some(vs.upcast_ref()) {
                    vs.remove(&removed.pill_box);
                }
                stk.remove(&removed.webview);
                if s.active_id == tid {
                    let next_idx = pos.min(s.tabs.len() - 1);
                    s.active_id = s.tabs[next_idx].id.clone();
                }
                sync_active_tab_ui(&s, &stk, &omni, &rbtn, &pbar);
            }
        });
    }

    // Title Updates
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
                            t.title_text = title.to_string();
                        }
                    }
                }
            }
        });
    }

    // URI Updates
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

    // Progress Updates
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

fn switch_tab_layout(state: &Rc<RefCell<BrowserState>>, h_wrap: &GtkBox, v_wrap: &GtkBox, h_strip: &GtkBox, v_strip: &GtkBox) {
    let vertical = state.borrow().prefs.vertical_tabs;
    h_wrap.set_visible(!vertical);
    v_wrap.set_visible(vertical);
    for t in &state.borrow().tabs {
        let parent = t.pill_box.parent();
        if vertical {
            if parent.as_ref() == Some(h_strip.upcast_ref()) {
                h_strip.remove(&t.pill_box);
                v_strip.append(&t.pill_box);
            }
        } else if parent.as_ref() == Some(v_strip.upcast_ref()) {
            v_strip.remove(&t.pill_box);
            h_strip.append(&t.pill_box);
        }
    }
}

fn run_self_upgrade() -> ! {
    println!("==================================================");
    println!("  Quartz Browser — Upgrading to Latest Version");
    println!("  Repository: https://github.com/alyoxx/quartz");
    println!("==================================================");
    let status = std::process::Command::new("bash")
        .args([
            "-c",
            "curl -fsSL https://raw.githubusercontent.com/alyoxx/quartz/main/install.sh | bash",
        ])
        .status();
    match status {
        Ok(s) => std::process::exit(s.code().unwrap_or(0)),
        Err(e) => {
            eprintln!("Error launching updater (curl/bash): {}", e);
            std::process::exit(1);
        }
    }
}

fn main() {
    let cli_args: Vec<String> = std::env::args().collect();
    let mut launch_url: Option<String> = None;
    if let Some(arg) = cli_args.get(1).map(|s| s.as_str()) {
        match arg {
            "upgrade" | "update" | "--upgrade" | "--update" => run_self_upgrade(),
            "--version" | "-v" | "version" => {
                println!("Quartz Browser v1.0.0 (qb)");
                return;
            }
            "--help" | "-h" | "help" => {
                println!("Quartz Browser (quartz-browser / qb)");
                println!("  qb              Launch Quartz Browser");
                println!("  qb <url>        Open a URL in Quartz Browser");
                println!("  qb upgrade      Upgrade Quartz Browser to the latest release");
                println!("  qb --version    Show installed version");
                return;
            }
            other if !other.starts_with('-') => {
                launch_url = Some(other.to_string());
            }
            _ => {}
        }
    }

    let app = Application::builder()
        .application_id("dev.quartz.LinuxBrowser")
        .build();

    let initial_cli_url = launch_url;
    app.connect_activate(move |app| {
        apply_quartz_css();
        let _ = extensions_dir();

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

        let prefs = load_prefs();
        let initial_dark = prefs.dark_mode;
        let initial_vertical = prefs.vertical_tabs;
        let initial_bm_bar = prefs.bookmarks_bar;
        let initial_eng_idx = prefs.default_engine_idx;

        let state = Rc::new(RefCell::new(BrowserState {
            tabs: Vec::new(),
            active_id: String::new(),
            active_workspace: None,
            split_mode: false,
            prefs,
            next_tab_seq: 0,
            downloads: Vec::new(),
        }));
        attach_download_handler(&normal_session, &state);
        attach_download_handler(&private_session, &state);

        let window = ApplicationWindow::builder()
            .application(app)
            .title("Quartz")
            .default_width(1360)
            .default_height(880)
            .build();
        window.add_css_class("quartz-window");
        apply_theme(&window, initial_dark);

        // Unified Apple Toolbar
        let header = HeaderBar::new();
        header.add_css_class("quartz-header");

        let sidebar_btn = Button::from_icon_name("sidebar-show-symbolic");
        sidebar_btn.set_tooltip_text(Some("Toggle Vertical Sidebar Tabs"));
        sidebar_btn.add_css_class("quartz-icon-btn");
        if initial_vertical {
            sidebar_btn.add_css_class("quartz-active-toggle");
        }

        let back_btn = Button::from_icon_name("go-previous-symbolic");
        let fwd_btn = Button::from_icon_name("go-next-symbolic");
        let reload_btn = Button::from_icon_name("view-refresh-symbolic");
        let home_btn = Button::from_icon_name("go-home-symbolic");
        header.pack_start(&sidebar_btn);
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
        engine_btn.set_label(ENGINES.get(initial_eng_idx).unwrap_or(&ENGINES[0]).short);
        let engine_popover = Popover::new();
        engine_popover.add_css_class("quartz-popover");
        engine_btn.set_popover(Some(&engine_popover));

        let omnibox = Entry::builder()
            .placeholder_text("Search, URL, or Cmd+K palette")
            .hexpand(true)
            .has_frame(false)
            .build();
        omnibox.add_css_class("quartz-omnibox-input");

        let reader_btn = Button::with_label("Aa");
        reader_btn.set_tooltip_text(Some("Toggle Apple Reader Mode"));
        reader_btn.add_css_class("quartz-mini-pill");

        let shield_btn = MenuButton::new();
        shield_btn.set_icon_name("security-high-symbolic");
        shield_btn.add_css_class("quartz-shield-chip");
        shield_btn.add_css_class("quartz-shield-active");
        let shield_popover = Popover::new();
        shield_popover.add_css_class("quartz-popover");
        shield_btn.set_popover(Some(&shield_popover));

        omnibox_shell.append(&engine_btn);
        omnibox_shell.append(&omnibox);
        omnibox_shell.append(&reader_btn);
        omnibox_shell.append(&shield_btn);
        header.set_title_widget(Some(&omnibox_shell));

        // Right Power Actions (Chromium Settings + Extensions + Split + Tabs + Downloads)
        let settings_btn = MenuButton::new();
        settings_btn.set_icon_name("emblem-system-symbolic");
        settings_btn.set_tooltip_text(Some("Chromium-Style Settings & Performance"));
        settings_btn.add_css_class("quartz-icon-btn");
        let settings_popover = Popover::new();
        settings_popover.add_css_class("quartz-popover");
        settings_btn.set_popover(Some(&settings_popover));

        let ext_btn = MenuButton::new();
        ext_btn.set_icon_name("application-x-addon-symbolic");
        ext_btn.set_tooltip_text(Some("Extensions & UserScripts"));
        ext_btn.add_css_class("quartz-icon-btn");
        let ext_popover = Popover::new();
        ext_popover.add_css_class("quartz-popover");
        ext_btn.set_popover(Some(&ext_popover));

        let cmd_btn = MenuButton::new();
        cmd_btn.set_icon_name("system-search-symbolic");
        cmd_btn.set_tooltip_text(Some("Command Palette & Tab Search (Ctrl+K)"));
        cmd_btn.add_css_class("quartz-icon-btn");
        let cmd_popover = Popover::new();
        cmd_popover.add_css_class("quartz-popover");
        cmd_btn.set_popover(Some(&cmd_popover));

        let split_btn = Button::from_icon_name("view-dual-symbolic");
        split_btn.set_tooltip_text(Some("Toggle Side-by-Side Split View (Ctrl+\\\\)"));
        split_btn.add_css_class("quartz-icon-btn");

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

        header.pack_end(&settings_btn);
        header.pack_end(&ext_btn);
        header.pack_end(&downloads_btn);
        header.pack_end(&split_btn);
        header.pack_end(&cmd_btn);
        header.pack_end(&private_btn);
        header.pack_end(&bookmarks_btn);
        window.set_titlebar(Some(&header));

        // Root Layout
        let root_vbox = GtkBox::new(Orientation::Vertical, 0);

        // Horizontal Tab Bar Wrapper
        let h_tabbar_wrap = GtkBox::new(Orientation::Horizontal, 6);
        h_tabbar_wrap.add_css_class("quartz-tabbar-wrap");
        h_tabbar_wrap.set_visible(!initial_vertical);

        let h_tab_scroll = ScrolledWindow::builder()
            .hscrollbar_policy(PolicyType::Automatic)
            .vscrollbar_policy(PolicyType::Never)
            .hexpand(true)
            .build();
        let h_tab_strip = GtkBox::new(Orientation::Horizontal, 6);
        h_tab_scroll.set_child(Some(&h_tab_strip));

        let h_pin_btn = Button::with_label("Pin");
        h_pin_btn.set_tooltip_text(Some("Pin / Unpin Current Tab"));
        h_pin_btn.add_css_class("quartz-mini-pill");
        let h_new_tab_btn = Button::from_icon_name("list-add-symbolic");
        h_new_tab_btn.add_css_class("quartz-icon-btn");

        h_tabbar_wrap.append(&h_tab_scroll);
        h_tabbar_wrap.append(&h_pin_btn);
        h_tabbar_wrap.append(&h_new_tab_btn);

        // Toggleable Bookmarks Bar
        let bm_revealer = Revealer::builder()
            .transition_type(RevealerTransitionType::SlideDown)
            .reveal_child(initial_bm_bar)
            .build();
        let bm_bar_box = GtkBox::new(Orientation::Horizontal, 4);
        bm_bar_box.add_css_class("quartz-bookmarks-bar");
        bm_revealer.set_child(Some(&bm_bar_box));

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

        // Body Area: Vertical Sidebar + Split Paned (Primary Stack + Secondary Split WebView)
        let body_hbox = GtkBox::new(Orientation::Horizontal, 0);
        body_hbox.set_vexpand(true);

        let v_sidebar = GtkBox::new(Orientation::Vertical, 8);
        v_sidebar.add_css_class("quartz-sidebar");
        v_sidebar.set_visible(initial_vertical);

        let ws_row = GtkBox::new(Orientation::Horizontal, 4);
        let ws_all = Button::with_label("All");
        let ws_per = Button::with_label("Personal");
        let ws_wrk = Button::with_label("Work");
        let ws_dev = Button::with_label("Dev");
        for b in [&ws_all, &ws_per, &ws_wrk, &ws_dev] {
            b.add_css_class("quartz-group-chip");
            ws_row.append(b);
        }
        ws_all.add_css_class("quartz-group-active");

        let v_scroll = ScrolledWindow::builder()
            .hscrollbar_policy(PolicyType::Never)
            .vscrollbar_policy(PolicyType::Automatic)
            .vexpand(true)
            .build();
        let v_tab_strip = GtkBox::new(Orientation::Vertical, 5);
        v_scroll.set_child(Some(&v_tab_strip));

        let v_footer = GtkBox::new(Orientation::Horizontal, 6);
        let v_new_tab_btn = Button::with_label("+ New Tab");
        v_new_tab_btn.add_css_class("quartz-menu-row");
        v_new_tab_btn.set_hexpand(true);
        let v_pin_btn = Button::with_label("Pin");
        v_pin_btn.add_css_class("quartz-mini-pill");
        v_footer.append(&v_new_tab_btn);
        v_footer.append(&v_pin_btn);

        v_sidebar.append(&ws_row);
        v_sidebar.append(&v_scroll);
        v_sidebar.append(&v_footer);

        let stack = Stack::new();
        stack.set_transition_type(StackTransitionType::Crossfade);
        stack.set_transition_duration(120);
        stack.set_hexpand(true);
        stack.set_vexpand(true);

        let split_ucm = UserContentManager::new();
        apply_extensions_to_manager(&split_ucm, &state.borrow().prefs);
        let split_webview = WebView::builder()
            .web_context(&context)
            .network_session(&normal_session)
            .user_content_manager(&split_ucm)
            .settings(&build_settings())
            .build();
        split_webview.set_hexpand(true);
        split_webview.set_vexpand(true);
        split_webview.set_visible(false);

        let paned = Paned::new(Orientation::Horizontal);
        paned.set_hexpand(true);
        paned.set_vexpand(true);
        paned.set_start_child(Some(&stack));
        paned.set_end_child(Some(&split_webview));
        paned.set_resize_start_child(true);
        paned.set_resize_end_child(true);

        body_hbox.append(&v_sidebar);
        body_hbox.append(&paned);

        root_vbox.append(&h_tabbar_wrap);
        root_vbox.append(&bm_revealer);
        root_vbox.append(&progress_bar);
        root_vbox.append(&find_revealer);
        root_vbox.append(&body_hbox);
        window.set_child(Some(&root_vbox));

        // Initial Start Page Tab (or CLI URL) + Bookmarks Bar
        let start_target = initial_cli_url.as_deref().map(|u| resolve_query(u, &state.borrow().prefs));
        open_tab(
            &state, &stack, &h_tab_strip, &v_tab_strip, &omnibox, &reload_btn, &progress_bar,
            &normal_session, &private_session, &context, start_target.as_deref(), false, Workspace::Personal,
        );
        rebuild_bookmarks_bar(
            &bm_bar_box, &state, &stack, &h_tab_strip, &v_tab_strip, &omnibox, &reload_btn, &progress_bar,
            &normal_session, &private_session, &context,
        );

        // Workspace Filter Clicks in Vertical Sidebar
        {
            let binds = [
                (ws_all.clone(), None),
                (ws_per.clone(), Some(Workspace::Personal)),
                (ws_wrk.clone(), Some(Workspace::Work)),
                (ws_dev.clone(), Some(Workspace::Dev)),
            ];
            let all_btns = [ws_all, ws_per, ws_wrk, ws_dev];
            for (btn, target_ws) in binds {
                let st = state.clone();
                let stk = stack.clone();
                let om = omnibox.clone();
                let rb = reload_btn.clone();
                let pb = progress_bar.clone();
                let btns = all_btns.clone();
                let b_ref = btn.clone();
                btn.connect_clicked(move |_| {
                    for x in &btns {
                        x.remove_css_class("quartz-group-active");
                    }
                    b_ref.add_css_class("quartz-group-active");
                    let mut s = st.borrow_mut();
                    s.active_workspace = target_ws;
                    sync_active_tab_ui(&s, &stk, &om, &rb, &pb);
                });
            }
        }

        // Toggle Vertical Sidebar Tabs
        {
            let st = state.clone();
            let hw = h_tabbar_wrap.clone();
            let vw = v_sidebar.clone();
            let hs = h_tab_strip.clone();
            let vs = v_tab_strip.clone();
            let sb = sidebar_btn.clone();
            sidebar_btn.connect_clicked(move |_| {
                let v = {
                    let mut s = st.borrow_mut();
                    s.prefs.vertical_tabs = !s.prefs.vertical_tabs;
                    save_prefs(&s.prefs);
                    s.prefs.vertical_tabs
                };
                if v { sb.add_css_class("quartz-active-toggle"); } else { sb.remove_css_class("quartz-active-toggle"); }
                switch_tab_layout(&st, &hw, &vw, &hs, &vs);
            });
        }

        // Toggle Pin Tab
        for pbtn in [&h_pin_btn, &v_pin_btn] {
            let st = state.clone();
            let stk = stack.clone();
            let om = omnibox.clone();
            let rb = reload_btn.clone();
            let pb = progress_bar.clone();
            pbtn.connect_clicked(move |_| {
                let mut s = st.borrow_mut();
                let aid = s.active_id.clone();
                if let Some(t) = s.tabs.iter_mut().find(|t| t.id == aid) {
                    t.pinned = !t.pinned;
                }
                sync_active_tab_ui(&s, &stk, &om, &rb, &pb);
            });
        }

        // Toggle Split View
        {
            let st = state.clone();
            let swv = split_webview.clone();
            let spb = split_btn.clone();
            let pnd = paned.clone();
            split_btn.connect_clicked(move |_| {
                let active = {
                    let mut s = st.borrow_mut();
                    s.split_mode = !s.split_mode;
                    s.split_mode
                };
                swv.set_visible(active);
                if active {
                    spb.add_css_class("quartz-active-toggle");
                    pnd.set_position(650);
                    let prefs_snap = st.borrow().prefs.clone();
                    let ec = load_custom_extensions().len();
                    swv.load_html(&build_start_page_html(&prefs_snap, false, ec), Some("about:blank"));
                } else {
                    spb.remove_css_class("quartz-active-toggle");
                }
            });
        }

        // Engine Picker Popover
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
                    {
                        let mut s = st.borrow_mut();
                        s.prefs.default_engine_idx = idx;
                        save_prefs(&s.prefs);
                    }
                    ebtn.set_label(eng.short);
                    epop.popdown();
                });
                box_list.append(&row);
            }
            engine_popover.set_child(Some(&box_list));
        }

        // Extensions Manager Popover (uBlock Lite, Midnight Dark, Clean URLs, Reader + Custom Folder!)
        {
            let epop = ext_popover.clone();
            let st = state.clone();
            epop.connect_show(move |pop| {
                let vbox = GtkBox::new(Orientation::Vertical, 4);
                let hdr = Label::new(Some("EXTENSIONS & USERSCRIPTS"));
                hdr.add_css_class("quartz-section-title");
                hdr.set_xalign(0.0);
                vbox.append(&hdr);

                let prefs = st.borrow().prefs.clone();
                let custom_exts = load_custom_extensions();

                let items = [
                    ("uBlock Lite Shield", prefs.ext_shield, 0),
                    ("Midnight Auto-Dark Web", prefs.ext_midnight, 1),
                    ("Clean Tracking URLs", prefs.ext_clean_urls, 2),
                    ("Apple Reader Typography", prefs.ext_reader, 3),
                ];

                for (name, enabled, kind) in items {
                    let row = Button::with_label(&format!("{}  ·  {}", name, if enabled { "ON" } else { "OFF" }));
                    row.add_css_class("quartz-menu-row");
                    if let Some(l) = row.child().and_then(|c| c.downcast::<Label>().ok()) {
                        l.set_xalign(0.0);
                    }
                    let st_r = st.clone();
                    let p_r = pop.clone();
                    row.connect_clicked(move |_| {
                        let new_prefs = {
                            let mut s = st_r.borrow_mut();
                            match kind {
                                0 => s.prefs.ext_shield = !s.prefs.ext_shield,
                                1 => s.prefs.ext_midnight = !s.prefs.ext_midnight,
                                2 => s.prefs.ext_clean_urls = !s.prefs.ext_clean_urls,
                                _ => s.prefs.ext_reader = !s.prefs.ext_reader,
                            }
                            save_prefs(&s.prefs);
                            s.prefs.clone()
                        };
                        for t in &st_r.borrow().tabs {
                            if let Some(ucm) = t.webview.user_content_manager() {
                                apply_extensions_to_manager(&ucm, &new_prefs);
                                if !t.is_start_page {
                                    t.webview.reload();
                                }
                            }
                        }
                        p_r.popdown();
                    });
                    vbox.append(&row);
                }

                vbox.append(&Separator::new(Orientation::Horizontal));
                let custom_lbl = Label::new(Some(&format!(
                    "Custom Folder ({} loaded): ~/.config/quartz-browser/extensions/",
                    custom_exts.len()
                )));
                custom_lbl.add_css_class("quartz-muted-label");
                custom_lbl.set_xalign(0.0);
                vbox.append(&custom_lbl);

                let add_sample = Button::with_label("+ Install Sample Smooth-Focus UserScript");
                add_sample.add_css_class("quartz-menu-row");
                let st_s = st.clone();
                let pop_s = pop.clone();
                add_sample.connect_clicked(move |_| {
                    let sample_path = extensions_dir().join("quartz-focus.user.js");
                    let _ = fs::write(
                        sample_path,
                        "document.documentElement.style.scrollBehavior = 'smooth';",
                    );
                    let prefs_snap = st_s.borrow().prefs.clone();
                    for t in &st_s.borrow().tabs {
                        if let Some(ucm) = t.webview.user_content_manager() {
                            apply_extensions_to_manager(&ucm, &prefs_snap);
                        }
                    }
                    pop_s.popdown();
                });
                vbox.append(&add_sample);
                pop.set_child(Some(&vbox));
            });
        }

        // Chromium-Style Categorized Settings Popover
        {
            let spop = settings_popover.clone();
            let st = state.clone();
            let win = window.clone();
            let bmr = bm_revealer.clone();
            let hw = h_tabbar_wrap.clone();
            let vw = v_sidebar.clone();
            let hs = h_tab_strip.clone();
            let vs = v_tab_strip.clone();
            let sb = sidebar_btn.clone();
            let stk = stack.clone();
            spop.connect_show(move |pop| {
                let p = st.borrow().prefs.clone();
                let ec = load_custom_extensions().len();
                let vbox = GtkBox::new(Orientation::Vertical, 4);

                let h1 = Label::new(Some("APPEARANCE & LAYOUT"));
                h1.add_css_class("quartz-section-title");
                h1.set_xalign(0.0);
                vbox.append(&h1);

                let b_theme = Button::with_label(&format!("Theme: {}  (Click to Switch)", if p.dark_mode { "Dark" } else { "Light" }));
                let b_tabs = Button::with_label(&format!("Tab Mode: {}", if p.vertical_tabs { "Vertical Sidebar" } else { "Horizontal Pills" }));
                let b_bm = Button::with_label(&format!("Bookmarks Bar: {}", if p.bookmarks_bar { "Visible" } else { "Hidden" }));
                for b in [&b_theme, &b_tabs, &b_bm] {
                    b.add_css_class("quartz-menu-row");
                    if let Some(l) = b.child().and_then(|c| c.downcast::<Label>().ok()) { l.set_xalign(0.0); }
                    vbox.append(b);
                }

                vbox.append(&Separator::new(Orientation::Horizontal));
                let h2 = Label::new(Some("PERFORMANCE & MEMORY SAVER"));
                h2.add_css_class("quartz-section-title");
                h2.set_xalign(0.0);
                vbox.append(&h2);

                let sleep_txt = if p.sleep_secs == 0 { "Never".to_string() } else { format!("{}s", p.sleep_secs) };
                let b_sleep = Button::with_label(&format!("Idle Tab Sleep Timer: {} (Cycle)", sleep_txt));
                b_sleep.add_css_class("quartz-menu-row");
                if let Some(l) = b_sleep.child().and_then(|c| c.downcast::<Label>().ok()) { l.set_xalign(0.0); }
                vbox.append(&b_sleep);

                vbox.append(&Separator::new(Orientation::Horizontal));
                let h3 = Label::new(Some("PRIVACY & ZOOM"));
                h3.add_css_class("quartz-section-title");
                h3.set_xalign(0.0);
                vbox.append(&h3);

                let zoom_row = GtkBox::new(Orientation::Horizontal, 4);
                let z_out = Button::with_label("Zoom -");
                let z_rst = Button::with_label("100%");
                let z_in = Button::with_label("Zoom +");
                for b in [&z_out, &z_rst, &z_in] {
                    b.add_css_class("quartz-menu-row");
                    b.set_hexpand(true);
                    zoom_row.append(b);
                }
                vbox.append(&zoom_row);

                // Theme handler
                let st_t = st.clone();
                let win_t = win.clone();
                let pop_t = pop.clone();
                b_theme.connect_clicked(move |_| {
                    let prefs_snap = {
                        let mut s = st_t.borrow_mut();
                        s.prefs.dark_mode = !s.prefs.dark_mode;
                        save_prefs(&s.prefs);
                        s.prefs.clone()
                    };
                    apply_theme(&win_t, prefs_snap.dark_mode);
                    for t in &st_t.borrow().tabs {
                        if t.is_start_page {
                            t.webview.load_html(&build_start_page_html(&prefs_snap, t.is_private, ec), Some("about:blank"));
                        }
                    }
                    pop_t.popdown();
                });

                // Vertical Tabs handler
                let st_vt = st.clone();
                let hw_vt = hw.clone();
                let vw_vt = vw.clone();
                let hs_vt = hs.clone();
                let vs_vt = vs.clone();
                let sb_vt = sb.clone();
                let pop_vt = pop.clone();
                b_tabs.connect_clicked(move |_| {
                    let v = {
                        let mut s = st_vt.borrow_mut();
                        s.prefs.vertical_tabs = !s.prefs.vertical_tabs;
                        save_prefs(&s.prefs);
                        s.prefs.vertical_tabs
                    };
                    if v { sb_vt.add_css_class("quartz-active-toggle"); } else { sb_vt.remove_css_class("quartz-active-toggle"); }
                    switch_tab_layout(&st_vt, &hw_vt, &vw_vt, &hs_vt, &vs_vt);
                    pop_vt.popdown();
                });

                // Bookmarks Bar handler
                let st_bm = st.clone();
                let bmr_bm = bmr.clone();
                let pop_bm = pop.clone();
                b_bm.connect_clicked(move |_| {
                    let vis = {
                        let mut s = st_bm.borrow_mut();
                        s.prefs.bookmarks_bar = !s.prefs.bookmarks_bar;
                        save_prefs(&s.prefs);
                        s.prefs.bookmarks_bar
                    };
                    bmr_bm.set_reveal_child(vis);
                    pop_bm.popdown();
                });

                // Sleep Timer Cycle handler
                let st_sl = st.clone();
                let pop_sl = pop.clone();
                b_sleep.connect_clicked(move |_| {
                    {
                        let mut s = st_sl.borrow_mut();
                        s.prefs.sleep_secs = match s.prefs.sleep_secs {
                            30 => 60,
                            60 => 180,
                            180 => 0,
                            _ => 30,
                        };
                        save_prefs(&s.prefs);
                    }
                    pop_sl.popdown();
                });

                let stk1 = stk.clone();
                z_out.connect_clicked(move |_| {
                    if let Some(wv) = stk1.visible_child().and_then(|w| w.downcast::<WebView>().ok()) {
                        wv.set_zoom_level((wv.zoom_level() - 0.1).max(0.5));
                    }
                });
                let stk2 = stk.clone();
                z_rst.connect_clicked(move |_| {
                    if let Some(wv) = stk2.visible_child().and_then(|w| w.downcast::<WebView>().ok()) {
                        wv.set_zoom_level(1.0);
                    }
                });
                let stk3 = stk.clone();
                z_in.connect_clicked(move |_| {
                    if let Some(wv) = stk3.visible_child().and_then(|w| w.downcast::<WebView>().ok()) {
                        wv.set_zoom_level((wv.zoom_level() + 0.1).min(2.5));
                    }
                });

                pop.set_child(Some(&vbox));
            });
        }

        // Command Palette / Tab Switcher (Ctrl+K)
        {
            let cpop = cmd_popover.clone();
            let st = state.clone();
            let stk = stack.clone();
            let om = omnibox.clone();
            let rb = reload_btn.clone();
            let pb = progress_bar.clone();
            cpop.connect_show(move |pop| {
                let vbox = GtkBox::new(Orientation::Vertical, 4);
                let hdr = Label::new(Some("OPEN TABS & QUICK WORKSPACES"));
                hdr.add_css_class("quartz-section-title");
                hdr.set_xalign(0.0);
                vbox.append(&hdr);

                let tabs_snap = st.borrow().tabs.clone();
                for t in tabs_snap {
                    let label = format!("[{}] {}", t.workspace.label(), t.title_text);
                    let row = Button::with_label(&label);
                    row.add_css_class("quartz-menu-row");
                    if let Some(l) = row.child().and_then(|c| c.downcast::<Label>().ok()) { l.set_xalign(0.0); }
                    let st_r = st.clone();
                    let stk_r = stk.clone();
                    let om_r = om.clone();
                    let rb_r = rb.clone();
                    let pb_r = pb.clone();
                    let tid = t.id.clone();
                    let pop_r = pop.clone();
                    row.connect_clicked(move |_| {
                        let mut s = st_r.borrow_mut();
                        s.active_id = tid.clone();
                        sync_active_tab_ui(&s, &stk_r, &om_r, &rb_r, &pb_r);
                        pop_r.popdown();
                    });
                    vbox.append(&row);
                }
                pop.set_child(Some(&vbox));
            });
        }

        // Shield Popover
        {
            let sbox = GtkBox::new(Orientation::Vertical, 6);
            let title = Label::new(Some("Quartz Privacy Shield & Clean URLs"));
            title.add_css_class("quartz-section-title");
            title.set_xalign(0.0);
            let status_lbl = Label::new(Some("Ads, trackers, cookie banners & UTM params blocked."));
            status_lbl.add_css_class("quartz-muted-label");
            let toggle_btn = Button::with_label("Toggle Shield (Reloads Tab)");
            toggle_btn.add_css_class("quartz-menu-row");
            let st = state.clone();
            let sbtn = shield_btn.clone();
            let stk = stack.clone();
            let spop = shield_popover.clone();
            toggle_btn.connect_clicked(move |_| {
                let prefs_snap = {
                    let mut s = st.borrow_mut();
                    s.prefs.ext_shield = !s.prefs.ext_shield;
                    save_prefs(&s.prefs);
                    s.prefs.clone()
                };
                if prefs_snap.ext_shield { sbtn.add_css_class("quartz-shield-active"); } else { sbtn.remove_css_class("quartz-shield-active"); }
                for t in &st.borrow().tabs {
                    if let Some(ucm) = t.webview.user_content_manager() {
                        apply_extensions_to_manager(&ucm, &prefs_snap);
                    }
                }
                if let Some(wv) = stk.visible_child().and_then(|w| w.downcast::<WebView>().ok()) { wv.reload(); }
                spop.popdown();
            });
            sbox.append(&title);
            sbox.append(&status_lbl);
            sbox.append(&toggle_btn);
            shield_popover.set_child(Some(&sbox));
        }

        // Bookmarks Popover
        {
            let bpop = bookmarks_popover.clone();
            let stk = stack.clone();
            let omni = omnibox.clone();
            let st = state.clone();
            let n_sess = normal_session.clone();
            let p_sess = private_session.clone();
            let ctx = context.clone();
            let hs = h_tab_strip.clone();
            let vs = v_tab_strip.clone();
            let rbtn = reload_btn.clone();
            let pbar = progress_bar.clone();
            let bmb = bm_bar_box.clone();
            bpop.connect_show(move |pop| {
                let vbox = GtkBox::new(Orientation::Vertical, 4);
                let add_row = Button::with_label("★  Bookmark Current Page");
                add_row.add_css_class("quartz-menu-row");
                let stk_a = stk.clone();
                let pop_a = pop.clone();
                let bmb_a = bmb.clone();
                let st_a = st.clone();
                let hs_a = hs.clone();
                let vs_a = vs.clone();
                let om_a = omni.clone();
                let rb_a = rbtn.clone();
                let pb_a = pbar.clone();
                let ns_a = n_sess.clone();
                let ps_a = p_sess.clone();
                let cx_a = ctx.clone();
                add_row.connect_clicked(move |_| {
                    if let Some(wv) = stk_a.visible_child().and_then(|w| w.downcast::<WebView>().ok()) {
                        let u = wv.uri().map(|s| s.to_string()).unwrap_or_default();
                        let t = wv.title().map(|s| s.to_string()).unwrap_or_default();
                        add_bookmark(&t, &u);
                        rebuild_bookmarks_bar(&bmb_a, &st_a, &stk_a, &hs_a, &vs_a, &om_a, &rb_a, &pb_a, &ns_a, &ps_a, &cx_a);
                    }
                    pop_a.popdown();
                });
                vbox.append(&add_row);
                vbox.append(&Separator::new(Orientation::Horizontal));

                for (title, url) in load_bookmarks().into_iter().take(12) {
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
                    let hs_o = hs.clone();
                    let vs_o = vs.clone();
                    let omni_o = omni.clone();
                    let rbtn_o = rbtn.clone();
                    let pbar_o = pbar.clone();
                    let ns_o = n_sess.clone();
                    let ps_o = p_sess.clone();
                    let ctx_o = ctx.clone();
                    let pop_o = pop.clone();
                    open_b.connect_clicked(move |_| {
                        let ws = st_o.borrow().active_workspace.unwrap_or(Workspace::Personal);
                        open_tab(&st_o, &stk_o, &hs_o, &vs_o, &omni_o, &rbtn_o, &pbar_o, &ns_o, &ps_o, &ctx_o, Some(&url_open), false, ws);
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
                pop.set_child(Some(&vbox));
            });
        }

        // Downloads Popover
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
                        let status = if rec.done { "Done".to_string() } else { format!("{:.0}%", rec.progress * 100.0) };
                        let lbl = Label::new(Some(&format!("{}  ·  {}", rec.filename, status)));
                        lbl.set_xalign(0.0);
                        lbl.add_css_class("quartz-muted-label");
                        vbox.append(&lbl);
                    }
                }
                pop.set_child(Some(&vbox));
            });
        }

        // Reader Mode Toggle Button
        {
            let st = state.clone();
            let stk = stack.clone();
            let rdb = reader_btn.clone();
            reader_btn.connect_clicked(move |_| {
                let prefs_snap = {
                    let mut s = st.borrow_mut();
                    s.prefs.ext_reader = !s.prefs.ext_reader;
                    save_prefs(&s.prefs);
                    s.prefs.clone()
                };
                if prefs_snap.ext_reader { rdb.add_css_class("quartz-active-toggle"); } else { rdb.remove_css_class("quartz-active-toggle"); }
                if let Some(wv) = stk.visible_child().and_then(|w| w.downcast::<WebView>().ok()) {
                    if let Some(ucm) = wv.user_content_manager() {
                        apply_extensions_to_manager(&ucm, &prefs_snap);
                    }
                    wv.reload();
                }
            });
        }

        // Toolbar Nav Buttons
        {
            let stk = stack.clone();
            back_btn.connect_clicked(move |_| {
                if let Some(wv) = stk.visible_child().and_then(|w| w.downcast::<WebView>().ok()) { wv.go_back(); }
            });
        }
        {
            let stk = stack.clone();
            fwd_btn.connect_clicked(move |_| {
                if let Some(wv) = stk.visible_child().and_then(|w| w.downcast::<WebView>().ok()) { wv.go_forward(); }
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
                let prefs_snap = s.prefs.clone();
                let ec = load_custom_extensions().len();
                let aid = s.active_id.clone();
                if let Some(t) = s.tabs.iter_mut().find(|t| t.id == aid) {
                    t.is_start_page = true;
                    t.saved_uri = "quartz://start".to_string();
                    t.title_label.set_text(if t.is_private { "Private Tab" } else { "Start Page" });
                    t.webview.load_html(&build_start_page_html(&prefs_snap, t.is_private, ec), Some("about:blank"));
                    om.set_text("");
                    stk.set_visible_child(&t.webview);
                }
            });
        }

        for nbtn in [&h_new_tab_btn, &v_new_tab_btn] {
            let st = state.clone();
            let stk = stack.clone();
            let hs = h_tab_strip.clone();
            let vs = v_tab_strip.clone();
            let om = omnibox.clone();
            let rb = reload_btn.clone();
            let pb = progress_bar.clone();
            let ns = normal_session.clone();
            let ps = private_session.clone();
            let cx = context.clone();
            nbtn.connect_clicked(move |_| {
                let ws = st.borrow().active_workspace.unwrap_or(Workspace::Personal);
                open_tab(&st, &stk, &hs, &vs, &om, &rb, &pb, &ns, &ps, &cx, None, false, ws);
            });
        }
        {
            let st = state.clone();
            let stk = stack.clone();
            let hs = h_tab_strip.clone();
            let vs = v_tab_strip.clone();
            let om = omnibox.clone();
            let rb = reload_btn.clone();
            let pb = progress_bar.clone();
            let ns = normal_session.clone();
            let ps = private_session.clone();
            let cx = context.clone();
            private_btn.connect_clicked(move |_| {
                let ws = st.borrow().active_workspace.unwrap_or(Workspace::Personal);
                open_tab(&st, &stk, &hs, &vs, &om, &rb, &pb, &ns, &ps, &cx, None, true, ws);
            });
        }

        // Omnibox Navigation
        {
            let st = state.clone();
            let stk = stack.clone();
            omnibox.connect_activate(move |entry| {
                let (prefs_snap, aid) = {
                    let s = st.borrow();
                    (s.prefs.clone(), s.active_id.clone())
                };
                let target = resolve_query(entry.text().as_str(), &prefs_snap);
                if target == "quartz://start" {
                    let ec = load_custom_extensions().len();
                    let mut s = st.borrow_mut();
                    if let Some(t) = s.tabs.iter_mut().find(|t| t.id == aid) {
                        t.is_start_page = true;
                        t.webview.load_html(&build_start_page_html(&prefs_snap, t.is_private, ec), Some("about:blank"));
                    }
                } else if let Some(wv) = stk.visible_child().and_then(|w| w.downcast::<WebView>().ok()) {
                    wv.load_uri(&target);
                }
            });
        }

        // Find Bar
        {
            let stk = stack.clone();
            find_entry.connect_changed(move |e| {
                if let Some(wv) = stk.visible_child().and_then(|w| w.downcast::<WebView>().ok()) {
                    if let Some(fc) = wv.find_controller() {
                        let txt = e.text();
                        if txt.is_empty() { fc.search_finish(); } else {
                            fc.search(txt.as_str(), (FindOptions::CASE_INSENSITIVE | FindOptions::WRAP_AROUND).bits(), 512);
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

        // Full Keyboard Shortcuts (Ctrl+T, Ctrl+Shift+P, Ctrl+W, Ctrl+L, Ctrl+K, Ctrl+Shift+B, Ctrl+\, Ctrl+F, F11, Zoom)
        {
            let key_ctrl = EventControllerKey::new();
            let st_k = state.clone();
            let stk_k = stack.clone();
            let hs_k = h_tab_strip.clone();
            let vs_k = v_tab_strip.clone();
            let om_k = omnibox.clone();
            let rb_k = reload_btn.clone();
            let pb_k = progress_bar.clone();
            let ns_k = normal_session.clone();
            let ps_k = private_session.clone();
            let cx_k = context.clone();
            let frev_k = find_revealer.clone();
            let fentry_k = find_entry.clone();
            let win_k = window.clone();
            let bmr_k = bm_revealer.clone();
            let cbtn_k = cmd_btn.clone();

            key_ctrl.connect_key_pressed(move |_, key, _, mods| {
                let ctrl = mods.contains(gtk::gdk::ModifierType::CONTROL_MASK);
                let shift = mods.contains(gtk::gdk::ModifierType::SHIFT_MASK);

                if key == gtk::gdk::Key::F11 {
                    win_k.set_fullscreened(!win_k.is_fullscreen());
                    return gtk::glib::Propagation::Stop;
                }
                if key == gtk::gdk::Key::F5 {
                    if let Some(wv) = stk_k.visible_child().and_then(|w| w.downcast::<WebView>().ok()) { wv.reload(); }
                    return gtk::glib::Propagation::Stop;
                }
                if key == gtk::gdk::Key::Escape && frev_k.reveals_child() {
                    frev_k.set_reveal_child(false);
                    return gtk::glib::Propagation::Stop;
                }
                if ctrl {
                    match key {
                        gtk::gdk::Key::t | gtk::gdk::Key::T => {
                            let ws = st_k.borrow().active_workspace.unwrap_or(Workspace::Personal);
                            open_tab(&st_k, &stk_k, &hs_k, &vs_k, &om_k, &rb_k, &pb_k, &ns_k, &ps_k, &cx_k, None, false, ws);
                            return gtk::glib::Propagation::Stop;
                        }
                        gtk::gdk::Key::p | gtk::gdk::Key::P if shift => {
                            let ws = st_k.borrow().active_workspace.unwrap_or(Workspace::Personal);
                            open_tab(&st_k, &stk_k, &hs_k, &vs_k, &om_k, &rb_k, &pb_k, &ns_k, &ps_k, &cx_k, None, true, ws);
                            return gtk::glib::Propagation::Stop;
                        }
                        gtk::gdk::Key::b | gtk::gdk::Key::B if shift => {
                            let vis = {
                                let mut s = st_k.borrow_mut();
                                s.prefs.bookmarks_bar = !s.prefs.bookmarks_bar;
                                save_prefs(&s.prefs);
                                s.prefs.bookmarks_bar
                            };
                            bmr_k.set_reveal_child(vis);
                            return gtk::glib::Propagation::Stop;
                        }
                        gtk::gdk::Key::k | gtk::gdk::Key::K => {
                            cbtn_k.popup();
                            return gtk::glib::Propagation::Stop;
                        }
                        gtk::gdk::Key::w | gtk::gdk::Key::W => {
                            let mut s = st_k.borrow_mut();
                            let aid = s.active_id.clone();
                            if s.tabs.len() > 1 {
                                if let Some(pos) = s.tabs.iter().position(|t| t.id == aid) {
                                    let removed = s.tabs.remove(pos);
                                    if removed.pill_box.parent().as_ref() == Some(hs_k.upcast_ref()) {
                                        hs_k.remove(&removed.pill_box);
                                    } else if removed.pill_box.parent().as_ref() == Some(vs_k.upcast_ref()) {
                                        vs_k.remove(&removed.pill_box);
                                    }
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
                            if let Some(wv) = stk_k.visible_child().and_then(|w| w.downcast::<WebView>().ok()) { wv.reload(); }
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

        // Idle Background Tab Hibernation (Respects Pinned Tabs & User Sleep Timer)
        let st_idle = state.clone();
        gtk::glib::timeout_add_local(Duration::from_secs(10), move || {
            let now = Instant::now();
            let mut s = st_idle.borrow_mut();
            let sleep_secs = s.prefs.sleep_secs;
            if sleep_secs == 0 {
                return gtk::glib::ControlFlow::Continue;
            }
            let active_id = s.active_id.clone();
            for t in &mut s.tabs {
                if t.id != active_id && !t.pinned && !t.frozen && now.duration_since(t.last_active).as_secs() >= sleep_secs {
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

    let empty_args: [&str; 0] = [];
    app.run_with_args(&empty_args);
}`;

const BUILD_DEB_SH = `#!/usr/bin/env bash
set -euo pipefail

VERSION="\${1:-1.0.0}"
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
ln -sf quartz-browser "$BUILD_ROOT/usr/local/bin/qb"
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

VERSION="\${1:-1.0.0}"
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
ln -sf quartz-browser %{buildroot}/usr/local/bin/qb
install -m 644 $PWD/packaging/quartz-browser.desktop %{buildroot}/usr/share/applications/quartz-browser.desktop
install -m 644 $PWD/packaging/quartz-browser.svg %{buildroot}/usr/share/icons/hicolor/scalable/apps/quartz-browser.svg

%files
/usr/local/bin/quartz-browser
/usr/local/bin/qb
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
ln -sf quartz-browser "$APPDIR/usr/bin/qb"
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
      echo "[2/3] GitHub repo not reachable — using embedded Quartz v1.0.0 source..."
      write_embedded_source "$TMP_DIR/quartz"
    else
      echo "Error: Could not clone $REPO_URL.git. Push the repo kit to GitHub or use the direct installer from the website."
      exit 1
    fi
  elif [ ! -f "$TMP_DIR/quartz/packaging/build-deb.sh" ] || [ ! -f "$TMP_DIR/quartz/Cargo.toml" ]; then
    if declare -F write_embedded_source >/dev/null 2>&1; then
      echo "[2/3] Native build scripts not in repo yet — injecting embedded Quartz v1.0.0 source..."
      write_embedded_source "$TMP_DIR/quartz"
    else
      echo "Error: packaging/build-deb.sh not found in $REPO_URL."
      exit 1
    fi
  fi
  cd "$TMP_DIR/quartz"

  if [ "$mode" = "deb" ]; then
    bash packaging/build-deb.sh
    $SUDO apt-get install -y --reinstall ./dist/quartz-browser_amd64.deb
  elif [ "$mode" = "rpm" ]; then
    bash packaging/build-rpm.sh
    if command -v dnf >/dev/null 2>&1; then
      $SUDO dnf install -y --allowerasing ./dist/quartz-browser-x86_64.rpm || $SUDO dnf reinstall -y ./dist/quartz-browser-x86_64.rpm
    else
      $SUDO zypper install -y --force --allow-unsigned-rpm ./dist/quartz-browser-x86_64.rpm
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
  ln -sf "$bin_dir/Quartz-Browser.AppImage" "$bin_dir/qb"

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
    $SUDO apt-get install -y --reinstall "$TMP_DIR/quartz-browser_amd64.deb"
  else
    install_from_source_or_package "deb"
  fi
elif [ "$PKG_FORMAT" = "rpm" ]; then
  echo "[2/3] Downloading .rpm package from GitHub Releases..."
  if curl -fsSL -o "$TMP_DIR/quartz-browser-x86_64.rpm" "$RELEASE_BASE/quartz-browser-x86_64.rpm"; then
    echo "[3/3] Installing .rpm..."
    if command -v dnf >/dev/null 2>&1; then
      $SUDO dnf install -y "$TMP_DIR/quartz-browser-x86_64.rpm" || $SUDO dnf reinstall -y "$TMP_DIR/quartz-browser-x86_64.rpm"
    elif command -v zypper >/dev/null 2>&1; then
      $SUDO zypper install -y --force --allow-unsigned-rpm "$TMP_DIR/quartz-browser-x86_64.rpm"
    else
      $SUDO rpm -Uvh --replacepkgs "$TMP_DIR/quartz-browser-x86_64.rpm"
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
echo "Quartz Browser is ready!"
echo "  Launch:  quartz-browser  (or: qb)"
echo "  Upgrade: qb upgrade"`;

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

## ⚡ Instant Install & Upgrade

Run this single command in your terminal. Quartz automatically detects your distribution and installs the right package (**.deb** for Debian/Ubuntu, **.rpm** for Fedora/openSUSE, or **.AppImage** for any other Linux distro):

\`\`\`bash
curl -fsSL https://raw.githubusercontent.com/alyoxx/quartz/main/install.sh | bash
\`\`\`

Once installed, launch with \`qb\` (or \`quartz-browser\`), and upgrade anytime with a single command:

\`\`\`bash
qb upgrade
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

## ✨ Why Quartz v1.0

- **Dual Tab System (Horizontal + Vertical Sidebar)** — Switch effortlessly between Safari-style floating capsule tabs and a collapsible Arc/Firefox vertical tab sidebar with Workspaces (\`Personal\`, \`Work\`, \`Dev\`), Pinning, and Split View.
- **Full Extensions Engine & UserScripts** — Built-in \`uBlock Lite Shield\`, \`Midnight Auto-Dark Web\`, \`Clean Tracking URLs\`, and \`Apple Reader Typography\`, plus custom \`.js\` and \`.css\` extensions loaded from \`~/.config/quartz-browser/extensions/\`.
- **Chromium-Style Categorized Settings & Command Palette (\`Ctrl+K\`)** — Tune Memory Saver hibernation timers, default engines, bookmarks bar (\`Ctrl+Shift+B\`), and Light/Dark Apple Sequoia themes.
- **Featherweight Rust + WebKitGTK 6.0 Core** — \`mimalloc\` low-RAM footprint, Private ephemeral tabs, Slide-down Find Bar (\`Ctrl+F\`), and native \`.deb\` / \`.rpm\` / \`.AppImage\` packaging.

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
echo "  git tag v1.0.0 && git push origin v1.0.0  # Triggers GitHub Actions to publish .deb, .rpm, and .AppImage!"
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
