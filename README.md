<div align="center">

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

```bash
curl -fsSL https://raw.githubusercontent.com/alyoxx/quartz/main/install.sh | bash
```

Once installed, launch with `qb` (or `quartz-browser`), and upgrade anytime with a single command:

```bash
qb upgrade
```

---

## 📦 Packages for Every Linux Distro

| Distribution Family | Package Format | Direct Download |
| :--- | :--- | :--- |
| **Debian, Ubuntu, Linux Mint, Pop!_OS** | `.deb` | [quartz-browser_amd64.deb](https://github.com/alyoxx/quartz/releases/latest/download/quartz-browser_amd64.deb) |
| **Fedora, RHEL, Rocky, openSUSE** | `.rpm` | [quartz-browser-x86_64.rpm](https://github.com/alyoxx/quartz/releases/latest/download/quartz-browser-x86_64.rpm) |
| **Arch, Manjaro, Void, Alpine & Others** | `.AppImage` | [Quartz-Browser-x86_64.AppImage](https://github.com/alyoxx/quartz/releases/latest/download/Quartz-Browser-x86_64.AppImage) |

> **Manual install:**
> - **Debian / Ubuntu:** `sudo apt install ./quartz-browser_amd64.deb`
> - **Fedora:** `sudo dnf install ./quartz-browser-x86_64.rpm`
> - **Other Distros:** `chmod +x Quartz-Browser-x86_64.AppImage && ./Quartz-Browser-x86_64.AppImage`

---

## ✨ Why Quartz v1.0

- **Dual Tab System (Horizontal + Vertical Sidebar)** — Switch effortlessly between Safari-style floating capsule tabs and a collapsible Arc/Firefox vertical tab sidebar with Workspaces (`Personal`, `Work`, `Dev`), Pinning, and Split View.
- **Full Extensions Engine & UserScripts** — Built-in `uBlock Lite Shield`, `Midnight Auto-Dark Web`, `Clean Tracking URLs`, and `Apple Reader Typography`, plus custom `.js` and `.css` extensions loaded from `~/.config/quartz-browser/extensions/`.
- **Chromium-Style Categorized Settings & Command Palette (`Ctrl+K`)** — Tune Memory Saver hibernation timers, default engines, bookmarks bar (`Ctrl+Shift+B`), and Light/Dark Apple Sequoia themes.
- **Featherweight Rust + WebKitGTK 6.0 Core** — `mimalloc` low-RAM footprint, Private ephemeral tabs, Slide-down Find Bar (`Ctrl+F`), and native `.deb` / `.rpm` / `.AppImage` packaging.

---

## 🛠 Build from Source

```bash
git clone https://github.com/alyoxx/quartz.git
cd quartz

# Build native packages locally
bash packaging/build-deb.sh       # outputs dist/quartz-browser_amd64.deb
bash packaging/build-rpm.sh       # outputs dist/quartz-browser-x86_64.rpm
bash packaging/build-appimage.sh  # outputs dist/Quartz-Browser-x86_64.AppImage
```

---

<div align="center">
Made for Linux · <a href="https://github.com/alyoxx/quartz">github.com/alyoxx/quartz</a>
</div>