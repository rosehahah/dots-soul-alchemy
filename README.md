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
