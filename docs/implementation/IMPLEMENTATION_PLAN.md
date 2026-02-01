# Meeting Bingo - Implementation Plan

**Version**: 1.0
**Target**: Local Docker Build → Vercel Deployment
**Orchestration**: claude-flow with Specialist Agents
**Topology**: hierarchical (anti-drift)

---

## Execution Overview

```
Phase 1: Foundation (Agents: coder, architect)
    ↓
Phase 2: Core Game Logic (Agents: coder, tester)
    ↓
Phase 3: UI Components (Agents: coder, reviewer)
    ↓
Phase 4: Speech Recognition (Agents: coder, tester)
    ↓
Phase 5: Polish & Integration (Agents: coder, tester, reviewer)
    ↓
Phase 6: Docker Verification (Agents: coder, tester)
    ↓
Phase 7: Vercel Deployment (Agents: cicd-engineer, tester)
```

---

## Phase 1: Foundation

**Duration**: ~15 min
**Agents**: `architect`, `coder`
**Dependencies**: None

### Task 1.1: Project Scaffolding
**Agent**: `coder`
**Priority**: P0

```yaml
task:
  id: "1.1"
  name: "Create Vite React TypeScript project"
  agent: coder
  files_to_create:
    - package.json
    - tsconfig.json
    - tsconfig.node.json
    - vite.config.ts
    - index.html
    - src/main.tsx
    - src/App.tsx
    - src/index.css
    - src/vite-env.d.ts
  commands:
    - "Initialize package.json with Vite React TypeScript template"
  acceptance:
    - package.json exists with correct dependencies
    - TypeScript configured for React
    - Vite config ready for development
```

**package.json specification**:
```json
{
  "name": "meeting-bingo",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview",
    "lint": "eslint . --ext ts,tsx",
    "typecheck": "tsc --noEmit"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "canvas-confetti": "^1.9.2"
  },
  "devDependencies": {
    "@types/react": "^18.2.0",
    "@types/react-dom": "^18.2.0",
    "@types/canvas-confetti": "^1.6.0",
    "@vitejs/plugin-react": "^4.2.0",
    "autoprefixer": "^10.4.16",
    "postcss": "^8.4.31",
    "tailwindcss": "^3.3.5",
    "typescript": "^5.2.2",
    "vite": "^5.0.0"
  }
}
```

### Task 1.2: Tailwind CSS Setup
**Agent**: `coder`
**Priority**: P0
**Depends**: 1.1

```yaml
task:
  id: "1.2"
  name: "Configure Tailwind CSS"
  agent: coder
  files_to_create:
    - tailwind.config.js
    - postcss.config.js
  files_to_modify:
    - src/index.css
  acceptance:
    - Tailwind directives in index.css
    - Custom animations configured
    - Content paths set correctly
```

### Task 1.3: Type Definitions
**Agent**: `coder`
**Priority**: P0
**Depends**: 1.1

```yaml
task:
  id: "1.3"
  name: "Create TypeScript interfaces"
  agent: coder
  files_to_create:
    - src/types/index.ts
  types_to_define:
    - CategoryId
    - Category
    - BingoSquare
    - BingoCard
    - GameStatus
    - WinningLine
    - GameState
    - SpeechRecognitionState
    - Toast
  acceptance:
    - All interfaces exported
    - Types match architecture spec
```

### Task 1.4: Category Data
**Agent**: `coder`
**Priority**: P0
**Depends**: 1.3

```yaml
task:
  id: "1.4"
  name: "Create buzzword categories"
  agent: coder
  files_to_create:
    - src/data/categories.ts
  categories:
    - agile: 45+ words
    - corporate: 45+ words
    - tech: 45+ words
  acceptance:
    - Each category has 40+ unique words
    - Exports CATEGORIES array
    - Types correctly applied
```

### Task 1.5: Utility Functions
**Agent**: `coder`
**Priority**: P1
**Depends**: 1.1

```yaml
task:
  id: "1.5"
  name: "Create utility helpers"
  agent: coder
  files_to_create:
    - src/lib/utils.ts
  functions:
    - cn(): classname merger (clsx + tailwind-merge style)
  acceptance:
    - cn function works for conditional classes
```

