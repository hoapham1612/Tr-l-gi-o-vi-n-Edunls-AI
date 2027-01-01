import fs from 'fs';
import path from 'path';

const searchTerms = [
  'Kiểm thử 34MB',
  'Test34MB',
  '34.00 MB',
  '120 trang',
  'Bền vững 100%',
  'Tiêu đề bài học cốt lõi',
  'Tranh ảnh minh họa hoạt động',
  'Hệ thống câu hỏi và bài tập rèn luyện',
  'Văn bản nguyên văn trang SGK',
  'Nội dung bài học chuẩn trang in',
];

function walkDir(dir: string, fileList: string[] = []) {
  const files = fs.readdirSync(dir);
  files.forEach((file) => {
    const filePath = path.join(dir, file);
    if (file === 'node_modules' || file === '.git' || file === 'dist' || file === 'build') return;
    const stat = fs.statSync(filePath);
    if (stat.isDirectory()) {
      walkDir(filePath, fileList);
    } else if (file.endsWith('.ts') || file.endsWith('.tsx') || file.endsWith('.js') || file.endsWith('.json')) {
      fileList.push(filePath);
    }
  });
  return fileList;
}

const allFiles = walkDir(process.cwd());
console.log(`=== SEARCHING ACROSS ${allFiles.length} SOURCE FILES ===\n`);

const matches: { term: string; file: string; line: number; text: string }[] = [];

allFiles.forEach((file) => {
  const content = fs.readFileSync(file, 'utf-8');
  const lines = content.split('\n');
  lines.forEach((line, idx) => {
    searchTerms.forEach((term) => {
      if (line.includes(term)) {
        matches.push({
          term,
          file: path.relative(process.cwd(), file),
          line: idx + 1,
          text: line.trim(),
        });
      }
    });
  });
});

console.log(`FOUND ${matches.length} MATCHES:\n`);
matches.forEach((m, i) => {
  console.log(`${i + 1}. [Term: "${m.term}"] in ${m.file} (Line ${m.line})`);
  console.log(`   Line content: ${m.text}\n`);
});
