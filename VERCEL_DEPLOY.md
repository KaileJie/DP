# Vercel 部署指南

## 快速部署到 Vercel

### 方法一：通过 Vercel CLI（推荐）

1. **安装 Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **登录 Vercel**
   ```bash
   vercel login
   ```

3. **部署项目**
   ```bash
   vercel
   ```
   
   首次部署会提示：
   - 是否链接到现有项目？选择 `N`（新建项目）
   - 项目名称：使用默认或自定义
   - 目录：使用默认 `./`（当前目录）
   - 是否覆盖设置：选择 `N`

4. **生产环境部署**
   ```bash
   vercel --prod
   ```

### 方法二：通过 GitHub（推荐用于持续部署）

1. **将代码推送到 GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **在 Vercel 网站部署**
   - 访问 [vercel.com](https://vercel.com)
   - 点击 "Add New Project"
   - 导入你的 GitHub 仓库
   - Vercel 会自动检测到这是一个 Vite 项目
   - 点击 "Deploy"

### 方法三：通过 Vercel Dashboard

1. 访问 [vercel.com](https://vercel.com)
2. 点击 "Add New Project"
3. 选择 "Import Git Repository" 或 "Upload"（直接上传）
4. 如果使用 Git，选择你的仓库
5. 配置项目：
   - **Framework Preset**: Vite
   - **Root Directory**: `./`（默认）
   - **Build Command**: `npm run build`（自动检测）
   - **Output Directory**: `dist`（自动检测）
   - **Install Command**: `npm install`（自动检测）
6. 点击 "Deploy"

## 项目配置说明

### vercel.json
项目已包含 `vercel.json` 配置文件，包含以下设置：
- **构建命令**: `npm run build`
- **输出目录**: `dist`
- **开发命令**: `npm run dev`
- **框架**: Vite
- **路由重写**: 所有路由重定向到 `index.html`（支持 React Router）

### 环境变量
如果将来需要添加环境变量：
1. 在 Vercel Dashboard 中进入项目设置
2. 找到 "Environment Variables"
3. 添加所需的变量

## 部署后验证

部署完成后，Vercel 会提供一个 URL（如 `your-project.vercel.app`）。访问该 URL 验证应用是否正常运行。

## 持续部署

如果通过 GitHub 连接：
- 每次推送到 `main` 分支会自动触发生产部署
- 推送到其他分支会创建预览部署
- 每个 Pull Request 也会创建预览部署

## 自定义域名

1. 在 Vercel Dashboard 中进入项目设置
2. 找到 "Domains"
3. 添加你的自定义域名
4. 按照提示配置 DNS 记录

## 故障排除

### 构建失败
- 检查 `package.json` 中的构建脚本是否正确
- 确保所有依赖都已安装
- 查看 Vercel 构建日志中的错误信息

### 路由问题
- 确保 `vercel.json` 中的 `rewrites` 配置正确
- 如果使用 React Router，确保路由配置正确

### 静态资源加载失败
- 检查 `vite.config.ts` 中的 `base` 配置
- 确保资源路径使用相对路径

## 有用的命令

```bash
# 查看部署状态
vercel ls

# 查看部署日志
vercel logs

# 删除部署
vercel remove

# 查看项目信息
vercel inspect
```

## 参考链接

- [Vercel 文档](https://vercel.com/docs)
- [Vite 部署指南](https://vitejs.dev/guide/static-deploy.html#vercel)
- [Vercel CLI 文档](https://vercel.com/docs/cli)