---

## Phase 2: Core Game Logic

**Duration**: ~20 min
**Agents**: `coder`, `tester`
**Dependencies**: Phase 1

### Task 2.1: Card Generator
**Agent**: `coder`
**Priority**: P0
**Depends**: 1.3, 1.4

```yaml
task:
  id: "2.1"
  name: "Implement card generation"
  agent: coder
  files_to_create:
    - src/lib/cardGenerator.ts
  functions:
    - shuffle<T>(array): Fisher-Yates shuffle
    - generateCard(categoryId): creates 5x5 BingoCard
    - getCardWords(card): returns word array
  acceptance:
    - Shuffle produces random order
    - Card has 24 unique words + free space
    - Free space at position [2][2]
```

### Task 2.2: Bingo Checker
**Agent**: `coder`
**Priority**: P0
**Depends**: 1.3

```yaml
task:
  id: "2.2"
  name: "Implement win detection"
  agent: coder
  files_to_create:
    - src/lib/bingoChecker.ts
  functions:
    - checkForBingo(card): returns WinningLine | null
    - countFilled(card): returns number
    - getClosestToWin(card): returns { needed, line } | null
  win_conditions:
    - 5 rows
    - 5 columns
    - 2 diagonals
  acceptance:
    - Detects all 12 winning patterns
    - Returns first winning line found
    - Free space counts toward wins
```

### Task 2.3: Word Detector
**Agent**: `coder`
**Priority**: P0
**Depends**: 1.3

```yaml
task:
  id: "2.3"
  name: "Implement buzzword detection"
  agent: coder
  files_to_create:
    - src/lib/wordDetector.ts
  functions:
    - normalizeText(text): lowercase, normalize quotes
    - escapeRegex(string): escape special chars
    - detectWords(transcript, cardWords, alreadyFilled): string[]
    - detectWordsWithAliases(transcript, cardWords, alreadyFilled): string[]
  features:
    - Case-insensitive matching
    - Word boundary detection
    - Multi-word phrase matching
    - Common aliases (CI/CD, MVP, ROI)
  acceptance:
    - Matches exact words
    - Handles phrases like "code review"
    - Ignores already-filled words
```

### Task 2.4: Share Utilities
**Agent**: `coder`
**Priority**: P1
**Depends**: 1.3

```yaml
task:
  id: "2.4"
  name: "Implement share functionality"
  agent: coder
  files_to_create:
    - src/lib/shareUtils.ts
  functions:
    - generateShareText(game): creates shareable summary
    - copyToClipboard(text): copies to clipboard
    - canShare(): checks Web Share API support
    - nativeShare(data): uses Web Share API
  acceptance:
    - Share text includes stats
    - Clipboard copy works
    - Falls back gracefully
```

### Task 2.5: Unit Tests for Core Logic
**Agent**: `tester`
**Priority**: P1
**Depends**: 2.1, 2.2, 2.3

```yaml
task:
  id: "2.5"
  name: "Test core game logic"
  agent: tester
  files_to_create:
    - src/lib/__tests__/cardGenerator.test.ts
    - src/lib/__tests__/bingoChecker.test.ts
    - src/lib/__tests__/wordDetector.test.ts
  test_cases:
    cardGenerator:
      - generates 5x5 grid
      - has free space at center
      - no duplicate words
      - uses category words only
    bingoChecker:
      - detects row win
      - detects column win
      - detects diagonal wins
      - returns null when no win
    wordDetector:
      - matches exact words
      - case insensitive
      - handles phrases
      - ignores filled words
  acceptance:
    - All tests pass
    - Coverage > 80%
```

---

## Phase 3: UI Components

**Duration**: ~25 min
**Agents**: `coder`, `reviewer`
**Dependencies**: Phase 2

### Task 3.1: Base UI Components
**Agent**: `coder`
**Priority**: P0
**Depends**: 1.2

