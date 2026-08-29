import { useState } from 'react'
import { ProfileCard } from './ProfileCard'
import './App.css'

// 社員のプロフィール情報
const profiles = [
  { name: '侍健太', age: 37, bio: 'プロジェクトマネージャー。チームの進捗管理と課題解決が得意です。' },
  { name: '刀沢彩香', age: 32, bio: 'フルスタックエンジニア。新規サービスの設計から運用まで担当しています。' },
  { name: '戦国広志', age: 24, bio: '若手バックエンドエンジニア。Node.jsでAPI開発に挑戦中です。' },
  { name: '武士山美咲', age: 27, bio: 'UI/UXデザイナー。使いやすく美しいデザインを追求しています。' },
  { name: '武者小路勇気', age: 29, bio: 'フロントエンドエンジニア。ReactとTypeScriptを使って開発中です。' }
];

function App() {

// 現在のインデックス（index）を管理
const [index, setIndex] = useState(0); // 初期値は0

  // indexを1つ進める関数
  const handleIndex = () => {
    if (index == 4) {
      setIndex(0); // indexを0に戻す
    } else {
      setIndex(index + 1); // 現在のindexに1を加算
    }
  };

  return (
    <>
      <ProfileCard {...profiles[index]} />
      <button onClick={handleIndex}>次のプロフィール</button>
    </>
  )
}

export default App