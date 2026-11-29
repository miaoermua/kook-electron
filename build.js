// build.js
const { build } = require('electron-builder');

// CI 通过 BUILD_ARCH 分别构建 x64 / arm64；本地不设置则由 electron-builder 使用当前架构。
const BUILD_ARCH = process.env.BUILD_ARCH;
const ARCHS = ['x64', 'arm64'];
if (BUILD_ARCH && !ARCHS.includes(BUILD_ARCH)) {
  console.error(`Invalid BUILD_ARCH: ${BUILD_ARCH} (expected one of ${ARCHS.join(', ')})`);
  process.exit(1);
}

// electron-builder 的 build() 不接受顶层 arch 参数；架构需写在 target 配置里。
const macTarget = BUILD_ARCH
  ? ['dmg', 'zip'].map((target) => ({ target, arch: [BUILD_ARCH] }))
  : ['dmg', 'zip'];

build({
  // 发布完全交给 GitHub Actions 的 action-gh-release，禁止 electron-builder 自行上传，
  // 否则在 CI 中会因缺少 GH_TOKEN 而失败。
  publish: 'never',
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
      target: macTarget,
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
