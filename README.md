# Dots 灵魂炼金炉

一个基于 Dots API 的多灵魂聊天实验。用户可以在多个“灵魂”之间切换，投喂文本或素材链接，让角色的语气、关系状态和回复风格持续变化。

## 在线体验

👉 直接访问：[https://dots-soul-alchemy-ready-o0vzfhyjp-roses-projects-30f49b09.vercel.app/](https://dots-soul-alchemy-ready-o0vzfhyjp-roses-projects-30f49b09.vercel.app/)

![Dots 灵魂炼金炉界面截图](./docs/screenshot.png)

当前仓库同时支持两种运行路径：

- 本地开发：`vinext + Cloudflare Vite plugin`
- Vercel 部署：`vinext + Nitro(vercel preset)`

## 功能概览

- 5 个预置灵魂角色与各自的人设、语气和状态参数
- 流式聊天回复
- 图片、音频、视频 URL 作为对话素材
- 角色状态实时变化：亲密、失控、偏心、标签、旁白
- 浏览器本地会话存档

## 环境要求

- Node.js `>= 22.13.0`
- npm `>= 10`

## 本地开发

```bash
npm install
cp .env.example .env.local
npm run dev
```

默认打开 `http://localhost:3000/`。

`.env.local` 最少需要：

```dotenv
DOTS_API_KEY=你的_Dots_API_Key
DOTS_API_BASE_URL=https://note3-prev-api.askdiandian.com
```

如果没有服务端密钥，也可以在页面里的“连接设置”临时输入 API Key。

## 生产构建

Cloudflare / vinext 构建：

```bash
npm run build
```

Vercel / Nitro 构建：

```bash
npm run build:vercel
npm run preview:vercel
```

## Vercel 部署

这个项目已经准备成可直接导入 Vercel 的结构。根据 2026 年 8 月 20 日我核对的官方文档，vinext 走 Nitro 部署到 Vercel 时，Nitro 的 `vercel` preset 会自动适配 Vercel 平台，并生成 Vercel 可直接消费的 `.vercel/output`。来源：

- [vinext deployment docs](https://github.com/cloudflare/vinext)
- [Nitro Vercel docs](https://nitro.build/deploy/providers/vercel)
- [Vercel build configuration docs](https://vercel.com/docs/project-configuration/vercel-json)

部署步骤：

1. 把仓库推到 GitHub。
2. 在 Vercel 导入这个 GitHub 仓库。
3. 保持仓库根目录为 Root Directory。
4. 在 Vercel 环境变量中添加：
   - `DOTS_API_KEY`
   - `DOTS_API_BASE_URL`
5. 触发部署。

仓库内已经提供 `vercel.json`，会固定：

- `buildCommand`: `npm run build:vercel`

## 重要说明

- 当前线上默认使用浏览器本地存档，不依赖 Cloudflare D1。
- `/api/conversations` 在当前部署目标下会返回 `401`，前端会自动回退到 localStorage。
- 如果后续要恢复“服务端持久化会话”，建议单独接入 Vercel KV / Postgres / Supabase，而不是继续绑定 Cloudflare D1。

## GitHub 开源发布

建议公开仓库前确认：

- `.env.local` 没有被提交
- 真实 `DOTS_API_KEY` 没有写进源码
- `node_modules`、`.next`、`.output`、`.wrangler` 没有被提交

这个仓库适合直接作为开源项目发布，`private: true` 只会阻止误发 npm，不影响 GitHub 公开。

## 常用命令

- `npm run dev`：本地开发
- `npm run build`：Cloudflare / vinext 构建
- `npm run build:vercel`：Vercel / Nitro 构建
- `npm run preview:vercel`：本地预览 Vercel 构建
- `npm run lint`：代码检查
- `npm test`：构建并运行测试

## 目录结构

- `app/`：页面与 API 路由
- `public/assets/souls/`：灵魂视觉素材
- `worker/`：Cloudflare Worker 入口
- `db/`：历史 D1 / Drizzle 相关文件
- `.openai/hosting.json`：原 Cloudflare Sites 绑定声明
