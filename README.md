# 海底大探險：知識問答 (Undersea QA Game)

一個專為國小 1-6 年級設計的趣味問答遊戲。

## 功能特點
- **分級挑戰**：對應國小 1-6 年級的難度。
- **AI 驅動**：使用 Google Gemini API 即時生成關於台灣的教育問題。
- **豐富動畫**：使用 Framer Motion 打造的海底場景與互動海精靈。
- **多樣輸入**：支援 搖桿 (Gamepad)、鍵盤 (Keyboard) 與 滑鼠 (Mouse)。
- **無壓力設計**：沒有時間限制，讓孩子輕鬆學習。

## 快速開始

### 1. 設定 API Key
在根目錄建立 `.env` 檔案：
```env
VITE_GEMINI_API_KEY=你的_GEMINI_API_KEY
```

### 2. 安裝與執行
```bash
npm install
npm run dev
```

### 3. 操作說明
- **方向鍵 / 搖桿 D-Pad**：切換選項。
- **Enter / 搖桿 A 鍵**：確認選擇。
- **P 鍵 / 搖桿 X 鍵**：跳過目前問題。

## 技術棧
- React 18 + TypeScript + Vite
- Tailwind CSS
- Framer Motion (動畫)
- Google Generative AI (@google/generative-ai)
- Vitest & Playwright (測試)

## 開發者資訊
由 Spec-Driven Development (SDD) 流程生成。