```yaml
task:
  id: "3.1"
  name: "Create reusable UI components"
  agent: coder
  files_to_create:
    - src/components/ui/Button.tsx
    - src/components/ui/Card.tsx
    - src/components/ui/Toast.tsx
  components:
    Button:
      - variant: primary, secondary, outline
      - size: sm, md, lg
      - disabled state
    Card:
      - padding variants
      - hover effects
    Toast:
      - type: success, info, warning
      - auto-dismiss
  acceptance:
    - Components are typed
    - Tailwind styles applied
    - Accessible (ARIA labels)
```

### Task 3.2: Landing Page
**Agent**: `coder`
**Priority**: P0
**Depends**: 3.1

```yaml
task:
  id: "3.2"
  name: "Create landing page"
  agent: coder
  files_to_create:
    - src/components/LandingPage.tsx
  features:
    - Hero section with title
    - "New Game" CTA button
    - Privacy message
    - "How it works" section
  props:
    - onStart: () => void
  acceptance:
    - Responsive design
    - Clear CTA
    - Privacy notice visible
```

### Task 3.3: Category Selection
**Agent**: `coder`
**Priority**: P0
**Depends**: 3.1, 1.4

```yaml
task:
  id: "3.3"
  name: "Create category picker"
  agent: coder
  files_to_create:
    - src/components/CategorySelect.tsx
  features:
    - 3 category cards (Agile, Corporate, Tech)
    - Icon, name, description
    - Sample words preview
    - Back button
  props:
    - onSelect: (categoryId: CategoryId) => void
    - onBack: () => void
  acceptance:
    - All 3 categories displayed
    - Hover/focus states
    - Sample words shown
```

### Task 3.4: Bingo Square
**Agent**: `coder`
**Priority**: P0
**Depends**: 1.3, 1.5

```yaml
task:
  id: "3.4"
  name: "Create bingo square component"
  agent: coder
  files_to_create:
    - src/components/BingoSquare.tsx
  features:
    - Word display
    - Filled/unfilled states
    - Auto-filled animation
    - Free space styling
    - Winning square highlight
  props:
    - square: BingoSquare
    - isWinningSquare: boolean
    - onClick: () => void
  acceptance:
    - Click toggles filled state
    - Visual distinction for states
    - Accessible button
```

### Task 3.5: Bingo Card
**Agent**: `coder`
**Priority**: P0
**Depends**: 3.4

```yaml
task:
  id: "3.5"
  name: "Create 5x5 bingo card"
  agent: coder
  files_to_create:
    - src/components/BingoCard.tsx
  features:
    - 5x5 CSS grid layout
    - Maps squares to BingoSquare components
    - Passes winning line info
  props:
    - card: BingoCard
    - winningLine: WinningLine | null
    - onSquareClick: (row, col) => void
  acceptance:
    - Grid renders correctly
    - All 25 squares displayed
    - Winning squares highlighted
```

### Task 3.6: Transcript Panel
**Agent**: `coder`
**Priority**: P0
**Depends**: 3.1

```yaml
task:
  id: "3.6"
  name: "Create transcript display"
  agent: coder
  files_to_create:
    - src/components/TranscriptPanel.tsx
  features:
    - Listening indicator (red dot)
    - Live transcript text
    - Interim transcript (gray italic)
    - Recently detected words (pills)
  props:
    - transcript: string
    - interimTranscript: string
    - detectedWords: string[]
    - isListening: boolean
  acceptance:
    - Shows last ~100 chars
    - Detected words as pills
    - Listening state visible
```

### Task 3.7: Game Controls
**Agent**: `coder`
**Priority**: P1
**Depends**: 3.1

```yaml
task:
  id: "3.7"
  name: "Create game control buttons"
  agent: coder
  files_to_create:
    - src/components/GameControls.tsx
  features:
    - New Card button
    - Start/Stop Listening toggle
    - Progress counter
  props:
    - isListening: boolean
    - filledCount: number
    - onNewCard: () => void
    - onToggleListening: () => void
  acceptance:
    - Buttons functional
    - Progress shows X/24
```

### Task 3.8: Game Board (Container)
**Agent**: `coder`
**Priority**: P0
**Depends**: 3.5, 3.6, 3.7

