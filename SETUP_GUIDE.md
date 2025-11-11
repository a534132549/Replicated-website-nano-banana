# GitHub 登录功能设置指南

## 已完成的工作

我已经成功为你的 Nano Banana 项目实现了完整的 GitHub 登录功能，使用 Supabase 作为认证服务。

### 新增的文件

1. **Supabase 客户端工具**:
   - `lib/supabase/client.ts` - 浏览器端客户端
   - `lib/supabase/server.ts` - 服务器端客户端
   - `lib/supabase/middleware.ts` - 会话刷新处理器

2. **认证 API 路由**:
   - `app/auth/login/route.ts` - GitHub 登录端点
   - `app/auth/callback/route.ts` - OAuth 回调处理器
   - `app/auth/logout/route.ts` - 登出端点
   - `app/auth/auth-code-error/page.tsx` - 认证错误页面

3. **UI 组件**:
   - `components/auth-button.tsx` - 登录按钮和用户菜单
   - `components/navigation-client.tsx` - 客户端导航组件
   - 更新了 `components/navigation.tsx` - 现在是服务器组件，获取用户数据

4. **中间件**:
   - `middleware.ts` - Next.js 中间件，自动刷新会话

5. **文档**:
   - `.env.example` - 环境变量模板
   - `README.md` - 完整的项目文档
   - 更新了 `CLAUDE.md` - 添加了认证架构说明

## 接下来你需要做的设置步骤

### 1. 创建 Supabase 项目

1. 访问 https://supabase.com
2. 注册或登录账号
3. 点击 "New Project"
4. 填写项目信息：
   - Project name: nano-banana (或其他名称)
   - Database Password: 设置一个强密码
   - Region: 选择离你最近的区域
5. 等待项目创建完成（约 2 分钟）

### 2. 获取 Supabase 凭证

1. 在 Supabase 项目仪表板，点击左侧的 "⚙️ Settings"
2. 点击 "API"
3. 复制以下信息：
   - **Project URL** (例如: `https://xxxxx.supabase.co`)
   - **anon/public key** (以 `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9` 开头)

### 3. 在 Supabase 中启用 GitHub Provider

1. 在 Supabase 项目仪表板，点击左侧的 "🔐 Authentication"
2. 点击 "Providers"
3. 找到 "GitHub" 并点击
4. 先记下 **Callback URL** (格式: `https://xxxxx.supabase.co/auth/v1/callback`)
   - ⚠️ 这个 URL 你稍后需要用到！

### 4. 创建 GitHub OAuth 应用

1. 访问 https://github.com/settings/applications/new
2. 填写表单：
   - **Application name**: `Nano Banana` (或你喜欢的名称)
   - **Homepage URL**:
     - 开发环境: `http://localhost:3000`
     - 生产环境: 你的部署 URL (例如: `https://your-app.vercel.app`)
   - **Application description**: (可选) `AI-powered image editor`
   - **Authorization callback URL**: 粘贴第 3 步记下的 Supabase Callback URL
3. 点击 "Register application"
4. 在新页面中：
   - 复制 **Client ID**
   - 点击 "Generate a new client secret"
   - 复制 **Client Secret** (⚠️ 只显示一次，请立即保存)

### 5. 在 Supabase 中配置 GitHub

1. 回到 Supabase 的 Authentication → Providers → GitHub 页面
2. 粘贴你的 GitHub **Client ID**
3. 粘贴你的 GitHub **Client Secret**
4. 点击 "Save"

### 6. 更新本地环境变量

编辑 `.env.local` 文件（如果不存在，复制 `.env.example`）：

```env
# OpenRouter API Key (你已有的)
OPENROUTER_API_KEY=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

# Supabase Configuration (新增)
NEXT_PUBLIC_SUPABASE_URL=你的_Supabase_项目_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY=你的_Supabase_anon_key
```

### 7. 测试登录功能

1. 启动开发服务器：
   ```bash
   npm run dev
   ```

2. 访问 http://localhost:3000

3. 点击导航栏右侧的 "Sign in with GitHub" 按钮

4. 你会被重定向到 GitHub 授权页面

5. 授权后，你会被重定向回应用，并看到你的用户头像

6. 点击头像可以看到用户菜单和登出选项

## 功能特性

✅ **服务器端认证**: 使用 Supabase SSR，安全可靠
✅ **自动会话刷新**: 中间件自动处理会话刷新
✅ **用户头像和信息**: 显示 GitHub 用户名和头像
✅ **响应式设计**: 支持桌面和移动设备
✅ **错误处理**: 友好的错误页面

## 架构说明

### 认证流程

1. 用户点击"Sign in with GitHub"
2. 调用 `/auth/login` API 路由
3. Supabase 生成 OAuth URL
4. 重定向到 GitHub 授权页面
5. 用户授权后，GitHub 重定向到 Supabase callback URL
6. Supabase 验证并重定向到 `/auth/callback`
7. 交换授权码为会话
8. 重定向回首页，用户已登录

### 服务器端 vs 客户端

- **Navigation** (server component): 在服务器获取用户数据
- **NavigationClient** (client component): 处理 UI 交互
- **AuthButton** (client component): 登录/登出按钮
- **Middleware**: 每次请求自动刷新会话

## 部署到生产环境

当你部署到 Vercel 或其他平台时：

1. 在部署平台添加环境变量（同 .env.local 中的变量）
2. 部署完成后，更新 GitHub OAuth App 的 Homepage URL 为你的生产 URL
3. Authorization callback URL 保持不变（仍然是 Supabase 的 URL）

## 常见问题

### Q: 登录后重定向到错误页面？
A: 检查你的 Supabase 和 GitHub OAuth 配置是否正确，特别是 callback URL。

### Q: 无法访问用户信息？
A: 确保在 Server Component 中使用 `lib/supabase/server.ts`，在 Client Component 中使用 `lib/supabase/client.ts`。

### Q: 会话过期怎么办？
A: 中间件会自动刷新会话，无需手动处理。

## 需要帮助？

如果遇到问题：
1. 检查浏览器控制台的错误信息
2. 检查终端的服务器日志
3. 确认所有环境变量都正确设置
4. 查看 Supabase 仪表板的 Logs 部分

---

设置完成后，你的应用将拥有完整的 GitHub 登录功能！🎉
