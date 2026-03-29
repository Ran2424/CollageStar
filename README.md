# CollageStar

一个桌面优先的拼贴编辑器原型。项目基于 Next.js 15，主流程是先新建项目、选择画布比例和模板，再进入编辑器做图片拼贴、文字和装饰调整，并把草稿保存在浏览器本地。

## 项目现在能做什么

- 首页展示产品定位和主要能力
- 项目台和新建项目页已经接通基础流转
- 支持创建本地项目并跳转到编辑器
- 编辑器支持模板切换、图片元素、文字元素、装饰元素和图层顺序调整
- 编辑内容会自动保存到浏览器 `localStorage`
- 内置了几张示例图片，方便直接体验编辑器

## 项目构成

```text
.
├── app
│   ├── (dashboard)
│   │   ├── projects/page.tsx
│   │   └── projects/new/page.tsx
│   ├── (editor)/projects/[projectId]/page.tsx
│   ├── api/demo-assets/[fileName]/route.ts
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── data
├── docs
├── src
│   ├── components
│   │   ├── editor
│   │   └── projects
│   └── lib
│       ├── editor
│       └── projects
├── tests
├── package.json
└── next.config.ts
```

### 目录说明

- `app/`：页面入口和示例素材接口
- `app/page.tsx`：首页
- `app/(dashboard)/projects/page.tsx`：项目台
- `app/(dashboard)/projects/new/page.tsx`：新建项目页
- `app/(editor)/projects/[projectId]/page.tsx`：编辑器入口
- `app/api/demo-assets/[fileName]/route.ts`：读取 `data/` 里的演示图片
- `src/components/editor/`：编辑器界面，包括画布、素材侧栏、属性面板、模板选择器和工具栏
- `src/components/projects/new-project-form.tsx`：新建项目表单
- `src/lib/editor/`：编辑器的演示数据和草稿文档结构
- `src/lib/projects/`：本地项目列表的读写逻辑
- `data/`：示例图片资源
- `tests/`：当前组件测试
- `docs/`：项目设计说明和补充文档

## 页面和数据流

1. 进入首页后，可以跳到项目台或新建项目
2. 在新建项目页填写项目名、画布比例和模板
3. 提交后，项目摘要会写入浏览器 `localStorage`
4. 系统跳到 `/projects/[projectId]`，加载编辑器
5. 编辑器会从本地恢复草稿，没有草稿时使用演示模板和演示素材
6. 用户每次调整元素后，系统会自动把最新状态保存到本地

当前版本的数据持久化完全依赖浏览器本地存储，所以：

- 换浏览器后看不到之前的草稿
- 清空浏览器缓存后，本地项目也会消失
- `.env.example` 里的数据库、鉴权和本地存储配置现在主要是给后续扩展预留

## 技术栈

- Next.js 15
- React 19
- TypeScript
- Vitest
- Testing Library

## 环境要求

- Node.js 20 及以上
- npm 10 及以上

本仓库在下面这个环境里验证过：

- Node.js `v24.2.0`
- npm `11.4.2`

## 本地开发

### 1. 安装依赖

```bash
npm install
```

### 2. 准备环境变量

```bash
cp .env.example .env.local
```

当前原型主要使用本地草稿和仓库内的示例图片，即使数据库和鉴权还没接通，也建议保留这份环境文件，方便后续扩展。

### 3. 启动开发服务器

```bash
npm run dev
```

默认访问地址：

- `http://localhost:3000/`
- `http://localhost:3000/projects`
- `http://localhost:3000/projects/new`
- `http://localhost:3000/projects/sample-polaroid-wall`

## 生产部署

### 方式一：部署到 Vercel

1. 把仓库导入 Vercel
2. 安装命令使用 `npm install`
3. 构建命令使用 `npm run build`
4. 环境变量按 `.env.example` 填写
5. 部署完成后直接访问生成的域名

这个项目当前没有依赖外部对象存储，演示图片直接随仓库一起发布。浏览器里的项目草稿仍然保存在用户本地，不会自动同步到服务端。

### 方式二：部署到自己的 Node.js 服务器

```bash
npm install
cp .env.example .env.production
npm run build
npm start
```

默认会启动在 `3000` 端口。你可以结合进程管理工具，例如 `pm2` 或 systemd，保持服务常驻。

## 可用脚本

```bash
npm run dev
npm run build
npm run start
npm run test
```

## 测试和校验

提交这份 README 时，我额外核对了下面这些内容：

- `npm run test`
- `npm run build`

## 当前限制

- 项目列表和编辑器草稿依赖浏览器本地存储，还没有接数据库
- `app/api/demo-assets/[fileName]/route.ts` 现在只开放了部分示例图片
- `@prisma/client`、`next-auth` 和 `STORAGE_DRIVER` 相关配置还处在预留阶段
- 现在更适合当作产品原型和前端基础骨架，而不是完整可商用版本
