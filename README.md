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

## ⚡ Instant Install

Run this single command in your terminal. Quartz automatically detects your distribution and installs the right package (**.deb** for Debian/Ubuntu, **.rpm** for Fedora/openSUSE, or **.AppImage** for any other Linux distro):

```bash
curl -fsSL https://raw.githubusercontent.com/alyoxx/quartz/main/install.sh | bash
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

## ✨ Why Quartz

- **Clean, Calm Interface** — Designed with frosted Apple-style simplicity and Google's effortless clarity.
- **Featherweight Memory Footprint** — Idle tabs hibernate automatically so your laptop stays cool and quiet.
- **Built-in Multi-Engine Search** — Switch instantly between DuckDuckGo (`!ddg`), Google (`!g`), Brave (`!b`), ArchWiki (`!arch`), and GitHub (`!gh`) right from the address bar.
- **Native Wayland & X11** — No Electron wrapper, no background bloat. Launches instantaneously.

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