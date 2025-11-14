# UI 实施计划

## ✅ 已完成

### 1. 设计系统基础
- ✅ 创建颜色系统（支持浅色/深色主题）
- ✅ 创建字体系统
- ✅ 创建间距系统
- ✅ 创建圆角系统
- ✅ 创建阴影系统

### 2. 动画系统
- ✅ 淡入淡出动画
- ✅ 滑动动画（上下左右）
- ✅ 弹跳动画
- ✅ 按钮点击动画
- ✅ 成功脉冲动画
- ✅ 摇晃提示动画
- ✅ 旋转加载动画
- ✅ 进度环动画
- ✅ 五彩纸屑动画
- ✅ 星星闪烁动画

### 3. 国际化系统
- ✅ 中文翻译（zh-CN）
- ✅ 英文翻译（en-US）
- ✅ 日语翻译（ja-JP）
- ✅ 国际化工具函数
- ✅ useI18n Hook

### 4. 主题系统
- ✅ 浅色主题配置
- ✅ 深色主题配置
- ✅ useTheme Hook
- ✅ CSS 变量支持

---

## 📋 待实施任务

### Phase 1: 更新现有页面使用新系统（优先级：高）

#### 1.1 更新欢迎页
- [ ] 使用国际化文本
- [ ] 应用主题色
- [ ] 添加进入动画
- [ ] 优化按钮样式

#### 1.2 更新首页
- [ ] 使用国际化文本
- [ ] 应用主题色
- [ ] 添加卡片动画（逐项滑入）
- [ ] 优化进度环样式
- [ ] 添加完成任务动画

#### 1.3 更新饮食记录页
- [ ] 使用国际化文本
- [ ] 应用主题色
- [ ] 添加标签选择动画
- [ ] 优化表单样式

#### 1.4 更新运动页面
- [ ] 使用国际化文本
- [ ] 应用主题色
- [ ] 添加计时器动画
- [ ] 优化卡片选择样式

#### 1.5 更新清洁任务页
- [ ] 使用国际化文本
- [ ] 应用主题色
- [ ] 添加勾选动画
- [ ] 优化列表样式

#### 1.6 更新记录中心页
- [ ] 使用国际化文本
- [ ] 应用主题色
- [ ] 添加列表动画
- [ ] 优化卡片样式

#### 1.7 更新周计划页
- [ ] 使用国际化文本
- [ ] 应用主题色
- [ ] 添加进度条动画
- [ ] 优化列表样式

#### 1.8 更新我的页面
- [ ] 使用国际化文本
- [ ] 应用主题色
- [ ] 添加主题切换组件
- [ ] 添加语言切换组件
- [ ] 优化表单样式

---

### Phase 2: 创建通用组件（优先级：高）

#### 2.1 Button 组件
```typescript
<Button 
  type="primary" 
  size="medium" 
  icon="check"
  animation="press"
  onClick={handleClick}
>
  保存
</Button>
```

#### 2.2 Card 组件
```typescript
<Card 
  title="今日作息"
  animation="slideUp"
  delay={200}
>
  {content}
</Card>
```

#### 2.3 ProgressRing 组件
```typescript
<ProgressRing 
  progress={45}
  size={120}
  color="var(--color-secondary)"
  animated
/>
```

#### 2.4 Celebration 组件
```typescript
<Celebration 
  show={showCelebration}
  type="confetti"
  onComplete={() => setShowCelebration(false)}
/>
```

#### 2.5 LanguageSwitcher 组件
```typescript
<LanguageSwitcher />
```

#### 2.6 ThemeToggle 组件
```typescript
<ThemeToggle />
```

---

### Phase 3: 优化图标（优先级：中）

#### 3.1 TabBar 图标
- [ ] 设计/采购高质量图标
- [ ] 支持主题色
- [ ] 添加 hover 动画
- [ ] 优化尺寸和间距

#### 3.2 功能图标
- [ ] 统一图标风格
- [ ] 支持主题色
- [ ] 添加动画效果

---

### Phase 4: 高级动画（优先级：中）

#### 4.1 页面转场
- [ ] 实现页面进入动画
- [ ] 实现页面退出动画
- [ ] 优化转场流畅度

#### 4.2 交互反馈
- [ ] 按钮点击反馈
- [ ] 列表项点击反馈
- [ ] 表单输入反馈

