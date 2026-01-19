
import fs from 'fs';
import path from 'path';
import { parse } from 'csv-parse/sync';

const csvPath = path.resolve('data.csv');
const jsonPath = path.resolve('src', 'assets', 'questions.json');

// Ensure assets directory exists
const assetsDir = path.dirname(jsonPath);
if (!fs.existsSync(assetsDir)) {
  fs.mkdirSync(assetsDir, { recursive: true });
}

console.log(`Reading CSV from ${csvPath}...`);
const csvContent = fs.readFileSync(csvPath, 'utf8');

const records = parse(csvContent, {
  columns: false, // We'll handle columns by index to be safe
  skip_empty_lines: true,
  relax_column_count: true,
  from_line: 2 // Skip header
});

const questions = records.map((record, index) => {
  const typeMap = {
    '单选题': 'single',
    '多选题': 'multiple',
    '判断题': 'judge'
  };

  const rawType = record[0];
  const type = typeMap[rawType] || 'single';
  const questionText = record[1];
  const answer = record[2];
  const analysis = record[3];
  // 4: Difficulty, 5: Chapter - skipping
  
  let options = [];
  if (type === 'judge') {
    options = ['正确', '错误'];
  } else {
    // Options start from index 6
    for (let i = 6; i < record.length; i++) {
      if (record[i] && record[i].trim()) {
        options.push(record[i].trim());
      }
    }
  }

  return {
    id: index + 1,
    type,
    question: questionText,
    answer,
    analysis,
    options
  };
});

console.log(`Parsed ${questions.length} questions.`);
fs.writeFileSync(jsonPath, JSON.stringify(questions, null, 2));
console.log(`Saved to ${jsonPath}`);
