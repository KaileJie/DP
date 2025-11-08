# 🃏 德州扑克胜率计算器

一个基于 React + TypeScript + Vite 的德州扑克胜率计算 Web 应用，使用蒙特卡洛模拟算法计算手牌胜率。

## ✨ 功能特性

- ✅ **交互式输入面板**：支持输入玩家人数、英雄底牌、公共牌等参数
- ✅ **蒙特卡洛模拟**：使用随机模拟算法计算胜率、平局率和总权益
- ✅ **可视化牌面**：美观的牌面预览显示
- ✅ **响应式设计**：支持桌面端和移动端
- ✅ **完全前端运行**：无需后端服务器

## 🚀 快速开始

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

应用将在 `http://localhost:5173` 启动。

### 构建生产版本

```bash
npm run build
```

### 部署到 Vercel

#### 快速部署（推荐）

1. **通过 Vercel CLI**
   ```bash
   npm i -g vercel
   vercel login
   vercel
   ```

2. **通过 GitHub**
   - 将代码推送到 GitHub
   - 访问 [vercel.com](https://vercel.com)
   - 导入你的 GitHub 仓库
   - Vercel 会自动检测并部署

详细部署说明请查看 [VERCEL_DEPLOY.md](./VERCEL_DEPLOY.md)

## 📖 使用说明

### 输入格式

- **英雄底牌**：2张牌，格式如 `As Kd`
  - 牌面：`A`, `2-9`, `T`(10), `J`, `Q`, `K`
  - 花色：`h`(红心♥), `d`(方块♦), `c`(梅花♣), `s`(黑桃♠)
  
- **公共牌**：0-5张牌，格式如 `Ah 7c 2d`
  - 可以留空（翻牌前）
  - 最多输入5张公共牌

### 示例测试

| 参数 | 值 |
|------|-----|
| 玩家人数 | 6 |
| 英雄底牌 | `As Kd` |
| 公共牌 | `Ah 7c 2d` |
| 迭代次数 | 10000 |

**预期结果（约值）：**
- 胜率：≈ 78%
- 平局：≈ 1.2%
- 总权益：≈ 79.2%

## 🧮 算法说明

### 蒙特卡洛模拟流程

1. 随机为其他玩家发底牌
2. 随机补足公共牌到5张
3. 对所有玩家的7张牌中取最优5张组合进行比较
4. 统计英雄胜出、平局、败北次数
5. 计算胜率、平局率与期望权益

### 手牌强度排序

1. 同花顺 (Straight Flush)
2. 四条 (Four of a Kind)
3. 葫芦 (Full House)
4. 同花 (Flush)
5. 顺子 (Straight)
6. 三条 (Three of a Kind)
7. 两对 (Two Pair)
8. 一对 (One Pair)
9. 高牌 (High Card)

## 🛠️ 技术栈

- **前端框架**：React 18
- **语言**：TypeScript
- **构建工具**：Vite
- **样式**：TailwindCSS
- **图标**：Lucide React

## 📁 项目结构

```
DP/
├── src/
│   ├── components/
│   │   ├── CardDisplay.tsx    # 牌面显示组件
│   │   ├── InputPanel.tsx     # 输入面板组件
│   │   └── OutputPanel.tsx    # 输出面板组件
│   ├── utils/
│   │   └── poker.ts           # 核心算法逻辑
│   ├── App.tsx                # 主应用组件
│   ├── main.tsx               # 入口文件
│   └── index.css              # 全局样式
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── vercel.json              # Vercel 部署配置
├── tailwind.config.js
└── VERCEL_DEPLOY.md         # Vercel 部署指南
```

## 🔮 后续扩展方向

- [ ] 对手手牌范围建模（tight / loose 范围）
- [ ] 显示模拟进度条
- [ ] 添加胜率变化曲线图（Equity Convergence Chart）
- [ ] 支持多手牌对比
- [ ] 导出模拟结果为 CSV
- [ ] 接入 Web Worker 提升高迭代性能

## 📝 许可证

MIT License