#### 4.3 庆祝动画
- [ ] 完成任务时的五彩纸屑
- [ ] 达成目标时的星星闪烁
- [ ] 连续打卡的火焰效果

---

### Phase 5: 性能优化（优先级：低）

#### 5.1 动画性能
- [ ] 使用 transform 代替 position
- [ ] 使用 will-change 优化
- [ ] 减少重绘和回流

#### 5.2 主题切换
- [ ] 优化切换动画
- [ ] 减少闪烁
- [ ] 缓存主题设置

#### 5.3 国际化
- [ ] 懒加载翻译文件
- [ ] 缓存翻译结果

---

## 🎯 本周目标（建议）

### Day 1-2: 基础集成
- [x] 创建设计系统文件
- [x] 创建动画系统
- [x] 创建国际化系统
- [x] 创建主题系统
- [ ] 更新 app.scss 引入新样式
- [ ] 测试主题切换
- [ ] 测试语言切换

### Day 3-4: 页面更新
- [ ] 更新欢迎页
- [ ] 更新首页
- [ ] 更新饮食记录页
- [ ] 更新运动页面

### Day 5-6: 组件开发
- [ ] 创建 Button 组件
- [ ] 创建 Card 组件
- [ ] 创建 ProgressRing 组件
- [ ] 创建 LanguageSwitcher 组件
- [ ] 创建 ThemeToggle 组件

### Day 7: 测试和优化
- [ ] 测试所有页面
- [ ] 测试主题切换
- [ ] 测试语言切换
- [ ] 测试动画效果
- [ ] 修复 bug
- [ ] 性能优化

---

## 📝 使用示例

### 1. 在页面中使用国际化
```typescript
import { useI18n } from '@/hooks/useI18n';

export default function MyPage() {
  const { t } = useI18n();

  return (
    <View>
      <Text>{t('home.completion')}</Text>
      <Button>{t('common.save')}</Button>
    </View>
  );
}
```

### 2. 在页面中使用主题
```typescript
import { useTheme } from '@/hooks/useTheme';

export default function MyPage() {
  const { theme, toggleTheme, isDark } = useTheme();

  return (
    <View className={`page ${isDark ? 'dark' : 'light'}`}>
      <Button onClick={toggleTheme}>
        切换主题
      </Button>
    </View>
  );
}
```

### 3. 使用动画
```scss
.card {
  animation: slideUp 300ms ease-out;
  
  &:nth-child(1) { animation-delay: 0ms; }
  &:nth-child(2) { animation-delay: 100ms; }
  &:nth-child(3) { animation-delay: 200ms; }
}

.button {
  &:active {
    animation: buttonPress 150ms ease-out;
  }
}
```

### 4. 使用主题色
```scss
.card {
  background: var(--bg-card);
  color: var(--text-primary);
  border: 1px solid var(--border-color);
  box-shadow: var(--shadow-md);
}

.button-primary {
  background: var(--color-primary);
  color: var(--text-inverse);
}
```

---

## 🔍 测试清单

### 主题切换测试
- [ ] 浅色主题显示正常
- [ ] 深色主题显示正常
- [ ] 切换动画流畅
- [ ] 所有颜色正确应用
- [ ] 图标颜色正确

### 国际化测试
- [ ] 中文显示正常
- [ ] 英文显示正常
- [ ] 日语显示正常
- [ ] 切换语言即时生效
- [ ] 所有文本都已翻译

### 动画测试
- [ ] 页面进入动画流畅
- [ ] 按钮点击反馈明显
- [ ] 列表动画不卡顿
- [ ] 庆祝动画效果好
- [ ] 性能良好（60fps）

---

## 📚 参考资源

### 设计灵感
- Duolingo - 庆祝动画、进度反馈
- Headspace - 平滑过渡、舒缓动画
- Calm - 主题切换、渐变效果
- Apple Health - 数据可视化、卡片设计

### 技术文档
- [Taro 动画](https://taro-docs.jd.com/docs/apis/ui/animation/createAnimation)
- [CSS 动画](https://developer.mozilla.org/zh-CN/docs/Web/CSS/CSS_Animations)
- [CSS 变量](https://developer.mozilla.org/zh-CN/docs/Web/CSS/Using_CSS_custom_properties)

---

下一步：开始实施 Phase 1，更新现有页面！
