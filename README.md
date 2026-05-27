# AI PPT 生成器 Demo

基于 Next.js 14 的 AI 演示文稿生成工具演示项目（Mock 数据，无真实 AI 接口）。

## 功能页面

| 路径 | 说明 |
|------|------|
| `/` | 创建页 - 输入需求与设置 |
| `/outline` | 大纲编辑 - 拖拽排序、协作评论 |
| `/design` | 分页设计 - 页面类型与版式 |
| `/preview` | 生成预览 - 模拟逐页生成 |
| `/aesthetics` | 审美库管理 |

## 本地开发

```bash
npm install
npm run dev
```

访问 http://localhost:3000

## 部署到 Vercel（GitHub 方式）

### 前置条件

1. 安装 [Git](https://git-scm.com/download/win)
2. 注册 [GitHub](https://github.com) 账号
3. 注册 [Vercel](https://vercel.com) 并用 GitHub 登录

### 第一步：推送代码到 GitHub

在项目根目录打开终端（PowerShell）：

```powershell
cd "e:\AI ppt"

git init
git add .
git commit -m "Initial commit: AI PPT generator demo"
```

在 GitHub 创建新仓库：

1. 打开 https://github.com/new
2. Repository name 填 `ai-ppt-generator`（或你喜欢的名字）
3. 选择 **Public**
4. **不要**勾选 "Add a README"（避免冲突）
5. 点击 **Create repository**

按 GitHub 页面提示执行（把 `你的用户名` 换成你的 GitHub 用户名）：

```powershell
git remote add origin https://github.com/你的用户名/ai-ppt-generator.git
git branch -M main
git push -u origin main
```

首次 push 会要求登录 GitHub（浏览器或 Personal Access Token）。

### 第二步：在 Vercel 导入项目

1. 打开 https://vercel.com/new
2. 点击 **Import** 选择 `ai-ppt-generator` 仓库
3. 配置保持默认：
   - Framework Preset: **Next.js**
   - Root Directory: `./`
   - Build Command: `npm run build`
   - Install Command: `npm install`
4. **Environment Variables**：无需添加（本项目为纯前端 Demo）
5. 点击 **Deploy**

### 第三步：获取访问链接

部署成功后 Vercel 会显示：

```
https://ai-ppt-generator-xxxx.vercel.app
```

即为你的公网地址。之后每次 `git push` 到 `main` 分支会自动重新部署。

### 自定义域名（可选）

Vercel 项目 → **Settings** → **Domains** → 添加你的域名并按提示配置 DNS。

## 技术栈

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- shadcn/ui 风格组件
- Zustand 状态管理
- @dnd-kit 拖拽

## 构建

```bash
npm run build
npm start
```
