# iOS 26 设计规范实施文档

## 🎨 颜色系统完整对比

### 浅色模式（Light Mode）

```scss
// 背景层级
--bg-primary: #F8F9FB      // 云白 - 页面主背景
--bg-secondary: #FFFFFF    // 纯白 - 次级背景
--bg-card: #FFFFFF         // 卡片背景
--bg-elevated: #FFFFFF     // 浮层背景

// 文字层级
--text-primary: #1C1C1E    // 主文字（几乎黑色）
--text-secondary: #8E8E93  // 次要文字（中灰）
--text-tertiary: #C7C7CC   // 辅助文字（浅灰）
--text-quaternary: #D1D1D6 // 占位文字

// 功能色
--color-primary: #007AFF   // iOS 蓝
--color-secondary: #34C759 // 健康绿
--color-success: #0ABF53   // 成功
--color-warning: #FF9F0A   // 警告
--color-error: #FF3B30     // 错误

// 边框
--border-color: #E3E5E7    // 主边框
--divider: rgba(60, 60, 67, 0.12) // 分割线
```

### 深色模式（Dark Mode）

```scss
// 背景层级
--bg-primary: #000000      // 纯黑 - 页面主背景
--bg-secondary: #1C1C1E    // 石墨黑 - 次级背景
--bg-card: #1C1C1E         // 卡片背景
--bg-elevated: #2C2C2E     // 浮层背景（更亮）

// 文字层级
--text-primary: #FFFFFF    // 主文字（纯白）
--text-secondary: #98989D  // 次要文字（中灰）
--text-tertiary: #48484A   // 辅助文字（深灰）
--text-quaternary: #3A3A3C // 占位文字

// 功能色（深色模式更亮）
--color-primary: #0A84FF   // iOS 蓝（更亮）
--color-secondary: #32D74B // 健康绿（更亮）
--color-success: #30D158   // 成功
--color-warning: #FF9F0A   // 警告
--color-error: #FF453A     // 错误（更亮）

// 边框
--border-color: #38383A    // 主边框
--divider: rgba(84, 84, 88, 0.6) // 分割线
```

---

## 📐 布局规范

### 间距系统
```scss
$spacing-xs: 8rpx;    // 4px
$spacing-sm: 16rpx;   // 8px
$spacing-md: 32rpx;   // 16px
$spacing-lg: 48rpx;   // 24px
$spacing-xl: 64rpx;   // 32px
$spacing-2xl: 96rpx;  // 48px
```

### 圆角系统
```scss
$radius-sm: 16rpx;    // 8px  - 小元素
$radius-md: 24rpx;    // 12px - 按钮
$radius-lg: 28rpx;    // 14px - 卡片（iOS 26 标准）
$radius-xl: 40rpx;    // 20px - 大卡片
$radius-full: 9999rpx; // 完全圆形
```

### 阴影系统
```scss
// 浅色模式
--shadow-xs: 0 1rpx 2rpx rgba(0, 0, 0, 0.04);
--shadow-sm: 0 2rpx 8rpx rgba(0, 0, 0, 0.06);
--shadow-md: 0 4rpx 16rpx rgba(0, 0, 0, 0.08);
--shadow-lg: 0 8rpx 24rpx rgba(0, 0, 0, 0.10);

// 深色模式（更深）
--shadow-xs: 0 1rpx 2rpx rgba(0, 0, 0, 0.3);
--shadow-sm: 0 2rpx 8rpx rgba(0, 0, 0, 0.4);
--shadow-md: 0 4rpx 16rpx rgba(0, 0, 0, 0.5);
--shadow-lg: 0 8rpx 24rpx rgba(0, 0, 0, 0.6);
```

---

## 🎭 组件规范

### 1. 卡片（Card）
```scss
.ios-card {
  background: var(--bg-card);
  border-radius: 28rpx;  // iOS 26 标准
  box-shadow: var(--shadow-sm);
  overflow: hidden;
  
  // 深色模式自动适配
  // 浅色: 白色背景 + 浅阴影
  // 深色: 深灰背景 + 深阴影
}
```

### 2. 列表项（List Item）
```scss
.ios-list-item {
  background: var(--bg-card);
  padding: 24rpx 32rpx;
  min-height: 88rpx;
  
  // 点击反馈
  &:active {
    background: var(--active-overlay);
  }
  
  // 分割线
  &:not(:last-child)::after {
    content: '';
    position: absolute;
    left: 32rpx;
    right: 0;
    bottom: 0;
    height: 1rpx;
    background: var(--divider);
  }
}
```

### 3. 按钮（Button）
```scss
// 主按钮
.button-primary {
  background: var(--color-primary);
  color: var(--text-inverse);
  border-radius: 24rpx;
  padding: 24rpx 48rpx;
  font-weight: 600;
  
  &:active {
    opacity: 0.8;
  }
}

// 次要按钮
.button-secondary {
  background: var(--bg-elevated);
  color: var(--text-primary);
  border-radius: 24rpx;
  padding: 24rpx 48rpx;
  
  &:active {
    background: var(--active-overlay);
  }
}
```

