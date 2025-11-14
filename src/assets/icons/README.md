# TabBar 图标说明

## 图标列表

需要以下 8 个 PNG 图标文件（建议尺寸 81x81 像素）：

1. `home.png` - 首页图标（普通状态）
2. `home-active.png` - 首页图标（激活状态）
3. `record.png` - 记录图标（普通状态）
4. `record-active.png` - 记录图标（激活状态）
5. `plan.png` - 周计划图标（普通状态）
6. `plan-active.png` - 周计划图标（激活状态）
7. `profile.png` - 我的图标（普通状态）
8. `profile-active.png` - 我的图标（激活状态）

## 生成方法

### 方法 1: 使用 HTML 生成器（推荐）

1. 在浏览器中打开 `generate-icons.html`
2. 点击每个图标下方的"下载"按钮
3. 将下载的 PNG 文件保存到当前目录

### 方法 2: 从 SVG 转换

已提供 SVG 源文件，可以使用以下工具转换：

**在线工具：**
- https://cloudconvert.com/svg-to-png
- https://svgtopng.com/

**命令行工具：**
```bash
# 安装 sharp-cli
npm install -g sharp-cli

# 转换图标（81x81 像素）
sharp -i home.svg -o home.png resize 81 81
sharp -i home-active.svg -o home-active.png resize 81 81
sharp -i record.svg -o record.png resize 81 81
sharp -i record-active.svg -o record-active.png resize 81 81
sharp -i plan.svg -o plan.png resize 81 81
sharp -i plan-active.svg -o plan-active.png resize 81 81
sharp -i profile.svg -o profile.png resize 81 81
sharp -i profile-active.svg -o profile-active.png resize 81 81
```

### 方法 3: 使用设计工具

使用 Figma、Sketch、Photoshop 等工具：
1. 打开 SVG 文件
2. 导出为 PNG 格式
3. 设置尺寸为 81x81 像素（@3x）或 27x27 像素（@1x）

## 图标设计说明

- **普通状态**: 使用灰色 (#999999)
- **激活状态**: 使用蓝色 (#1890ff)
- **线条粗细**: 3px
- **风格**: 线性图标，简洁现代

## 临时方案

如果暂时没有 PNG 图标，可以：
1. 在 `app.config.ts` 中注释掉 `iconPath` 和 `selectedIconPath`
2. 只使用文字标签（text）
3. 后续补充图标文件
