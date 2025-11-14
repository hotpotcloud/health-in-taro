# SoloLife UI 设计规划

## 🎨 设计系统

### 颜色系统

#### 主题色（可切换）

**浅色主题（默认）**
```scss
$primary: #4299E1;        // 薄荷绿（主按钮）
$secondary: #FCC367;      // 暖黄（进度/强调）
$success: #48BB78;        // 成功绿
$warning: #ED8936;        // 警告橙
$error: #F56565;          // 错误红
$bg-primary: #E8F4F8;     // 浅薄荷绿背景
$bg-secondary: #F5F5F5;   // 浅灰卡片
$text-primary: #333333;   // 深灰正文
$text-secondary: #999999; // 浅灰辅助
$border: #E2E8F0;         // 边框色
```

**深色主题**
```scss
$primary: #63B3ED;        // 亮薄荷绿
$secondary: #FBD38D;      // 亮暖黄
$success: #68D391;        // 亮绿
$warning: #F6AD55;        // 亮橙
$error: #FC8181;          // 亮红
$bg-primary: #1A202C;     // 深色背景
$bg-secondary: #2D3748;   // 深色卡片
$text-primary: #F7FAFC;   // 浅色正文
$text-secondary: #A0AEC0; // 浅灰辅助
$border: #4A5568;         // 深色边框
```

### 字体系统
```scss
$font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;

$font-size-xs: 24rpx;     // 12px 辅助文字
$font-size-sm: 28rpx;     // 14px 正文
$font-size-md: 32rpx;     // 16px 小标题
$font-size-lg: 36rpx;     // 18px 标题
$font-size-xl: 48rpx;     // 24px 大标题
$font-size-2xl: 64rpx;    // 32px 超大标题

$font-weight-normal: 400;
$font-weight-medium: 500;
$font-weight-bold: 600;
```

### 间距系统
```scss
$spacing-xs: 8rpx;        // 4px
$spacing-sm: 16rpx;       // 8px
$spacing-md: 32rpx;       // 16px
$spacing-lg: 48rpx;       // 24px
$spacing-xl: 64rpx;       // 32px
```

### 圆角系统
```scss
$radius-sm: 8rpx;         // 4px 小圆角
$radius-md: 16rpx;        // 8px 标准圆角
$radius-lg: 24rpx;        // 12px 大圆角
$radius-xl: 32rpx;        // 16px 超大圆角
$radius-full: 9999rpx;    // 完全圆形
```

### 阴影系统
```scss
$shadow-sm: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
$shadow-md: 0 4rpx 16rpx rgba(0, 0, 0, 0.08);
$shadow-lg: 0 8rpx 24rpx rgba(0, 0, 0, 0.12);
```

---

## 🎭 动画系统（参考多邻国）

### 1. 页面转场动画
```scss
// 淡入淡出
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

// 从下滑入
@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(40rpx);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

// 弹跳进入
@keyframes bounceIn {
  0% {
    opacity: 0;
    transform: scale(0.3);
  }
  50% {
    opacity: 1;
    transform: scale(1.05);
  }
  70% {
    transform: scale(0.9);
  }
  100% {
    transform: scale(1);
  }
}
```

### 2. 交互反馈动画
```scss
// 按钮点击
@keyframes buttonPress {
  0% { transform: scale(1); }
  50% { transform: scale(0.95); }
  100% { transform: scale(1); }
}

// 成功反馈
@keyframes successPulse {
  0% {
    transform: scale(1);
    box-shadow: 0 0 0 0 rgba(72, 187, 120, 0.7);
  }
  70% {
    transform: scale(1.05);
    box-shadow: 0 0 0 20rpx rgba(72, 187, 120, 0);
  }
  100% {
    transform: scale(1);
    box-shadow: 0 0 0 0 rgba(72, 187, 120, 0);
  }
}

// 摇晃提示
@keyframes shake {
  0%, 100% { transform: translateX(0); }
  10%, 30%, 50%, 70%, 90% { transform: translateX(-10rpx); }
  20%, 40%, 60%, 80% { transform: translateX(10rpx); }
}
```

### 3. 进度动画
```scss
// 进度环动画
@keyframes progressRing {
  from {
    stroke-dashoffset: 314; // 2 * PI * 50
  }
  to {
    stroke-dashoffset: calc(314 * (1 - var(--progress)));
  }
}

// 加载动画
@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
```

