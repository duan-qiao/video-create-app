# video-create-app

一个用于后续业务开发的前端脚手架项目，当前基于 `Vite + React + TypeScript + Tailwind CSS + Ant Design`。

项目已经完成以下基础接入：

- `Vite` 作为开发与构建工具
- `React 19` + `TypeScript`
- `Tailwind CSS 4`
- `Ant Design 6`
- `ConfigProvider` 主题配置

## 启动项目

安装依赖：

```bash
pnpm install
```

启动开发环境：

```bash
pnpm dev
```

生产构建：

```bash
pnpm build
```

本地预览构建产物：

```bash
pnpm preview
```

代码检查：

```bash
pnpm lint
```

## 技术栈

- `vite`
- `react`
- `typescript`
- `tailwindcss`
- `antd`
- `@ant-design/icons`

## 当前项目结构

```text
video-create-app
├─ public/            静态资源目录
├─ src/
│  ├─ assets/         本地素材
│  ├─ App.tsx         首页示例
│  ├─ index.css       全局样式与 Tailwind 入口
│  └─ main.tsx        React 挂载与 Ant Design ConfigProvider
├─ index.html
├─ vite.config.ts
├─ tsconfig.json
└─ eslint.config.js
```

## 约定说明

### 1. UI 组织方式

- Tailwind 负责页面布局、间距、响应式与快速样式编排
- Ant Design 负责通用组件、主题体系和基础交互
- 尽量优先使用 antd 的 token 和组件能力，不建议直接覆盖大量 `.ant-*` 样式

### 2. 静态资源

- `public/` 下的文件会按根路径直接访问
- 例如 `public/favicon.svg` 的访问路径是 `/favicon.svg`

### 3. 作为脚手架的建议

你可以直接在这个项目基础上继续补充：

- 路由，例如 `react-router`
- 请求封装，例如 `fetch` / `axios`
- 状态管理，例如 `zustand`
- 页面模块目录，例如 `src/pages`、`src/components`、`src/services`
- 主题扩展与设计 token

## 当前首页的定位

首页现在是一个极简示例页，目的不是承载业务功能，而是确认以下内容已经接通：

- React 页面正常渲染
- Tailwind 类名正常生效
- Ant Design 组件可以直接使用
- `ConfigProvider` 主题配置已生效

后续你可以直接把 [src/App.tsx](/Users/xiaotian/Work/code/my/video-create-app/src/App.tsx) 替换为业务首页，或者进一步拆分为路由结构。
