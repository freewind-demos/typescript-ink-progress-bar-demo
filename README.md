# ink-progress-bar Demo

## 简介

这个 Demo 演示 `ink-progress-bar` 的基础进度条。

## 快速开始

### 环境要求

- Node.js 20+
- pnpm 9+

### 安装

```bash
pnpm install
```

### 运行

```bash
pnpm start
```

## 概念讲解

### 第一部分：percent

```tsx
<ProgressBar percent={percent} />
```

`percent` 不是 `0-100`，而是 `0-1`。

### 第二部分：定时推进

```tsx
setPercent((currentPercent) => {
  if (currentPercent >= 1) {
    return 0.1
  }

  return Number((currentPercent + 0.1).toFixed(2))
})
```

这样就能持续看到动画效果。

## 完整讲解

这个包很老，但进度条模型很简单：你只要持续更新 `percent`，它就会重画。这个 Demo 用 `setInterval` 模拟任务推进，适合拿来验证“旧版 Ink 组件还能不能跑”。