### 4. 庆祝动画（完成任务时）
```scss
// 五彩纸屑
@keyframes confetti {
  0% {
    transform: translateY(0) rotate(0deg);
    opacity: 1;
  }
  100% {
    transform: translateY(1000rpx) rotate(720deg);
    opacity: 0;
  }
}

// 星星闪烁
@keyframes starTwinkle {
  0%, 100% {
    transform: scale(0) rotate(0deg);
    opacity: 0;
  }
  50% {
    transform: scale(1) rotate(180deg);
    opacity: 1;
  }
}
```

---

## 🎯 图标设计系统

### 图标风格
- **风格**: 线性图标（2px 线宽）
- **尺寸**: 48x48px（@3x）
- **颜色**: 支持主题色切换
- **动画**: 支持 hover/active 状态

### 核心图标列表

#### TabBar 图标
1. **首页** - 房屋图标
2. **记录** - 日历图标
3. **周计划** - 清单图标
4. **我的** - 用户图标

#### 功能图标
1. **饮食** - 餐具图标
2. **运动** - 哑铃图标
3. **清洁** - 扫帚图标
4. **睡眠** - 月亮图标
5. **完成** - 对勾图标
6. **未完成** - 圆圈图标
7. **添加** - 加号图标
8. **编辑** - 铅笔图标
9. **删除** - 垃圾桶图标
10. **设置** - 齿轮图标

#### 表情图标（庆祝用）
- 🎉 庆祝
- ⭐ 星星
- 🔥 火焰
- 💪 加油
- ✨ 闪光

---

## 🌍 国际化实现

### 1. 完整的翻译文件

**src/i18n/zh-CN.ts**
```typescript
export default {
  common: {
    confirm: '确认',
    cancel: '取消',
    save: '保存',
    edit: '编辑',
    delete: '删除',
    add: '添加',
    back: '返回',
    loading: '加载中...',
    success: '成功',
    error: '错误',
  },
  app: {
    name: '独居生活助手',
    slogan: '让独居生活更有规律',
  },
  tabBar: {
    home: '首页',
    records: '记录',
    weekPlan: '周计划',
    profile: '我的',
  },
  home: {
    completion: '今日完成度',
    schedule: '今日作息',
    overview: '今日总览',
    recordDiet: '记录饮食',
    exerciseCheck: '运动打卡',
    cleanTask: '完成清洁',
    diet: '饮食',
    exercise: '运动',
    clean: '清洁',
    completed: '已完成',
    notCompleted: '未完成',
    recorded: '已记录',
  },
  // ... 更多翻译
};
```

### 2. 语言切换组件
```typescript
// src/components/LanguageSwitcher/index.tsx
import { View, Text } from '@tarojs/components';
import { useAppStore } from '@/store';
import './index.scss';

const languages = [
  { code: 'zh', label: '中文', flag: '🇨🇳' },
  { code: 'en', label: 'English', flag: '🇺🇸' },
  { code: 'ja', label: '日本語', flag: '🇯🇵' },
];

export default function LanguageSwitcher() {
  const { userConfig, setUserConfig } = useAppStore();
  const currentLang = userConfig?.language || 'zh';

  const handleChange = (code: string) => {
    setUserConfig({
      ...userConfig!,
      language: code as any,
    });
  };

  return (
    <View className="language-switcher">
      {languages.map(lang => (
        <View
          key={lang.code}
          className={`lang-item ${currentLang === lang.code ? 'active' : ''}`}
          onClick={() => handleChange(lang.code)}
        >
          <Text className="flag">{lang.flag}</Text>
          <Text className="label">{lang.label}</Text>
        </View>
      ))}
    </View>
  );
}
```

---

## 🎨 主题切换实现

### 1. 主题 Provider
```typescript
// src/theme/ThemeProvider.tsx
import React, { createContext, useContext, useEffect } from 'react';
import { useAppStore } from '@/store';

type Theme = 'light' | 'dark';

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { userConfig, setUserConfig } = useAppStore();
  const theme = userConfig?.theme || 'light';

  useEffect(() => {
    // 应用主题到根元素
    const root = document.documentElement;
    root.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setUserConfig({
      ...userConfig!,
      theme: newTheme,
    });
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
};
```

