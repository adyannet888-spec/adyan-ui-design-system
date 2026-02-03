# Adyan UI Design System

> **Version**: 1.0.0
> **Design Language**: Modern Health Tech (Trust, Soft, Premium)

这份文档定义了 **Adyan (阿丹健康)** 产品的核心视觉规范。它旨在建立一套统一的设计语言，确保跨平台（iOS, Android, Web）的用户体验一致性。

## 1. 核心设计理念 (Core Principles)

*   **信任 (Trust)**: 以纯净的蓝色为主调，传递医疗行业的专业与安全感。
*   **亲和 (Approachable)**: 使用大圆角 (Large Radius) 和柔和的渐变，消除医疗产品的冰冷感。
*   **层级 (Depth)**: 通过弥散阴影 (Soft Shadows) 和玻璃拟态 (Glassmorphism) 构建清晰的信息层级。

---

## 2. Design Tokens (设计变量)

### 🎨 色彩系统 (Color Palette)

我们不使用单一颜色，而是使用一套完整的色阶。

#### Brand Colors (品牌色)

| Token | Value | Usage |
| :--- | :--- | :--- |
| `brand-50` | `#F0F9FF` | 极淡背景，用于大面积铺底 |
| `brand-100` | `#E0F2FE` | 浅色容器背景，渐变起始色 |
| `brand-200` | `#BAE6FD` | 激活状态的浅色背景 |
| `brand-500` | `#3B82F6` | **Primary Main**。按钮、图标、关键交互点 |
| `brand-600` | `#2563EB` | 悬停状态 (Hover)，深色强调文字 |

#### Neutral Colors (中性色)

用于文本、边框和普通背景，保持内容的阅读舒适度。

| Token | Value | Usage |
| :--- | :--- | :--- |
| `slate-900` | `#0F172A` | 主要标题 (H1, H2) |
| `slate-700` | `#334155` | 正文 (Body) |
| `slate-500` | `#64748B` | 次要信息 (Caption, Hints) |
| `slate-300` | `#CBD5E1` | 禁用状态，线条 |
| `white` | `#FFFFFF` | 卡片背景，纯白文本 |

#### Functional Colors (功能色)

| Token | Value | Usage |
| :--- | :--- | :--- |
| `vip-gold` | `#F59E0B` | VIP 会员标识，皇冠图标 |
| `success` | `#10B981` | 支付成功，状态正常 |
| `warning` | `#F59E0B` | 提醒，待支付 |
| `danger` | `#EF4444` | 错误，删除操作 |

#### Gradients (渐变)

*   **Page Background**: `linear-gradient(180deg, #E0F2FE 0%, #EFF6FF 100%)`
*   **Primary Button**: `linear-gradient(135deg, #60A5FA 0%, #3B82F6 100%)`

---

### 📐 形状与间距 (Shape & Spacing)

#### Corner Radius (圆角)

采用 **大圆角** 风格，增强亲和力。

| Token | Value | Usage |
| :--- | :--- | :--- |
| `radius-sm` | `8px` | 内嵌元素，小标签 |
| `radius-md` | `12px` | 普通卡片，弹窗 |
| `radius-lg` | `16px` | **标准卡片** (如“专家问诊”卡片) |
| `radius-xl` | `24px` | **容器级卡片** (如“健康服务”大容器) |
| `radius-full` | `9999px` | 按钮，胶囊标签 |

#### Spacing System (间距)

遵循 **4px 网格系统**。

*   **Base Unit**: 4px
*   **Scale**: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64px

---

### 🌑 阴影与深度 (Shadows & Depth)

摒弃纯黑阴影，使用 **带色阴影 (Colored Shadows)** 增加通透感。

| Token | Value | CSS Example |
| :--- | :--- | :--- |
| `shadow-sm` | `0 2px 4px rgba(59, 130, 246, 0.05)` | 微弱浮起 |
| `shadow-md` | `0 10px 30px -10px rgba(59, 130, 246, 0.15)` | **标准卡片悬浮** (蓝色弥散光) |
| `shadow-lg` | `0 20px 40px -10px rgba(59, 130, 246, 0.2)` | 弹窗，重要层级 |
| `shadow-glow` | `0 0 15px rgba(59, 130, 246, 0.5)` | 激活/高亮状态发光 |

---

## 3. Typography (字体排印)

### Font Family
*   **iOS**: PingFang SC
*   **Android**: HarmonyOS Sans / Noto Sans SC
*   **Fallback**: sans-serif

### Type Scale

| Role | Size | Weight | Color | Line Height |
| :--- | :--- | :--- | :--- | :--- |
| **Display** | 24px | Bold (700) | Brand-600 / Slate-900 | 1.2 |
| **Heading** | 18px | Bold (700) | Slate-900 | 1.4 |
| **Subheading**| 16px | Medium (500)| Slate-900 | 1.5 |
| **Body** | 14px | Regular (400)| Slate-700 | 1.6 |
| **Caption** | 12px | Regular (400)| Slate-500 | 1.5 |

---

## 4. UI Components (组件规范)

### Cards (卡片)
*   背景色：`#FFFFFF`
*   圆角：`16px` 或 `24px`
*   阴影：`shadow-md` (Blue tint)
*   **特殊处理**: 卡片顶部可以与其他形状（如 Tab）结合，形成非标准外轮廓。

### Icons (图标)
*   **3D Icons**: 用于核心功能入口（如金刚区）。
    *   风格：Clay (黏土) 或 Frosted Glass (磨砂玻璃)。
    *   光源：统一左上角。
    *   底座：每个 3D 图标建议搭配一个浅蓝色半透明底座。
*   **System Icons**: 用于导航栏和次要功能。
    *   风格：24px 线性图标 (Stroke 1.5px/2px)。

### Buttons (按钮)
*   **Primary**: 渐变蓝背景 + 白色文字 + `radius-full` + `shadow-glow` (Hover时)。
*   **Ghost**: 透明背景 + 品牌色文字。
