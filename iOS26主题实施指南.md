# iOS 26 主题系统实施指南

## 🎯 核心理念

iOS 26 的主题切换不是简单的改变边框颜色，而是：

1. **整个页面背景色改变**
2. **所有文字颜色改变**
3. **所有卡片背景改变**
4. **所有边框颜色改变**
5. **所有阴影深度改变**
6. **所有功能色亮度调整**

---

## 🎨 颜色对比表

### 页面背景
| 元素 | 浅色模式 | 深色模式 |
|------|---------|---------|
| 主背景 | #F8F9FB（云白） | #000000（纯黑） |
| 次级背景 | #FFFFFF（纯白） | #1C1C1E（石墨黑） |
| 卡片背景 | #FFFFFF（纯白） | #1C1C1E（石墨黑） |
| 浮层背景 | #FFFFFF（纯白） | #2C2C2E（更亮灰） |

### 文字颜色
| 元素 | 浅色模式 | 深色模式 |
|------|---------|---------|
| 主文字 | #1C1C1E（接近黑） | #FFFFFF（纯白） |
| 次要文字 | #8E8E93（中灰） | #98989D（中灰） |
| 辅助文字 | #C7C7CC（浅灰） | #48484A（深灰） |
| 占位文字 | #D1D1D6（很浅灰） | #3A3A3C（很深灰） |

### 功能色
| 元素 | 浅色模式 | 深色模式 |
|------|---------|---------|
| 主色（蓝） | #007AFF | #0A84FF（更亮） |
| 健康绿 | #34C759 | #32D74B（更亮） |
| 成功 | #0ABF53 | #30D158（更亮） |
| 警告 | #FF9F0A | #FF9F0A（相同） |
| 错误 | #FF3B30 | #FF453A（更亮） |

### 边框和分割线
| 元素 | 浅色模式 | 深色模式 |
|------|---------|---------|
| 主边框 | #E3E5E7 | #38383A |
| 分割线 | rgba(60,60,67,0.12) | rgba(84,84,88,0.6) |

### 阴影
| 元素 | 浅色模式 | 深色模式 |
|------|---------|---------|
| 小阴影 | rgba(0,0,0,0.06) | rgba(0,0,0,0.4) |
| 中阴影 | rgba(0,0,0,0.08) | rgba(0,0,0,0.5) |
| 大阴影 | rgba(0,0,0,0.10) | rgba(0,0,0,0.6) |

---

## 📝 正确的实施方式

### ❌ 错误示例
```scss
// 不要这样写！
.my-page {
  background: #F5F5F5;  // 硬编码颜色
  color: #333;          // 硬编码颜色
  
  &.dark {
    background: #1A202C;  // 手动写深色模式
    color: #F7FAFC;
  }
}
```

### ✅ 正确示例
```scss
// 应该这样写！
.my-page {
  background: var(--bg-primary);    // 使用 CSS 变量
  color: var(--text-primary);       // 自动适配主题
  
  .card {
    background: var(--bg-card);     // 卡片背景
    box-shadow: var(--shadow-md);   // 阴影也会自动适配
  }
  
  .text-secondary {
    color: var(--text-secondary);   // 次要文字
  }
}

// 不需要写 .dark 样式！
// CSS 变量会自动切换！
```

---

## 🔧 实施步骤

### 步骤 1: 添加 data-theme 属性

```tsx
// 在每个页面的根元素添加
<View className={`page-name theme-${theme}`} data-theme={theme}>
  {/* 页面内容 */}
</View>
```

### 步骤 2: 替换所有硬编码颜色

**查找并替换：**

```scss
// 背景色
background: #FFFFFF → background: var(--bg-card)
background: #F5F5F5 → background: var(--bg-primary)
background: #F8F9FB → background: var(--bg-primary)

// 文字色
color: #333 → color: var(--text-primary)
color: #666 → color: var(--text-secondary)
color: #999 → color: var(--text-tertiary)

// 边框色
border: 1px solid #E0E0E0 → border: 1px solid var(--border-color)

// 阴影
box-shadow: 0 2px 8px rgba(0,0,0,0.1) → box-shadow: var(--shadow-sm)
```

### 步骤 3: 测试主题切换

1. 进入"我的"页面
2. 打开深色模式开关
3. 检查所有元素是否正确变色：
   - ✅ 页面背景变黑
   - ✅ 卡片背景变深灰
   - ✅ 文字变白
   - ✅ 边框变深
   - ✅ 阴影变深

---

## 🎨 常见场景示例

