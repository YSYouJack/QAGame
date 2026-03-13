# Tasks: Undersea QA Game

**Input**: Design documents from `specs/001-undersea-qa-game/`
**Prerequisites**: plan.md, spec.md, data-model.md, contracts/llm-qa-contract.md

## Dependency Graph & Story Order

1. **Setup & Foundational** (T001-T010) -> *Blocks all stories*
2. **User Story 1 (P1): Level Selection** (T011-T015) -> *MVP Foundation*
3. **User Story 2 (P1): Undersea QA Interaction** (T016-T025) -> *Core Gameplay*
4. **User Story 3 (P2): Results & Restart** (T026-T030) -> *Game Loop Completion*
5. **Polish & Cross-Cutting** (T031-T035)

---

## Phase 1: Setup (Project Initialization)

**Purpose**: Initialize the React/Vite environment with required libraries.

- [X] T001 Initialize Vite project with TypeScript template in repository root
- [X] T002 [P] Install dependencies: `framer-motion`, `tailwindcss`, `postcss`, `autoprefixer`, `@google/generative-ai`
- [X] T003 [P] Configure Tailwind CSS and PostCSS in `tailwind.config.js` and `postcss.config.js`
- [X] T004 Create project directory structure: `src/core`, `src/components`, `src/animations`, `src/services`, `src/assets`
- [X] T005 Setup Vitest and Playwright configuration in `vitest.config.ts` and `playwright.config.ts`

---

## Phase 2: Foundational (Core Infrastructure)

**Purpose**: Establish shared logic and base components required for all user stories.

- [X] T006 [P] Define TypeScript interfaces based on data model in `src/core/types.ts`
- [X] T007 Implement Gemini API client service with JSON schema validation in `src/services/gemini.ts`
- [X] T008 Create fallback questions JSON asset in `src/assets/fallback_questions.json`
- [X] T009 [P] Create base `useGameSession` hook for state management in `src/core/useGameSession.ts`
- [X] T010 Create SVG Shell for the sea animal host with Framer Motion variant support in `src/animations/SeaAnimalHost.tsx`

---

## Phase 3: User Story 1 - Level Selection (Priority: P1)

**Goal**: Allow kids to select a grade level (1-6) using various input methods.

**Independent Test**: Run the app, use keyboard/mouse to select a level, and verify the console/state updates to the correct grade.

- [X] T011 [P] [US1] Create `LevelButton` component with hover/focus states in `src/components/LevelButton.tsx`
- [X] T012 [US1] Implement `LevelSelector` screen with 1-6 grade options in `src/components/LevelSelector.tsx`
- [X] T013 [P] [US1] Implement Keyboard/Mouse input handling for level selection in `src/components/LevelSelector.tsx`
- [X] T014 [US1] Add Gamepad API listener for level navigation in `src/core/useGamepad.ts`
- [X] T015 [US1] Integration test: Verify level selection transitions to game state in `tests/integration/level_selection.test.ts`

---

## Phase 4: User Story 2 - Undersea QA Interaction (Priority: P1)

**Goal**: Core interaction loop with LLM-generated questions and animated host reactions.

**Independent Test**: Answer a question and verify the host animal performs the correct animation (Correct/Wrong/Pass) and moves to the next question.

- [X] T016 [US2] Implement question fetching logic with LLM/fallback priority in `src/core/gameLogic.ts`
- [X] T017 [P] [US2] Create `QuestionCard` component for displaying prompt and 2 options in `src/components/QuestionCard.tsx`
- [X] T018 [P] [US2] Create `PassButton` component in `src/components/PassButton.tsx`
- [X] T019 [US2] Implement animated undersea background component in `src/components/UnderseaBackground.tsx`
- [X] T020 [US2] Implement 'Idle', 'Correct', 'Wrong', and 'Pass' SVG animation variants in `src/animations/SeaAnimalHost.tsx`
- [X] T021 [US2] Connect game state to host animations in `src/components/GameScene.tsx`
- [X] T022 [US2] Implement "no time limit" logic (ensure no timers/intervals) in `src/core/useGameSession.ts`
- [X] T023 [US2] Add input mapping for Joypad (A/B/X) to options and pass in `src/core/useGamepad.ts`
- [X] T024 [P] [US2] Unit test: Validate LLM prompt generation for each grade level in `tests/unit/prompt_generation.test.ts`
- [ ] T025 [US2] E2E test: Verify full question interaction loop in `tests/e2e/qa_interaction.spec.ts`

---

## Phase 5: User Story 3 - Results & Restart (Priority: P2)

**Goal**: Display session results and allow the user to start over.

**Independent Test**: Complete 5 questions, view the summary, click "Start All Over", and verify return to Level Selection.

- [X] T026 [US3] Create `ResultsScreen` component to summarize correct/wrong/passed answers in `src/components/ResultsScreen.tsx`
- [X] T027 [P] [US3] Implement `RestartButton` with reset state logic in `src/components/RestartButton.tsx`
- [X] T028 [US3] Implement scoring logic in `src/core/useGameSession.ts`
- [ ] T029 [US3] Integration test: Verify transition from 5th question to Results screen in `tests/integration/game_completion.test.ts`
- [ ] T030 [US3] E2E test: Verify "Start All Over" reset flow in `tests/e2e/restart_flow.spec.ts`

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Final refinements and quality assurance.

- [X] T031 [P] Audit all text for Mandarin Chinese consistency and kid-friendly tone in `src/assets/locales.json`
- [X] T032 [P] Optimize SVG path data and Framer Motion transitions for performance
- [X] T033 Implement high-contrast UI mode or refinements for accessibility
- [X] T034 Finalize `README.md` with deployment and API key configuration instructions
- [X] T035 Run full validation of `quickstart.md` setup steps

---

## Implementation Strategy

### MVP First (User Story 1 & 2)
1. Complete Setup (Phase 1) and Foundation (Phase 2).
2. Implement Level Selection (Phase 3) to allow grade choice.
3. Implement Undersea QA Interaction (Phase 4) with fallback questions (bypassing LLM if needed for early testing).
4. **Validation**: Test the core interaction loop (Select Level -> 1 Question -> Animation).

### Incremental Delivery
1. Add LLM Integration to Story 2.
2. Add Results and Restart (Phase 5).
3. Final Polish (Phase 6).

---

## Parallel Execution Examples

### User Story 1 (P1)
```bash
# Developer A: Buttons and Screen
Task T011: Create LevelButton component
Task T012: Implement LevelSelector screen

# Developer B: Input Handling
Task T014: Add Gamepad API listener
```

### User Story 2 (P1)
```bash
# Developer A: UI Components
Task T017: Create QuestionCard component
Task T018: Create PassButton component

# Developer B: Logic and Animation
Task T016: Implement question fetching logic
Task T020: Implement SVG animation variants
```
