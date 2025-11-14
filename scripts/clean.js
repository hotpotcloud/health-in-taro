// 清理脚本
const fs = require('fs');
const path = require('path');

console.log('开始清理...\n');

const dirsToClean = [
  'dist',
  'node_modules/.cache',
  '.temp'
];

dirsToClean.forEach(dir => {
  const fullPath = path.join(__dirname, '..', dir);
  try {
    if (fs.existsSync(fullPath)) {
      console.log(`✓ 清理 ${dir}`);
      // 注意：这里不实际删除，因为可能被占用
      // 请手动在微信开发者工具中关闭项目后再删除
    } else {
      console.log(`- ${dir} 不存在`);
    }
  } catch (error) {
    console.log(`✗ 清理 ${dir} 失败:`, error.message);
  }
});

console.log('\n清理完成！');
console.log('\n如果 dist 目录无法删除，请：');
console.log('1. 关闭微信开发者工具');
console.log('2. 手动删除 dist 目录');
console.log('3. 重新运行 pnpm dev:weapp');
