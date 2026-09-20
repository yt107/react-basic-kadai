import { useState } from 'react';

export function Calculator() {
  // ボタンの配置を表す配列（記述順に表示）
  const buttons = [
    '7', '8', '9', '/',
    '4', '5', '6', '*',
    '1', '2', '3', '-',
    '0', 'C', '=', '+'
  ];

  // 現在の表示値（display）を管理
  const [display, setDisplay] = useState(''); // 初期値は''

  // ボタンがクリックされたときにイベント処理を行う
  const handleClick = (value) => {
    if (value === 'C') {
      // クリアボタンが押された場合、displayを空にする
      setDisplay('');
    } else if (value === '=') {
      // イコールボタンが押された場合、計算結果を表示する
      calculate(display);
    } else {
      // エラー表示中の場合は新しい入力でリセット
      if (display === 'エラー') {
        setDisplay(value);
      } else {
        // それ以外のボタンが押された場合、displayに値を追加する
        setDisplay(display + value);
      }
    }
  };

  const calculate = (expression) => {
    // 「整数 演算子 整数」の形式のみ許可
    const validExpression = /^(\d+)([+\-*/])(\d+)$/;
    // 有効な式であるかチェック
    const match = expression.match(validExpression);
    if (!match) {
      setDisplay('エラー');
      return;
    }

    // 各データ（1つ目の整数・演算子・2つ目の整数）を取得
    const num1 = Number(match[1]); // 1つ目の整数
    const operator = match[2]; // 演算子
    const num2 = Number(match[3]); // 2つ目の整数

    // 0での割り算チェック
    if (operator === '/' && num2 === 0) {
      setDisplay('エラー');
      return;
    }

    // 演算子の内容に沿って計算を行い、結果を設定
    if (operator === '+') {
      setDisplay((num1 + num2).toString());
    } else if (operator === '-') {
      setDisplay((num1 - num2).toString());
    } else if (operator === '*') {
      setDisplay((num1 * num2).toString());
    } else if (operator === '/') {
      setDisplay((num1 / num2).toString());
    }
  };

  return (
    <div className="calculator-container">
      <h2>電卓アプリ</h2>
      <div className="display">{display ? display : '0'}</div>
      <div className="button-grid">
        {buttons.map((btn) => (
          <button key={btn} onClick={() => handleClick(btn)}>
            {btn}
          </button>
        ))}
      </div>
    </div>
  );
}