### 4. 输入框（Input）
```scss
.ios-input {
  background: var(--bg-elevated);
  border-radius: 20rpx;
  padding: 24rpx 32rpx;
  color: var(--text-primary);
  font-size: 32rpx;
  
  &::placeholder {
    color: var(--text-quaternary);
  }
  
  &:focus {
    background: var(--bg-card);
    box-shadow: 0 0 0 4rpx var(--selected-bg);
  }
}
```

---

## 🎬 动画规范

### 时间曲线
```scss
// iOS 标准缓动
$ease-ios: cubic-bezier(0.4, 0, 0.2, 1);

// 快速交互
$duration-fast: 150ms;

// 标准交互
$duration-base: 200ms;

// 慢速交互
$duration-slow: 300ms;
```

### 常用动画
```scss
// 淡入淡出
transition: opacity 200ms $ease-ios;

// 滑动
transition: transform 200ms $ease-ios;

// 缩放
transition: transform 150ms $ease-ios;

// 颜色变化
transition: background-color 200ms $ease-ios,
            color 200ms $ease-ios;
```

---

## 📱 页面结构

### 标准页面布局
```tsx
<View className="page-container" data-theme={theme}>
  {/* 头部 */}
  <View className="page-header">
    <Text className="page-title">标题</Text>
  </View>
  
  {/* 内容区 */}
  <View className="page-content">
    {/* 卡片组 */}
    <View className="section">
      <Text className="section-title">分组标题</Text>
      <View className="ios-card">
        {/* 卡片内容 */}
      </View>
    </View>
  </View>
  
  {/* 底部安全区 */}
  <View className="safe-area-bottom"></View>
</View>
```

---

## 🎨 主题切换实现

### 1. 在组件中使用
```typescript
import { useTheme } from '@/hooks/useTheme';

const { theme } = useTheme();

<View className={`page theme-${theme}`} data-theme={theme}>
  {/* 内容 */}
</View>
```

### 2. 在样式中使用
```scss
.my-component {
  // 使用 CSS 变量，自动适配主题
  background: var(--bg-card);
  color: var(--text-primary);
  border: 1rpx solid var(--border-color);
  box-shadow: var(--shadow-md);
}

// 不需要写深色模式的特殊样式！
// CSS 变量会自动切换
```

### 3. 主题切换效果
```scss
// 所有元素都会平滑过渡
* {
  transition: background-color 200ms cubic-bezier(0.4, 0, 0.2, 1),
              color 200ms cubic-bezier(0.4, 0, 0.2, 1),
              border-color 200ms cubic-bezier(0.4, 0, 0.2, 1);
}
```

---

## 🌈 颜色使用指南

### 背景色使用
```scss
// 页面主背景
background: var(--bg-primary);

// 卡片背景
background: var(--bg-card);

// 浮层背景（如弹窗）
background: var(--bg-elevated);

// 次级背景（如输入框）
background: var(--bg-secondary);
```

### 文字色使用
```scss
// 主标题、重要文字
color: var(--text-primary);

// 次要文字、描述
color: var(--text-secondary);

// 辅助文字、提示
color: var(--text-tertiary);

// 占位文字
color: var(--text-quaternary);

// 反色文字（用于深色背景上）
color: var(--text-inverse);
```

### 功能色使用
```scss
// 主要操作、链接
color: var(--color-primary);

// 健康、成功、完成
color: var(--color-secondary);

// 成功状态
color: var(--color-success);

// 警告状态
color: var(--color-warning);

// 错误状态
color: var(--color-error);
```

---

## ✅ 检查清单

### 页面适配检查
- [ ] 使用 `var(--bg-primary)` 作为页面背景
- [ ] 使用 `var(--text-primary)` 作为主文字颜色
- [ ] 使用 `var(--bg-card)` 作为卡片背景
- [ ] 使用 `var(--border-color)` 作为边框颜色
- [ ] 使用 `var(--shadow-md)` 作为阴影
- [ ] 添加 `data-theme={theme}` 属性

### 交互反馈检查
- [ ] 按钮有点击反馈（opacity 或 background 变化）
- [ ] 列表项有点击反馈
- [ ] 输入框有焦点状态
- [ ] 开关使用 iOS 原生样式

### 动画检查
- [ ] 页面进入有动画
- [ ] 主题切换平滑过渡
- [ ] 交互有即时反馈
- [ ] 使用 iOS 标准缓动曲线

---

## 🎯 实施步骤

### Phase 1: 更新现有页面
1. 添加 `data-theme={theme}` 属性
2. 替换所有硬编码颜色为 CSS 变量
3. 测试浅色/深色模式切换

### Phase 2: 优化交互
1. 添加点击反馈
2. 优化动画效果
3. 统一圆角和间距

### Phase 3: 细节打磨
1. 调整阴影效果
2. 优化文字层级
3. 完善边界情况

---

## 📚 参考资源

- Apple Human Interface Guidelines
- iOS 设计规范
- SF Symbols 图标库

---

现在所有页面都应该使用这套完整的颜色系统！
