// SVG 转 PNG 脚本
// 由于微信小程序 tabBar 不支持 SVG，需要转换为 PNG
// 
// 使用方法：
// 1. 安装依赖: npm install sharp
// 2. 运行脚本: node scripts/svg-to-png.js
//
// 或者手动转换：
// 1. 在浏览器中打开 SVG 文件
// 2. 截图保存为 PNG（建议尺寸 81x81）
// 3. 保存到 src/assets/icons/ 目录

const fs = require('fs');
const path = require('path');

console.log('SVG 图标已创建在 src/assets/icons/ 目录');
console.log('\n由于微信小程序 tabBar 需要 PNG 格式，请按以下方式转换：');
console.log('\n方法1: 使用在线工具');
console.log('  访问 https://cloudconvert.com/svg-to-png');
console.log('  上传 SVG 文件并转换为 PNG（建议尺寸 81x81）');
console.log('\n方法2: 使用设计工具');
console.log('  使用 Figma/Sketch/Photoshop 打开 SVG 并导出为 PNG');
console.log('\n方法3: 使用命令行工具');
console.log('  npm install -g sharp-cli');
console.log('  sharp -i src/assets/icons/home.svg -o src/assets/icons/home.png resize 81 81');
console.log('\n需要转换的文件：');

const iconsDir = path.join(__dirname, '../src/assets/icons');
const files = fs.readdirSync(iconsDir).filter(f => f.endsWith('.svg'));

files.forEach(file => {
  console.log(`  - ${file} -> ${file.replace('.svg', '.png')}`);
});

console.log('\n提示：PNG 图标建议尺寸为 81x81 像素（@3x）');
