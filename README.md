# AI Chat Project | AI 聊天项目

一个现代化的 AI 聊天应用，包含 Cloudflare Worker 后端和 React 前端。

## 🚀 项目特性

### 🎨 前端特性
- **现代化 UI 设计**: 深色主题 + 渐变背景
- **响应式布局**: 完美支持桌面端和移动端
- **Markdown 支持**: AI 回复支持富文本显示
- **实时聊天**: 流畅的聊天体验
- **中文界面**: 完全中文化的用户界面

### ⚡ 后端特性
- **GraphQL API**: 现代化的 API 设计
- **DeepSeek 集成**: 强大的 AI 模型支持
- **Cloudflare Workers**: 边缘计算，全球部署
- **类型安全**: 完整的 TypeScript 支持

## 📁 项目结构

```
ai-chat-project/
├── cloudflare-worker/     # Cloudflare Worker 后端
│   ├── src/
│   │   ├── index.ts       # 主入口文件
│   │   └── resolvers/     # GraphQL 解析器
│   ├── wrangler.toml      # Cloudflare 配置
│   └── package.json
└── react-chat-app/        # React 前端应用
    ├── src/
    │   ├── components/    # React 组件
    │   ├── services/      # API 服务
    │   └── types/         # 类型定义
    ├── public/
    └── package.json
```

## 🛠️ 技术栈

### 前端
- **React** - UI 框架
- **TypeScript** - 类型安全
- **Material-UI** - UI 组件库
- **React Markdown** - Markdown 渲染
- **GraphQL Request** - API 客户端

### 后端
- **Cloudflare Workers** - 边缘计算平台
- **GraphQL Yoga** - GraphQL 服务器
- **TypeScript** - 类型安全
- **DeepSeek API** - AI 模型接口

## 🚀 快速开始

### 前置要求
- Node.js 18+
- npm 或 yarn
- DeepSeek API 密钥

### 安装依赖

```bash
# 安装后端依赖
cd cloudflare-worker
npm install

# 安装前端依赖
cd ../react-chat-app
npm install
```

### 环境配置

1. **后端配置** (cloudflare-worker/.dev.vars):
```
DEEPSEEK_API_KEY=your_deepseek_api_key_here
ENVIRONMENT=development
```

2. **前端配置** (react-chat-app/.env.local):
```
REACT_APP_GRAPHQL_ENDPOINT=http://localhost:8787/graphql
```

### 启动开发服务器

```bash
# 启动后端服务 (端口 8787)
cd cloudflare-worker
npm run dev

# 启动前端服务 (端口 3000)
cd ../react-chat-app
npm start
```

访问 http://localhost:3000 开始使用！

## 🎯 主要功能

- 🤖 **AI 对话**: 与 DeepSeek AI 模型进行智能对话
- 📝 **Markdown 支持**: AI 回复支持代码高亮、列表等格式
- 📱 **移动端适配**: 完美的移动端用户体验
- 🌙 **深色主题**: 现代化的暗色主题设计
- ⚡ **实时响应**: 快速的消息发送和接收

## 🔧 部署

### Cloudflare Worker 部署
```bash
cd cloudflare-worker
npm run deploy
```

### React 应用部署
```bash
cd react-chat-app
npm run build
# 将 build 目录部署到您选择的平台
```

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📄 许可证

MIT License

---

*由 Claude Code 协助开发* 🤖