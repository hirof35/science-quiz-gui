# 🪐 科学クイズゲーム (Science Quiz GUI App)

TypeScript と Webpack で構築された、オブジェクト指向設計に基づくスタイリッシュなブラウザ型科学クイズゲームです。
<img width="1918" height="982" alt="スクリーンショット 2026-05-15 142532" src="https://github.com/user-attachments/assets/2433691b-d21d-4d7d-ad1b-db799f99685e" />
## 🧪 特徴
- **ジャンル選択機能**: 生物学 🌿、化学 🧪、物理学 ⚡、および全ジャンルから選択して挑戦可能。
- **堅牢な型定義**: TypeScriptのリテラル型や `Record` ユーティリティ型を活用し、問題データとUIロジックの不整合を完全に排除。
- **静的バンドル**: Webpack + `ts-loader` を採用し、モジュール化された安全なフロントエンド資産を単一の `app.js` に高速コンパイル。

## 🏗️ ディレクトリ構造
```text
science-quiz-gui/
├── dist/
│   └── app.js           # Webpackによってコンパイル・バンドルされた成果物
├── src/
│   └── app.ts           # クイズゲームのコアロジック・型定義・データ
├── .gitignore           # Git追跡除外設定
├── index.html           # ゲームのGUI画面（HTML/CSS）
├── package.json         # 依存ライブラリ・管理スクリプト
├── tsconfig.json        # TypeScriptコンパイル設定
└── webpack.config.js    # Webpackビルド設定
🚀 開発環境のセットアップ
1. 依存パッケージのインストール
リポジトリをクローン後、プロジェクトのルートディレクトリで以下を実行して必要な開発依存（TypeScript、Webpack、ローカルサーバー等）を復元します。

Bash
npm install
2. アプリケーションのビルド
TypeScriptソースコード（src/app.ts）をブラウザ実行用のJavaScriptへコンパイル・バンドルします。

Bash
npx webpack -c webpack.config.js
3. ローカルサーバーの起動
ビルド完了後、軽量ローカルサーバーを起動してブラウザでゲームをプレイできます。

Bash
npx light-server -s . -p 8080
起動後、自動的にブラウザが立ち上がるか、または http://localhost:8080 にアクセスしてください。

