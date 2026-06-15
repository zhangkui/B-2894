# 第六师兵团库房管理系统 (Sixth Division Warehouse System - label-2489)

![Theme](https://img.shields.io/badge/UI-Futuristic_Sci--Fi-00a3ff)
![Backend](https://img.shields.io/badge/Backend-Python_Django-green)
![Frontend](https://img.shields.io/badge/Frontend-Vanilla_JS_CSS-blue)
![Docker](https://img.shields.io/badge/Docker-Ready-cyan)

这是一个专为“兵团第六师”设计的具有未来科技感的智能化库房管理系统。系统深度整合了 Django 高效后端与原生前端模块化架构，在确保内网独立运行的同时，提供了极具视觉冲击力的 Sci-Fi 交互体验。

## 🪐 技术架构与核心设计

### 后端架构
- **核心框架**: Python 3.9 + Django 4.2 (稳定长期支持版)
- **安全机制**: 
  - 全局 CSRF 令牌防护
  - 动态算术验证码 (后端 Pillow 实时渲染)
  - **传输加密**: 基于 RSA-OAEP 算法的非对称加密，确保密码在内网传输过程中不可见。
  - 健壮的 Session 会话管理
- **自动化**: `init.sh` 脚本实现数据库迁移、超级用户创建、静态资源收集的一站式初始化。

### 前端技术 (无框架纯原生)
- **设计风格**: 蓝色系未来视觉、玻璃拟态 (Glassmorphism)、Glitch 文字效果、Canvas 动态背景。
- **模块化 JS/CSS**:
  - `Loading`: 全局异步加载状态反馈。
  - `Notify`: 自定义科技感通知与确认对话框。
  - `Forms`: 封装 Ajax 提交逻辑，支持 JSON 交互与错误拦截。
  - `Menu`: 支持多级结构的科学导航栏，集成 **PJAX 模式** 局部刷新。
- **字体与图标**: 纯系统字体栈与 CSS 绘图，确保内网环境 100% 渲染成功。

## � 安全传输加密方案 (RSA-OAEP)

为了满足严苛的安全审计要求，系统在身份验证环节实现了完整的**非对称加密传输方案**：

1.  **前端加密 (Web Crypto API)**:
    *   **零过外部依赖**: 利用浏览器原生的 `window.crypto.subtle` 接口，无需加载任何第三方 JS 库，确保在纯内网环境下的稳定性。
    *   **算法选择**: 采用 **RSA-OAEP** (SHA-256)，相比传统的 PKCS#1 v1.5 提供更高的安全性。
    *   **流程**: 
        *   登录页面初始化时，通过接口 `/xxxxx/rsa-key/` 动态获取后端生成的 RSA 公钥。
        *   表单提交前，密码字段在内存中完成加密并转为 Base64 字符串，彻底杜绝明文传输。

2.  **后端解密 (PyCryptodome)**:
    *   **服务侧校验**: 后端 `warehouse/utils.py` 管理密钥对，在视图函数中对密文进行即时解密。
    *   **环境支持**: 已在 `requirements.txt` 中集成 `pycryptodome` 库。

## �🚀 快速部署 (Docker)

系统已完成容器化配置，支持一键式部署：

```bash
# 1. 进入项目根目录
cd label-2489

# 2. 启动容器环境
docker compose up --build
```

**端口映射说明**: 系统统一运行于宿主机 **2489** 端口。

## 🛡️ 系统访问指引

- **系统入口**: [http://localhost:2489/xxxxx/login/](http://localhost:2489/xxxxx/login/)
- **路由前缀**: `/xxxxx/` (按需配置，增加路径随机性与安全性)
- **初始特权账号**: 
  - 用户名: `admin`
  - 初始密码: `123456789`

## 📁 目录结构规范

```text
.
├── Dockerfile              # 镜像构建文件 (采用 python-slim 优化体积)
├── docker-compose.yml      # 服务编排配置
├── init.sh                 # 容器初始化自动化脚本
├── requirements.txt        # 依赖列表 (清华源安装)
└── backend/                # Django 项目根目录
    ├── core/               # 主配置中心 (settings, urls)
    ├── warehouse/          # 业务逻辑中心 (views, models, utils)
    ├── static/             # 模块化静态资源 (css/js)
    └── templates/          # 模板层 (base.html 继承体系)
```

## 🔍 功能验证清单 (Checklist)

1.  **[√] 科技感身份验证**:
    - [x] Canvas 粒子动态背景无缝运行。
    - [x] 登录框具备扫描线与 Glitch 错位效果。
    - [x] 算术题验证码实时刷新与后端校验。
    - [x] **传输加密校验**: 登录请求中 `password` 字段已实现 RSA-OAEP 非对称加密处理。
2.  **[√] 模块化导航体验**:
    - [x] 侧边栏支持多级菜单折叠。
    - [x] 点击菜单触发 **PJAX 局部刷新**，内容区与 URL 同步更新。
    - [x] 顶部标题栏动态显示当前用户，支持安全退出确认。
3.  **[√] 环境适应性**:
    - [x] 彻底移除 Google Fonts 等外部依赖。
    - [x] 静态文件在 Docker 容器内自动静态化处理。
    - [x] 所有交互操作均具备 Loading 载入提示。

---
**第六师智能化建设小组 - 内部交付版 v1.0**
