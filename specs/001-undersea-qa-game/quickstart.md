# Quickstart: Undersea QA Game

## Prerequisites
- Node.js 18+
- Gemini API Key

## Setup
1. **Environment Variables**:
   Create a `.env` file in the root (this is IGNORED by git):
   ```env
   VITE_GEMINI_API_KEY=your_key_here
   ```

2. **Installation**:
   ```bash
   npm install
   ```

3. **Development**:
   ```bash
   npm run dev
   ```

## Development Flow
1. **Select Level**: Grade 1-6 buttons.
2. **Answer Question**: Keyboard (Arrows/Enter), Mouse (Click), or Joypad.
3. **Animations**: View the Sea Animal (Host) React component for state changes.

## Testing
- Unit: `npm run test`
- E2E: `npm run test:e2e`
