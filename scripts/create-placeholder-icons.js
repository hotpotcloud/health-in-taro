// 创建占位图标的脚本
// 这会创建简单的纯色方块作为临时图标
const fs = require('fs');
const path = require('path');

const iconsDir = path.join(__dirname, '../src/assets/icons');

// 创建简单的 1x1 像素 PNG（base64）
// 这是最小的有效 PNG 文件
const grayPixel = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==', 'base64');
const bluePixel = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+P+/HgAFhAJ/wlseKgAAAABJRU5ErkJggg==', 'base64');

const icons = [
  { name: 'home.png', data: grayPixel },
  { name: 'home-active.png', data: bluePixel },
  { name: 'record.png', data: grayPixel },
  { name: 'record-active.png', data: bluePixel },
  { name: 'plan.png', data: grayPixel },
  { name: 'plan-active.png', data: bluePixel },
  { name: 'profile.png', data: grayPixel },
  { name: 'profile-active.png', data: bluePixel }
];

console.log('创建占位图标...\n');

icons.forEach(icon => {
  const filePath = path.join(iconsDir, icon.name);
  fs.writeFileSync(filePath, icon.data);
  console.log(`✓ 创建 ${icon.name}`);
});

console.log('\n占位图标创建完成！');
console.log('这些是临时的 1x1 像素图标，建议后续替换为实际设计的图标。');
console.log('请参考 src/assets/icons/README.md 了解如何生成正式图标。');