```yaml
task:
  id: "3.8"
  name: "Create main game container"
  agent: coder
  files_to_create:
    - src/components/GameBoard.tsx
  features:
    - Header with logo and status
    - BingoCard component
    - TranscriptPanel component
    - GameControls component
    - Integrates speech recognition
  props:
    - game: GameState
    - setGame: React.Dispatch<SetStateAction<GameState>>
    - onWin: (line, word) => void
  acceptance:
    - All subcomponents rendered
    - Game logic integrated
    - Speech recognition connected
```

### Task 3.9: Win Screen
**Agent**: `coder`
**Priority**: P0
**Depends**: 3.1, 2.4

```yaml
task:
  id: "3.9"
  name: "Create victory celebration"
  agent: coder
  files_to_create:
    - src/components/WinScreen.tsx
  features:
    - Confetti animation (canvas-confetti)
    - "BINGO!" headline
    - Winning card display (highlighted line)
    - Game stats (time, word, filled count)
    - Share button
    - Play Again button
  props:
    - game: GameState
    - onPlayAgain: () => void
    - onHome: () => void
  acceptance:
    - Confetti plays on mount
    - Stats displayed correctly
    - Share copies to clipboard
```

### Task 3.10: Code Review
**Agent**: `reviewer`
**Priority**: P1
**Depends**: 3.1-3.9

```yaml
task:
  id: "3.10"
  name: "Review UI components"
  agent: reviewer
  scope:
    - src/components/**/*.tsx
  checklist:
    - TypeScript types correct
    - Props documented
    - Accessibility (ARIA)
    - Responsive design
    - No hardcoded strings
    - Consistent styling
  acceptance:
    - All issues documented
    - Critical issues fixed
```

---

## Phase 4: Speech Recognition

**Duration**: ~15 min
**Agents**: `coder`, `tester`
**Dependencies**: Phase 2

### Task 4.1: Speech Recognition Hook
**Agent**: `coder`
**Priority**: P0
**Depends**: 1.3

```yaml
task:
  id: "4.1"
  name: "Implement Web Speech API hook"
  agent: coder
  files_to_create:
    - src/hooks/useSpeechRecognition.ts
  features:
    - Feature detection
    - Start/stop listening
    - Continuous mode
    - Interim results
    - Error handling
    - Auto-restart on end
  returns:
    - isSupported: boolean
    - isListening: boolean
    - transcript: string
    - interimTranscript: string
    - error: string | null
    - startListening: (callback?) => void
    - stopListening: () => void
    - resetTranscript: () => void
  acceptance:
    - Works in Chrome
    - Handles permission denial
    - Continuous listening
```

### Task 4.2: Game State Hook
**Agent**: `coder`
**Priority**: P0
**Depends**: 2.1, 2.2, 2.3

```yaml
task:
  id: "4.2"
  name: "Implement game state management"
  agent: coder
  files_to_create:
    - src/hooks/useGame.ts
  features:
    - Initialize game with category
    - Track filled squares
    - Handle word detection
    - Check for bingo
    - Manual square toggle
  returns:
    - game: GameState
    - fillSquare: (word) => void
    - toggleSquare: (row, col) => void
    - newGame: (category) => void
    - checkBingo: () => WinningLine | null
  acceptance:
    - State updates correctly
    - Bingo detection works
    - Manual toggle works
```

### Task 4.3: Bingo Detection Hook
**Agent**: `coder`
**Priority**: P1
**Depends**: 2.2

```yaml
task:
  id: "4.3"
  name: "Win detection hook"
  agent: coder
  files_to_create:
    - src/hooks/useBingoDetection.ts
  features:
    - Checks after each fill
    - Returns winning line
    - Tracks closest to win
  acceptance:
    - Detects wins immediately
    - Provides "closest to win" hint
```

### Task 4.4: localStorage Hook
**Agent**: `coder`
**Priority**: P1
**Depends**: None

```yaml
task:
  id: "4.4"
  name: "Persistence hook"
  agent: coder
  files_to_create:
    - src/hooks/useLocalStorage.ts
  features:
    - Generic typed storage
    - JSON serialization
    - SSR-safe
  acceptance:
    - Persists game state
    - Handles parse errors
```

