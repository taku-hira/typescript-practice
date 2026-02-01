// Hello, TypeScript!
console.info('Hello, TypeScript!');
console.info('TypeScript環境が正常に動作しています。');

// 簡単な関数の例
function greet(name: string): string {
  return `こんにちは、${name}さん！`;
}

const message = greet('TypeScript');
console.log(message);

// 現在の時刻を表示
const now = new Date();
console.log(`現在の時刻: ${now.toLocaleString('ja-JP')}`);
