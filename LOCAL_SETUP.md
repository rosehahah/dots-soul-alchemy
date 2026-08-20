# Dots 灵魂炼金炉：本地运行与部署

这是一个基于 Dots API 的多模态实验型聊天 Demo。你可以投喂文字记忆、图片、音频或视频 URL，让模型生成并持续变异一个带有性格参数的“灵魂”。

## 一、本地运行

环境要求：Node.js `>= 22.13.0`。

```bash
npm install
cp .env.example .env.local
npm run dev
```

打开终端显示的本地地址（通常为 `http://localhost:5173`）。

然后编辑 `.env.local`：

```dotenv
DOTS_API_KEY=你的_Dots_API_Key
DOTS_API_BASE_URL=https://note3-prev-api.askdiandian.com
```

也可以不写服务端密钥，启动后在页面左下角的“炼金设置”里临时输入 API Key。服务端环境变量更适合部署，因为不会把密钥交给浏览器持有。

## 二、验证项目

```bash
npm run lint
npm test
```

`npm test` 会先执行生产构建，再运行页面结构测试。

## 三、上传到 GitHub

解压后在项目目录执行：

```bash
git init
git add .
git commit -m "Initial Dots soul alchemy demo"
git branch -M main
git remote add origin https://github.com/你的用户名/你的仓库名.git
git push -u origin main
```

`.env.local`、构建产物、依赖目录与本地数据库状态都已被 `.gitignore` 排除。不要把真实 API Key 提交到仓库。

## 四、关于网页部署

这个项目不是纯静态网页：它包含 `/api/chat` 和服务端 API Key，因此：

- GitHub 可以托管源码并触发 CI/CD；
- GitHub Pages 不能直接运行完整项目；
- 当前最省事的线上运行时是 Vercel；
- 只要配置 `DOTS_API_KEY` 和 `DOTS_API_BASE_URL` 就可以上线；
- 当前线上默认使用浏览器本地存档，不再依赖 Cloudflare D1。

如果要部署到 Vercel：

```bash
npm install
npm run build:vercel
npm run preview:vercel
```

确认本地无误后，把仓库导入 Vercel，并在项目环境变量里填写：

```dotenv
DOTS_API_KEY=你的_Dots_API_Key
DOTS_API_BASE_URL=https://note3-prev-api.askdiandian.com
```

## 五、常用命令

- `npm run dev`：本地开发
- `npm run build`：生产构建
- `npm run start`：本地预览生产版本
- `npm run lint`：代码检查
- `npm test`：构建与自动测试

## 六、目录说明

- `app/`：页面与服务端 API
- `db/`：D1/Drizzle 会话数据结构
- `public/assets/souls/`：灵魂视觉素材
- `worker/`：Cloudflare Worker 入口
- `.env.example`：安全的环境变量示例
