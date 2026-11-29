// build.js
const { build } = require('electron-builder');

build({
  // CI 中通过 BUILD_ARCH 分别构建 x64 / arm64；本地不设置则跟随当前架构
  arch: process.env.BUILD_ARCH || undefined,
  config: {
    appId: "cn.kook.app",
    productName: "kook-electron",
    directories: {
      output: "dist"
    },
    files: [
      "main.js",
      "package.json", 
      "icon.png"
    ],
    linux: {
      target: [
        'AppImage',
        'deb',
        'tar.gz'
      ],
      icon: "icon.png",
      category: "Network"
    },
    mac: {
      target: [
        'dmg',
        'zip'
      ],
      icon: "build/icon.png",
      category: "public.app-category.social-networking"
    }
  }
})
.then(() => {
  console.log('🎉 构建成功！');
  console.log('构建产物位于 ./dist/ 目录下。');
})
.catch((error) => {
  console.error('❌ 构建失败：', error);
  process.exit(1);
});
