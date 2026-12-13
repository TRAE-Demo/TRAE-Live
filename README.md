# TRAE 官网首页静态复刻

对 [TRAE 官网首页](https://www.trae.cn/?homepage_navigate_web=false) 的 1:1 纯前端静态复刻，无服务端逻辑。

## 技术栈

- Vite + React + TypeScript
- 原生 CSS（无 UI 组件库）
- Inter / JetBrains Mono 字体与产品图片自托管

## 本地开发

```bash
npm install
npm run dev
```

默认访问 http://localhost:5173。

## 类型检查与构建

```bash
npm run typecheck
npm run build
npm run preview
```

## 还原范围

- 顶部活动公告、桌面导航、产品下拉、登录/下载按钮
- 桌面与移动端 Hero、产品界面演示、活动轮播
- 平台特性区横向轮播、随滚动横向推进的价值卡片区
- 隐私与安全卡片、底部 CTA、页脚链接、二维码、品牌字标
- 移动导航抽屉、公告关闭、轮播切换等交互
- 744px / 1280px 响应式断点；官网首页为深色主题，页面内浅色产品界面同步还原
