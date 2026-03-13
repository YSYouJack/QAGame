# Research: Undersea QA Game Implementation (Code-Based Animation Focus)

## Decisions

### 1. Language & Framework
- **Decision**: **TypeScript / React** (Web-based)
- **Rationale**: Highest level of control for code-driven UI updates. Enables component-based architecture for easy modification of UI and logic by coding agents.

### 2. Animation Strategy (PROPOSAL CHANGE)
- **Decision**: **Framer Motion + Procedural SVG (Code-only)**
- **Rationale**: Since animations will change frequently, using code-based SVGs and Framer Motion allows a coding agent to directly manipulate SVG paths, colors, and animation keyframes in TypeScript files. This avoids external dependency on Lottie/Spine assets that are harder for agents to modify.
- **Implementation**: The host sea animal will be built as a set of React components rendering SVG elements directly.
- **Alternatives considered**: Lottie (rejected because it's hard for agents to edit), CSS-only (possible but Framer Motion provides better state management for kid-friendly interactions).

### 3. LLM API & Prompt Strategy
- **Decision**: **Google Gemini API**
- **Rationale**: High performance for Mandarin Chinese tasks. Integrated JSON schema ensures consistent data for the UI to consume.

### 4. Input Handling
- **Decision**: **Standard DOM events** (Keyboard/Mouse) + **Browser Gamepad API**.
- **Rationale**: Robust support for multi-device input.

### 5. Styling
- **Decision**: **Tailwind CSS + Framer Motion**
- **Rationale**: Tailwind allows for rapid styling changes via class strings that agents handle well. Framer Motion handles the complex state-driven animations for the host animal.

## Technical Tasks Resolved
- Research: Procedural SVG characters in React. (Decision: Build Host as modular SVG component tree)
- Research: Direct state-to-animation mapping in Framer Motion. (Decision: Use `variants` prop to define Correct/Wrong/Pass states)
