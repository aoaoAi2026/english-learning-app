const { grade1Content, grade2Content, grade3Content, grade4Content, grade5Content, grade6Content } = require('./src/features/magic-house/data/dailyContent');

console.log('=== 每日学习内容数量统计 ===');
console.log('Grade 1:', grade1Content.length, 'days');
console.log('Grade 2:', grade2Content.length, 'days');
console.log('Grade 3:', grade3Content.length, 'days');
console.log('Grade 4:', grade4Content.length, 'days');
console.log('Grade 5:', grade5Content.length, 'days');
console.log('Grade 6:', grade6Content.length, 'days');

const total = grade1Content.length + grade2Content.length + grade3Content.length + grade4Content.length + grade5Content.length + grade6Content.length;
console.log('=== 总计 ===');
console.log('Total:', total, 'days');

// 检查每一天是否都有内容
const checkAllDays = (content, grade) => {
  for (let i = 0; i < content.length; i++) {
    const day = content[i];
    if (!day.title || !day.description) {
      console.log(`❌ Grade ${grade} Day ${day.day}: 缺少标题或描述`);
      return false;
    }
  }
  console.log(`✅ Grade ${grade}: 所有天数内容完整`);
  return true;
};

checkAllDays(grade1Content, 1);
checkAllDays(grade2Content, 2);
checkAllDays(grade3Content, 3);
checkAllDays(grade4Content, 4);
checkAllDays(grade5Content, 5);
checkAllDays(grade6Content, 6);