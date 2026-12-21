# The Localhost Archives

个人数字档案室：以夜晚的横向 2D 工作室作为探索入口，用独立页面呈现学习笔记、摄影、小游戏和软件作品。

## 当前进度

第 1 步：工程初始化。已配置 Astro、TypeScript 严格模式和 Phaser 3。首页直接展示 assets/localhost-archives-background.png，作为工作室场景的视觉基础。六类内容页面、场景交互和部署将在后续阶段建立。

## 本地运行

环境：npm >=9.6.5，运行 Astro 需要 Node.js >=22.23.4。工程通过开发依赖固定 Node.js 22.23.5，安装后 `npm run` 自动使用项目内运行时，不修改全局 Node.js。首次安装时，旧版全局 Node.js 可能显示引擎版本提示。

```sh
npm install
npm run dev
```

默认开发地址：http://localhost:4321/。进入首页直接显示工作室背景，等比完整呈现，屏幕比例不同时以深色留边适配。

首页已叠加台灯呼吸光、漂浮灰尘和咖啡热气，使用 SVG + CSS 实现，无新增依赖或动画素材。右下角提供“暂停动效 / 开启动效”，通过少量 JavaScript 控制。移动端减少灰尘；系统开启“减少动态效果”时默认保持静态，也可通过按钮主动开启动效。

```sh
npm run check
npm run build
npm run preview
```

`build` 会先检查 Astro / TypeScript，再生成 `dist/`。锁文件纳入版本管理，后续自动化环境使用 `npm ci`。

## 目录与命名

所有手工维护的文件和目录使用小写，多词文件名使用连字符。第三方依赖与工具生成文件遵循工具自身约定。

```text
assets/              原始美术素材，当前 PNG 保留
documents/           设计文档和阶段记录
src/
  components/        Astro 组件
  pages/             页面路由
  scenes/            Phaser 场景
  styles/            样式
astro.config.mjs     静态站点配置
tsconfig.json        TypeScript 配置
```

Astro 负责页面与内容；Phaser 只负责浏览器中的场景。当前首页使用 HTML 图片直接呈现背景，不加载引擎。components/scene-preview.astro 与 scenes/preview-scene.ts 保留为初始化阶段的 Phaser 接入参考，未被首页引用；后续基于美术贴图建立正式交互场景。

## 后续阶段

下一步建立六类页面、统一布局与普通导航；随后接入 Markdown/MDX 内容系统和正式场景。GitHub Pages 的 `site`、`base` 与工作流在部署阶段配置。

设计说明见 [documents/design-step.md](documents/design-step.md)。初始化记录见 [documents/initialization.md](documents/initialization.md)。
