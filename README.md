# Adyan UI Design System Repository

本仓库托管了 **Adyan (阿丹健康)** 的核心 UI 视觉规范与设计资产配置。

## 📁 目录结构

*   `DESIGN_SYSTEM.md`: **核心视觉规范文档**。包含色彩、排版、组件等详细定义。设计团队和开发团队应以此为准。
*   `tailwind.config.js`: **工程化配置文件**。基于 Tailwind CSS 的配置预设，直接复刻了规范中的 Token。

## 🚀 如何使用

### 对于开发人员 (Developers)

1.  **参考配置**: 将 `tailwind.config.js` 中的 `theme.extend` 部分复制到你的项目配置中。
2.  **查阅规范**: 在开发组件时，对照 `DESIGN_SYSTEM.md` 确认颜色变量（如 `bg-brand-50`）和圆角大小（如 `rounded-card-lg`）。

### 对于设计师 (Designers)

1.  请确保 Figma/Sketch 库中的 Styles 与 `DESIGN_SYSTEM.md` 中的 Token 命名保持一致。
2.  核心关键词：**Blue Gradient (蓝渐变)**, **Soft Shadow (柔光阴影)**, **Large Radius (大圆角)**。

## 📦 提交与贡献

本规范由 UI 设计团队维护。任何对核心 Token (如品牌色) 的修改，都需要经过评审并同步更新文档和代码配置。
