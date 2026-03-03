# AI-Chat
基于 Vue3.5 + Electron 30+ 构建的跨平台 AI 桌面聊天应用，深度整合 OpenAI、DeepSeek、文心一言、通义千问等主流大模型能力。前端采用 Vite、TypeScript、Tailwind CSS 等现代化技术栈，结合 Pinia、Vue Router 实现高效状态管理与路由控制；通过 Electron Forge 完成主进程工程化构建，最终打造出界面美观、性能优异、多端兼容的 AI 交互桌面应用。

## 功能特点

### 核心功能

- **多模型支持**：集成百度千帆和阿里云 DashScope 等 AI 模型
- **实时对话**：支持流式响应，提供即时反馈
- **图片上传**：支持发送和接收图片
- **对话管理**：创建、查看和管理多个对话

### 个性化设置

- **夜间模式**：支持深色/浅色主题切换
- **字体大小调整**：可自定义全局字体大小
- **语言选择**：支持多语言界面

### 技术亮点

- **Electron**：跨平台桌面应用
- **Vue 3**：现代化前端框架
- **TypeScript**：类型安全
- **Pinia**：状态管理
- **Tailwind CSS**：响应式设计
- **Dexie**：本地数据存储
- **Markdown 支持**：支持 Markdown 渲染

## 快速开始

### 环境要求

- Node.js 16+
- npm 7+

### 安装步骤

1. **克隆项目**

   ```bash
   git clone https://github.com/Whenever-RvQ/AI-Chat.git
   cd AI-Chat
   ```

2. **安装依赖**

   ```js
   npm install
   ```

3. **运行开发版本**

   ```
   npm start
   ```

4. **构建生产版本**

   ```
   # 打包应用
   npm run package
   
   # 生成安装包
   npm run make
   ```

## 项目结构

```
src/
├── assets/          # 静态资源
│   └── images/      # 图片资源
├── components/      # 组件
│   ├── ConversationList.vue  # 对话列表
│   ├── MessageInput.vue      # 消息输入
│   ├── MessageList.vue       # 消息列表
│   └── ProvideSelect.vue     # 模型选择
├── store/           # 状态管理
│   ├── conversation.ts  # 对话状态
│   ├── message.ts       # 消息状态
│   └── setting.ts       # 设置状态
├── views/           # 页面
│   ├── Conversation.vue  # 对话页面
│   ├── Home.vue          # 首页
│   └── Setting.vue       # 设置页面
├── App.vue          # 主应用组件
├── db.ts            # 数据库配置
├── main.ts          # Electron 主进程
├── preload.ts       # 预加载脚本
├── types.ts         # 类型定义
└── helper.ts        # 辅助函数
```

## 配置说明

### API 配置

在 `.env` 文件中配置 API 密钥：

```
# OpenAI API 密钥
OPENAI_API_KEY=your_api_key

# 百度千帆 API 配置
QIANFAN_API_KEY=your_api_key
QIANFAN_SECRET_KEY=your_secret_key
```

### 打包配置

在 `forge.config.ts` 中配置打包选项：

- 应用名称
- 版本号
- 打包平台
- 镜像源设置

## 使用指南

### 创建新对话

1. 在首页选择 AI 模型
2. 输入您的问题并发送
3. 等待 AI 响应

### 上传图片

1. 点击消息输入框左侧的图片图标
2. 选择要上传的图片
3. 图片会自动添加到消息中

### 切换夜间模式

1. 点击左侧菜单栏的 "Settings" 按钮
2. 在设置页面中切换 "夜间模式" 开关
3. 应用会立即切换到对应的主题

### 调整字体大小

1. 在设置页面中使用字体大小滑块
2. 或点击 "+" 和 "-" 按钮调整
3. 字体大小会实时更新

## 技术实现

### 数据流

1. 用户输入 → 前端组件 → Electron IPC → 主进程
2. 主进程调用 AI API → 流式响应 → 前端渲染

### 图片处理

1. 图片上传 → 保存到用户目录 → 转换为 base64 → 显示
2. 支持本地图片路径和 ArrayBuffer 两种方式

### 状态管理

使用 Pinia 管理应用状态：

- conversation store：管理对话列表
- message store：管理消息内容
- setting store：管理用户设置

## 已知限制

- 百度大模型需要充值才能使用
- 图片处理功能仅支持本地文件
- 部分功能需要网络连接

## 贡献

欢迎提交 Issue 和 Pull Request 来改进这个项目！

## 联系

- 作者：Whenever-RvQ
- 邮箱：[207791468@qq.com](mailto:207791468@qq.com)

------

**享受与 AI 的智能对话体验！** 🤖💬
