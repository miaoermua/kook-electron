# Maintainer: miaoermua <miaoermua@gmail.com>

pkgname=kook-electron
pkgver=2.0.1
pkgrel=1
pkgdesc="KOOK Electron App - KOOK is a free online voice platform. (Uses system-wide Electron runtime from the Arch official repository)"
arch=('x86_64')
url="https://www.kookapp.cn/app/login/"
license=('MIT')
depends=('electron44')
optdepends=(
    'electron: Fallback generic Electron runtime (official meta package)'
)
makedepends=('git')
provides=($pkgname)
options=(!emptydirs)

source=(
    "main.js"
    "package.json"
    "icon.png"
)
sha256sums=('e5e54698f43b385cda10f0a99edc0214142d00ff2ff22e35d3c151c6582fa2e3'
            '771f39532e6d016d4d2ae50c697a5c8cc1b856b0f0c4ae36911807a1b0dfb288'
            '2f3b0e6f2855ed04d95d9dda8f23042433e20e68a87c3ce51b40f7c793420c39')

package() {
    _datadir="/usr/lib/$pkgname"
    _bindir="/usr/bin"
    _desktopdir="/usr/share/applications"
    _iconsdir="/usr/share/icons/hicolor"

    mkdir -p "$pkgdir$_datadir"
    mkdir -p "$pkgdir$_bindir"
    mkdir -p "$pkgdir$_desktopdir"
    mkdir -p "$pkgdir$_iconsdir/256x256/apps"

    cp "$srcdir/main.js" "$pkgdir$_datadir/"
    cp "$srcdir/package.json" "$pkgdir$_datadir/"
    cp "$srcdir/icon.png" "$pkgdir$_iconsdir/256x256/apps/$pkgname.png"

    cat > "$pkgdir$_bindir/kook-electron" << 'EOF'
#!/bin/sh
APP_DIR="/usr/lib/kook-electron"
cd "$APP_DIR" || exit 1

# Runtime resolution order:
# 1. $ELECTRON_PATH  - explicit user override (absolute path to an electron binary)
# 2. electron44      - target runtime (Arch official repository, declared in depends)
# 3. electron        - generic fallback (Arch official meta package, tracks latest stable)
if [ -n "$ELECTRON_PATH" ] && [ -x "$ELECTRON_PATH" ]; then
  ELECTRON_BIN="$ELECTRON_PATH"
elif command -v electron44 >/dev/null 2>&1; then
  ELECTRON_BIN="$(command -v electron44)"
elif command -v electron >/dev/null 2>&1; then
  ELECTRON_BIN="$(command -v electron)"
else
  echo "Error: Electron runtime not found." >&2
  echo "Install the target runtime from the Arch official repository:" >&2
  echo "  sudo pacman -S electron44" >&2
  echo "Or set ELECTRON_PATH to an Electron binary and retry." >&2
  exit 127
fi

echo "[Tip] 首次加载资源可能需要 10s 左右"
exec "$ELECTRON_BIN" main.js "$@"
EOF
    chmod +x "$pkgdir$_bindir/kook-electron"

    cat > "$pkgdir$_desktopdir/$pkgname.desktop" << EOF
[Desktop Entry]
Name=KOOK
Comment=KOOK Electron App
Exec=$pkgname
Icon=$pkgname
Terminal=false
Type=Application
Categories=Network;Chat;
StartupWMClass=kook-electron
EOF
    chmod 644 "$pkgdir$_desktopdir/$pkgname.desktop"
}