### Task 4.5: Integration Testing
**Agent**: `tester`
**Priority**: P1
**Depends**: 4.1, 4.2

```yaml
task:
  id: "4.5"
  name: "Test hooks integration"
  agent: tester
  files_to_create:
    - src/hooks/__tests__/useGame.test.ts
  test_cases:
    - Game initializes correctly
    - Words fill squares
    - Bingo detected on win
    - Manual toggle works
  acceptance:
    - All integration tests pass
```

---

## Phase 5: Polish & Integration

**Duration**: ~15 min
**Agents**: `coder`, `tester`, `reviewer`
**Dependencies**: Phase 3, Phase 4

### Task 5.1: App Component Integration
**Agent**: `coder`
**Priority**: P0
**Depends**: 3.2, 3.3, 3.8, 3.9

```yaml
task:
  id: "5.1"
  name: "Wire up main App component"
  agent: coder
  files_to_modify:
    - src/App.tsx
  features:
    - Screen state management
    - Navigation between screens
    - Game state initialization
    - Win handling
  screens:
    - landing → category → game → win
  acceptance:
    - Full flow works
    - State preserved between screens
```

### Task 5.2: Responsive Design Polish
**Agent**: `coder`
**Priority**: P1
**Depends**: 5.1

```yaml
task:
  id: "5.2"
  name: "Mobile responsiveness"
  agent: coder
  files_to_modify:
    - All components
  breakpoints:
    - Mobile: < 640px
    - Tablet: 640px - 1024px
    - Desktop: > 1024px
  acceptance:
    - Card readable on mobile
    - Buttons touch-friendly
    - Transcript panel stacks
```

### Task 5.3: Error Boundaries
**Agent**: `coder`
**Priority**: P1
**Depends**: 5.1

```yaml
task:
  id: "5.3"
  name: "Add error handling"
  agent: coder
  files_to_create:
    - src/components/ErrorBoundary.tsx
  features:
    - Catch React errors
    - Fallback UI
    - Reset game option
  acceptance:
    - Errors don't crash app
    - User can recover
```

### Task 5.4: Final Code Review
**Agent**: `reviewer`
**Priority**: P0
**Depends**: 5.1, 5.2, 5.3

```yaml
task:
  id: "5.4"
  name: "Final code review"
  agent: reviewer
  scope:
    - src/**/*
  checklist:
    - No console.logs
    - No TODO comments
    - Types complete
    - No unused imports
    - Security (no XSS)
    - Performance (memo where needed)
  acceptance:
    - Production ready
```

---

## Phase 6: Docker Verification

**Duration**: ~10 min
**Agents**: `coder`, `tester`
**Dependencies**: Phase 5

### Task 6.1: Docker Dev Build
**Agent**: `coder`
**Priority**: P0
**Depends**: 5.4

```yaml
task:
  id: "6.1"
  name: "Verify Docker development build"
  agent: coder
  commands:
    - docker compose --profile dev build
    - docker compose --profile dev up -d
    - docker exec meeting-bingo-dev-1 npm install
    - docker exec meeting-bingo-dev-1 npm run typecheck
    - docker exec meeting-bingo-dev-1 npm run build
  verification:
    - Container starts
    - npm install succeeds
    - TypeScript compiles
    - Vite builds without errors
  acceptance:
    - Dev container running
    - Hot reload working
    - http://localhost:3000 accessible
```

### Task 6.2: Docker Prod Build
**Agent**: `coder`
**Priority**: P0
**Depends**: 6.1

```yaml
task:
  id: "6.2"
  name: "Verify Docker production build"
  agent: coder
  commands:
    - docker compose --profile prod build
    - docker compose --profile prod up -d
  verification:
    - Multi-stage build completes
    - Nginx serves static files
    - SPA routing works
    - Health check passes
  acceptance:
    - http://localhost:80 accessible
    - Routes work (refresh on /game)
```

### Task 6.3: Docker Test Suite
**Agent**: `tester`
**Priority**: P1
**Depends**: 6.1