### 场景 1: 页面布局
```scss
.page {
  background: var(--bg-primary);  // 主背景
  color: var(--text-primary);     // 主文字
  min-height: 100vh;
}
```

### 场景 2: 卡片组件
```scss
.card {
  background: var(--bg-card);     // 卡片背景
  border-radius: 28rpx;
  box-shadow: var(--shadow-sm);   // 阴影
  padding: 32rpx;
  
  .title {
    color: var(--text-primary);   // 标题
    font-size: 36rpx;
    font-weight: 600;
  }
  
  .description {
    color: var(--text-secondary); // 描述
    font-size: 28rpx;
  }
}
```

### 场景 3: 列表项
```scss
.list-item {
  background: var(--bg-card);
  padding: 24rpx 32rpx;
  border-bottom: 1rpx solid var(--divider);
  
  &:active {
    background: var(--active-overlay);
  }
  
  .label {
    color: var(--text-primary);
  }
  
  .value {
    color: var(--text-secondary);
  }
}
```

### 场景 4: 按钮
```scss
.button-primary {
  background: var(--color-primary);
  color: var(--text-inverse);
  border-radius: 24rpx;
  padding: 24rpx 48rpx;
  box-shadow: var(--shadow-md);
  
  &:active {
    opacity: 0.8;
  }
}

.button-secondary {
  background: var(--bg-elevated);
  color: var(--text-primary);
  border: 1rpx solid var(--border-color);
  
  &:active {
    background: var(--active-overlay);
  }
}
```

### 场景 5: 输入框
```scss
.input {
  background: var(--bg-elevated);
  color: var(--text-primary);
  border: 1rpx solid var(--border-color);
  border-radius: 20rpx;
  padding: 24rpx 32rpx;
  
  &::placeholder {
    color: var(--text-quaternary);
  }
  
  &:focus {
    border-color: var(--color-primary);
    box-shadow: 0 0 0 4rpx var(--selected-bg);
  }
}
```

---

## 🔍 检查清单

### 页面级别
- [ ] 添加 `data-theme={theme}` 属性
- [ ] 页面背景使用 `var(--bg-primary)`
- [ ] 主文字使用 `var(--text-primary)`

### 组件级别
- [ ] 卡片背景使用 `var(--bg-card)`
- [ ] 边框使用 `var(--border-color)`
- [ ] 阴影使用 `var(--shadow-*)`
- [ ] 分割线使用 `var(--divider)`

### 文字级别
- [ ] 标题使用 `var(--text-primary)`
- [ ] 描述使用 `var(--text-secondary)`
- [ ] 提示使用 `var(--text-tertiary)`
- [ ] 占位使用 `var(--text-quaternary)`

### 交互级别
- [ ] 点击反馈使用 `var(--active-overlay)`
- [ ] 悬停效果使用 `var(--hover-overlay)`
- [ ] 选中状态使用 `var(--selected-bg)`

---

## 🎬 动画效果

主题切换时，所有颜色会平滑过渡：

```scss
* {
  transition: background-color 200ms cubic-bezier(0.4, 0, 0.2, 1),
              color 200ms cubic-bezier(0.4, 0, 0.2, 1),
              border-color 200ms cubic-bezier(0.4, 0, 0.2, 1),
              box-shadow 200ms cubic-bezier(0.4, 0, 0.2, 1);
}
```

---

## 📱 实际效果

### 浅色模式
- 页面背景：云白色 #F8F9FB
- 卡片背景：纯白色 #FFFFFF
- 主文字：接近黑色 #1C1C1E
- 次要文字：中灰色 #8E8E93
- 阴影：浅色 rgba(0,0,0,0.06)

### 深色模式
- 页面背景：纯黑色 #000000
- 卡片背景：石墨黑 #1C1C1E
- 主文字：纯白色 #FFFFFF
- 次要文字：中灰色 #98989D
- 阴影：深色 rgba(0,0,0,0.4)

---

## 🎯 关键要点

1. **永远使用 CSS 变量**，不要硬编码颜色
2. **添加 data-theme 属性**到页面根元素
3. **测试两种模式**，确保都正常显示
4. **注意对比度**，确保文字可读
5. **统一阴影**，使用预定义的阴影变量

---

## 🚀 开始实施

现在你可以：

1. 打开任意页面的 SCSS 文件
2. 查找所有硬编码的颜色值
3. 替换为对应的 CSS 变量
4. 添加 `data-theme={theme}` 属性
5. 测试主题切换效果

记住：**整个页面的颜色都应该改变，不只是边框！**

祝你实施顺利！🎉
