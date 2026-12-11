#!/usr/bin/env bash
set -euo pipefail

VERSION="${1:-1.0.0}"
echo "[rpm] Building binary..."
cargo build --release

RPM_TOP="$PWD/dist/rpmbuild"
rm -rf "$RPM_TOP"
mkdir -p "$RPM_TOP"/{BUILD,RPMS,SOURCES,SPECS,SRPMS}

cat << EOF > "$RPM_TOP/SPECS/quartz-browser.spec"
Name:           quartz-browser
Version:        ${VERSION}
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
echo "[rpm] Built dist/quartz-browser-x86_64.rpm"