```yaml
task:
  id: "6.3"
  name: "Run tests in Docker"
  agent: tester
  commands:
    - docker exec meeting-bingo-dev-1 npm test
  acceptance:
    - All tests pass in container
    - Same results as local
```

---

## Phase 7: Vercel Deployment

**Duration**: ~10 min
**Agents**: `cicd-engineer`, `tester`
**Dependencies**: Phase 6

### Task 7.1: Vercel Configuration
**Agent**: `cicd-engineer`
**Priority**: P0
**Depends**: 6.2

```yaml
task:
  id: "7.1"
  name: "Create Vercel configuration"
  agent: cicd-engineer
  files_to_create:
    - vercel.json
  config:
    framework: vite
    buildCommand: npm run build
    outputDirectory: dist
    rewrites:
      - source: "/(.*)"
        destination: "/index.html"
  acceptance:
    - vercel.json valid
    - SPA routing configured
```

### Task 7.2: Environment Setup
**Agent**: `cicd-engineer`
**Priority**: P1
**Depends**: 7.1

```yaml
task:
  id: "7.2"
  name: "Configure environment"
  agent: cicd-engineer
  files_to_create:
    - .env.example
  variables:
    - VITE_APP_NAME=Meeting Bingo
  acceptance:
    - Example env documented
```

### Task 7.3: GitHub Actions (Optional)
**Agent**: `cicd-engineer`
**Priority**: P2
**Depends**: 7.1

```yaml
task:
  id: "7.3"
  name: "CI/CD pipeline"
  agent: cicd-engineer
  files_to_create:
    - .github/workflows/ci.yml
    - .github/workflows/deploy.yml
  ci_steps:
    - Checkout
    - Setup Node
    - Install deps
    - Typecheck
    - Lint
    - Test
    - Build
  deploy_trigger:
    - Push to main
  acceptance:
    - CI runs on PR
    - Deploy on merge
```

### Task 7.4: Deployment Verification
**Agent**: `tester`
**Priority**: P0
**Depends**: 7.1, 7.2

```yaml
task:
  id: "7.4"
  name: "Verify Vercel deployment"
  agent: tester
  verification:
    - Site loads
    - All screens work
    - Speech API works (HTTPS)
    - Share functionality works
    - No console errors
  acceptance:
    - Production URL accessible
    - Full functionality verified
```

---

## Agent Assignment Summary

| Agent | Tasks | Phase |
|-------|-------|-------|
| `architect` | Review architecture alignment | 1 |
| `coder` | 1.1-1.5, 2.1-2.4, 3.1-3.9, 4.1-4.4, 5.1-5.3, 6.1-6.2 | 1-6 |
| `tester` | 2.5, 4.5, 6.3, 7.4 | 2,4,6,7 |
| `reviewer` | 3.10, 5.4 | 3,5 |
| `cicd-engineer` | 7.1-7.3 | 7 |

---

## Swarm Execution Commands

### Initialize Swarm
```bash
npx @claude-flow/cli@latest swarm init --topology hierarchical --max-agents 8 --strategy specialized
```

### Execute Phase 1
```bash
npx @claude-flow/cli@latest task create --name "Phase 1: Foundation" --assign coder
```

### Monitor Progress
```bash
npx @claude-flow/cli@latest swarm status
npx @claude-flow/cli@latest hooks statusline
```

---

## Success Criteria

### MVP Complete When:
- [ ] All P0 tasks completed
- [ ] Docker dev build works
- [ ] Docker prod build works
- [ ] Tests pass (>80% coverage)
- [ ] Vercel deployment live
- [ ] Full game flow functional:
  - [ ] Landing → Category → Game → Win
  - [ ] Speech recognition auto-fills
  - [ ] Manual tap fallback
  - [ ] BINGO detection
  - [ ] Share functionality

### Quality Gates:
- TypeScript: No errors
- ESLint: No warnings
- Tests: All passing
- Build: Under 500KB gzipped
- Lighthouse: >90 performance

---

*Document prepared for claude-flow orchestration*
*Total estimated time: ~90 minutes with parallel execution*