### 2. 主题样式变量
```scss
// src/styles/theme.scss
:root[data-theme='light'] {
  --color-primary: #4299E1;
  --color-secondary: #FCC367;
  --color-success: #48BB78;
  --color-warning: #ED8936;
  --color-error: #F56565;
  --bg-primary: #E8F4F8;
  --bg-secondary: #F5F5F5;
  --text-primary: #333333;
  --text-secondary: #999999;
  --border-color: #E2E8F0;
}

:root[data-theme='dark'] {
  --color-primary: #63B3ED;
  --color-secondary: #FBD38D;
  --color-success: #68D391;
  --color-warning: #F6AD55;
  --color-error: #FC8181;
  --bg-primary: #1A202C;
  --bg-secondary: #2D3748;
  --text-primary: #F7FAFC;
  --text-secondary: #A0AEC0;
  --border-color: #4A5568;
}

// 使用示例
.card {
  background: var(--bg-secondary);
  color: var(--text-primary);
  border: 1px solid var(--border-color);
}
```

---

## 📱 组件库设计

### 1. 按钮组件
```typescript
// src/components/Button/index.tsx
interface ButtonProps {
  type?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
  icon?: string;
  loading?: boolean;
  disabled?: boolean;
  animation?: 'press' | 'pulse' | 'none';
  onClick?: () => void;
  children: React.ReactNode;
}
```

### 2. 卡片组件
```typescript
// src/components/Card/index.tsx
interface CardProps {
  title?: string;
  subtitle?: string;
  icon?: string;
  animation?: 'slideUp' | 'fadeIn' | 'bounceIn';
  delay?: number;
  children: React.ReactNode;
}
```

### 3. 进度环组件
```typescript
// src/components/ProgressRing/index.tsx
interface ProgressRingProps {
  progress: number; // 0-100
  size?: number;
  strokeWidth?: number;
  color?: string;
  showLabel?: boolean;
  animated?: boolean;
}
```

### 4. 庆祝动画组件
```typescript
// src/components/Celebration/index.tsx
interface CelebrationProps {
  show: boolean;
  type?: 'confetti' | 'stars' | 'fireworks';
  duration?: number;
  onComplete?: () => void;
}
```

---

## 🎬 页面动画方案

### 首页动画序列
1. **进入动画**（0-800ms）
   - 0ms: 背景淡入
   - 100ms: Logo 从上滑入
   - 200ms: 进度环弹跳进入
   - 400ms: 作息列表逐项滑入（每项延迟 100ms）
   - 600ms: 功能按钮从下滑入

2. **完成任务动画**（点击完成时）
   - 0ms: 按钮缩放反馈
   - 100ms: 对勾图标弹跳
   - 200ms: 进度环更新动画
   - 300ms: 五彩纸屑效果（如果达到里程碑）

### 页面切换动画
```scss
// 页面进入
.page-enter {
  animation: slideUp 300ms ease-out;
}

// 页面退出
.page-exit {
  animation: fadeOut 200ms ease-in;
}
```

---

## 🎯 实施优先级

### Phase 1: 基础系统（1-2天）
- [ ] 创建设计系统文件（颜色、字体、间距）
- [ ] 实现主题切换功能
- [ ] 实现国际化系统
- [ ] 创建基础组件库

### Phase 2: 动画系统（2-3天）
- [ ] 实现页面转场动画
- [ ] 实现交互反馈动画
- [ ] 实现进度动画
- [ ] 实现庆祝动画

### Phase 3: 图标优化（1-2天）
- [ ] 设计/采购优质图标
- [ ] 实现图标动画
- [ ] 优化 TabBar 图标

### Phase 4: 页面重构（3-5天）
- [ ] 按 UI 文档重构首页
- [ ] 重构饮食记录页
- [ ] 重构运动页面
- [ ] 重构其他页面

---

## 📦 需要的依赖

```json
{
  "dependencies": {
    "classnames": "^2.3.2",           // 类名管理
    "react-spring": "^9.7.3",         // 动画库（如果 Taro 支持）
    "framer-motion": "^10.16.4"       // 备选动画库
  }
}
```

---

## 🎨 设计资源

### 推荐图标库
1. **Heroicons** - https://heroicons.com/
2. **Lucide** - https://lucide.dev/
3. **Phosphor Icons** - https://phosphoricons.com/
4. **Tabler Icons** - https://tabler-icons.io/

### 动画参考
1. **多邻国** - 庆祝动画、进度反馈
2. **Headspace** - 平滑过渡、舒缓动画
3. **Calm** - 主题切换、渐变效果

### 配色参考
1. **Coolors** - https://coolors.co/
2. **Adobe Color** - https://color.adobe.com/
3. **Material Design** - https://material.io/design/color

---

下一步我将开始实现这些功能！
