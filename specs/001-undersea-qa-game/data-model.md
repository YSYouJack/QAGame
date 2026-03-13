# Data Model: Undersea QA Game (Code-Driven UI)

## Entities

### Question
- **ID**: `string` (UUID)
- **Prompt**: `string`
- **Options**: `string[]`
- **CorrectIndex**: `number`
- **Difficulty**: `number` (1-6)

### HostState (Code-Driven)
- **ID**: `string`
- **AnimationKey**: `string` (e.g., 'IDLE', 'CORRECT', 'WRONG', 'PASS')
- **SVGConfig**: `object` (Props passed to the SeaAnimal SVG component)

### GameSession
- **SessionID**: `string`
- **Level**: `number`
- **Questions**: `Question[]`
- **CurrentIndex**: `number`
- **Results**: `ResultEntry[]`

## State Transitions

### UI States
1. **Level Selection Screen**: Initial interactive landing.
2. **Question Screen**: Displays dynamic Question entity + SeaAnimal component.
3. **Transition Animation**: Framer Motion triggers based on `ResultEntry.AnimationKey`.
4. **Results Summary**: Final summary with replay action.
