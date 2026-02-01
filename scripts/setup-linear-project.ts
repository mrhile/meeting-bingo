#!/usr/bin/env npx tsx
/**
 * Meeting Bingo - Linear Project Setup Script
 *
 * Creates the complete Linear project structure with:
 * - Initiative
 * - Project with description
 * - Issues broken down by phase (<150k tokens each)
 * - Labels applied
 * - Project update
 * - Resource links
 *
 * Prerequisites:
 *   export LINEAR_API_KEY="lin_api_..."
 *
 * Usage:
 *   npx tsx scripts/setup-linear-project.ts
 */

import { LinearClient, ProjectUpdateHealthType } from '@linear/sdk';

const API_KEY = process.env.LINEAR_API_KEY;
if (!API_KEY) {
  console.error('\n[ERROR] LINEAR_API_KEY environment variable is required\n');
  console.error('To fix this:');
  console.error('  1. Go to Linear -> Settings -> Security & access -> Personal API keys');
  console.error('  2. Create a new API key');
  console.error('  3. Run: export LINEAR_API_KEY="lin_api_..."');
  process.exit(1);
}

const client = new LinearClient({ apiKey: API_KEY });

// ============================================================================
// PROJECT CONFIGURATION
// ============================================================================

const PROJECT_CONFIG = {
  initiative: {
    name: "Meeting Bingo MVP",
    description: "Build and deploy Meeting Bingo - a browser-based bingo game with live audio transcription that auto-detects buzzwords during meetings."
  },
  project: {
    name: "Meeting Bingo: React + Vite Implementation",
    description: `# Meeting Bingo Implementation

## Overview
Browser-based bingo game with live audio transcription using Web Speech API. Auto-detects buzzwords during meetings and fills bingo squares automatically.

## Tech Stack
- **Framework**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Speech**: Web Speech API (browser-native, free)
- **Animation**: canvas-confetti
- **State**: React useState + localStorage
- **Deployment**: Docker (local) → Vercel (production)

## Architecture
- 100% client-side (no backend)
- Audio processed locally (never recorded)
- Zero-cost infrastructure

## Success Criteria
- Docker dev build works
- Docker prod build works
- All tests pass (>80% coverage)
- Vercel deployment live
- Full game flow: Landing → Category → Game → Win

## Resources
- Architecture Plan: meeting-bingo-architecture.md
- PRD: meeting-bingo-prd.md
- Implementation Plan: docs/implementation/IMPLEMENTATION_PLAN.md
`
  }
};

// ============================================================================
// ISSUE DEFINITIONS (Sized for <150k tokens each)
// ============================================================================

interface IssueDefinition {
  title: string;
  description: string;
  labels: string[];
  priority: number; // 1=urgent, 2=high, 3=medium, 4=low
  estimate?: number; // Story points
  subIssues?: SubIssueDefinition[];
}

interface SubIssueDefinition {
  title: string;
  description: string;
  labels: string[];
  priority: number;
}

const ISSUES: IssueDefinition[] = [
  // ============================================================================
  // PHASE 1: FOUNDATION
  // ============================================================================
  {
    title: "[Phase 1] Project Foundation & Setup",
    description: `## Objective
Set up the complete project foundation with Vite, React, TypeScript, and Tailwind CSS.

## Deliverables
- package.json with all dependencies
- TypeScript configuration (tsconfig.json, tsconfig.node.json)
- Vite configuration (vite.config.ts)
- Tailwind CSS setup (tailwind.config.js, postcss.config.js)
- Entry files (index.html, src/main.tsx, src/App.tsx)
- Base styles (src/index.css with Tailwind directives)

## Dependencies (package.json)
\`\`\`json
{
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
\`\`\`

## Acceptance Criteria
- [ ] \`npm install\` succeeds
- [ ] \`npm run dev\` starts dev server on port 3000
- [ ] \`npm run build\` produces dist/ folder
- [ ] Tailwind classes work in components
- [ ] TypeScript compilation has no errors

## Token Budget: ~30k tokens
`,
    labels: ["feature", "infrastructure"],
    priority: 1,
    estimate: 3,
    subIssues: [
      {
        title: "Create package.json and install dependencies",
        description: "Initialize package.json with all required dependencies for React, Vite, TypeScript, and Tailwind CSS.",
        labels: ["chore", "infrastructure"],
        priority: 1
      },
      {
        title: "Configure TypeScript (tsconfig.json)",
        description: "Set up TypeScript configuration for React with strict mode, JSX support, and path aliases.",
        labels: ["chore", "infrastructure"],
        priority: 1
      },
      {
        title: "Configure Vite (vite.config.ts)",
        description: "Configure Vite with React plugin, dev server settings, and build options.",
        labels: ["chore", "infrastructure"],
        priority: 1
      },
      {
        title: "Set up Tailwind CSS",
        description: "Configure Tailwind CSS with custom animations (pulse-fast, bounce-in, confetti) and content paths.",
        labels: ["chore", "frontend"],
        priority: 1
      }
    ]
  },

  {
    title: "[Phase 1] Type Definitions & Data Models",
    description: `## Objective
Create all TypeScript interfaces and type definitions for the game.

## Files to Create
- src/types/index.ts

## Type Definitions
\`\`\`typescript
// Categories
type CategoryId = 'agile' | 'corporate' | 'tech';
interface Category { id, name, description, icon, words[] }

// Bingo Card
interface BingoSquare { id, word, isFilled, isAutoFilled, isFreeSpace, filledAt, row, col }
interface BingoCard { squares[][], words[] }

// Game State
type GameStatus = 'idle' | 'setup' | 'playing' | 'won';
interface WinningLine { type, index, squares[] }
interface GameState { status, category, card, isListening, startedAt, completedAt, winningLine, winningWord, filledCount }

// Speech Recognition
interface SpeechRecognitionState { isSupported, isListening, transcript, interimTranscript, error }

// UI
interface Toast { id, message, type, duration? }
\`\`\`

## Acceptance Criteria
- [ ] All interfaces exported from src/types/index.ts
- [ ] No TypeScript errors
- [ ] Types match architecture specification

## Token Budget: ~15k tokens
`,
    labels: ["feature", "core"],
    priority: 1,
    estimate: 2
  },

  {
    title: "[Phase 1] Buzzword Category Data",
    description: `## Objective
Create the buzzword category data with 40+ words per category.

## File to Create
- src/data/categories.ts

## Categories
1. **Agile & Scrum** (45+ words)
   - sprint, backlog, standup, retrospective, velocity, blocker, story points, epic, user story, scrum master, product owner, kanban, burndown, refinement, iteration, acceptance criteria, definition of done, capacity, throughput, cycle time, lead time, swimlane, ceremony, timeboxed, increment, artifact, transparency, inspection, adaptation, self-organizing, cross-functional, servant leader, impediment, spike, technical debt, refactor, MVP, release, deployment, continuous integration, CI/CD, demo, stakeholder, prioritize, scope creep, sprint goal, daily scrum, planning poker

2. **Corporate Speak** (45+ words)
   - synergy, leverage, circle back, take offline, bandwidth, low-hanging fruit, move the needle, deep dive, touch base, action item, deliverable, stakeholder, alignment, visibility, paradigm shift, best practice, value proposition, ROI, bottom line, top of mind, streamline, optimize, scalable, proactive, holistic, robust, ecosystem, pivot, disruption, innovation, thought leader, core competency, mission critical, game changer, win-win, net-net, helicopter view, granular, drill down, boil the ocean, bleeding edge, north star, parking lot, table this, unpack, double-click, socialize

3. **Tech & Engineering** (45+ words)
   - API, cloud, microservices, serverless, containerized, kubernetes, docker, CI/CD, pipeline, deployment, scalability, latency, throughput, database, schema, migration, refactor, technical debt, architecture, infrastructure, DevOps, observability, monitoring, alerting, incident, postmortem, SLA, uptime, performance, optimization, caching, load balancing, security, authentication, authorization, encryption, compliance, audit, code review, pull request, merge, branch, release, rollback, feature flag, A/B test

## Acceptance Criteria
- [ ] Each category has 40+ unique words
- [ ] CATEGORIES array exported
- [ ] Types correctly imported and applied

## Token Budget: ~20k tokens
`,
    labels: ["feature", "core"],
    priority: 1,
    estimate: 2
  },

  // ============================================================================
  // PHASE 2: CORE GAME LOGIC
  // ============================================================================
  {
    title: "[Phase 2] Card Generation Logic",
    description: `## Objective
Implement bingo card generation with Fisher-Yates shuffle.

## File to Create
- src/lib/cardGenerator.ts

## Functions
1. **shuffle<T>(array: T[]): T[]**
   - Fisher-Yates shuffle algorithm
   - Returns new shuffled array (immutable)

2. **generateCard(categoryId: CategoryId): BingoCard**
   - Get words from category
   - Shuffle and pick 24 words
   - Build 5x5 grid with free space at center [2][2]
   - Return BingoCard with squares and flat word list

3. **getCardWords(card: BingoCard): string[]**
   - Return flat array of words (excluding free space)
   - Used for efficient word detection

## Implementation Details
- Free space is always at row=2, col=2
- Free space starts filled with filledAt = Date.now()
- Square IDs use format "row-col" (e.g., "2-3")

## Acceptance Criteria
- [ ] Shuffle produces random order (test 100 iterations)
- [ ] Card has exactly 24 unique words + 1 free space
- [ ] Free space correctly positioned
- [ ] No duplicate words on card
- [ ] Works with all 3 categories

## Token Budget: ~25k tokens
`,
    labels: ["feature", "core"],
    priority: 1,
    estimate: 3,
    subIssues: [
      {
        title: "Implement Fisher-Yates shuffle function",
        description: "Create a generic shuffle function using Fisher-Yates algorithm that returns a new shuffled array.",
        labels: ["feature", "core"],
        priority: 1
      },
      {
        title: "Implement generateCard function",
        description: "Create function that generates a 5x5 bingo card from a category with free space at center.",
        labels: ["feature", "core"],
        priority: 1
      }
    ]
  },

  {
    title: "[Phase 2] Bingo Win Detection",
    description: `## Objective
Implement win condition checking for all 12 possible winning lines.

## File to Create
- src/lib/bingoChecker.ts

## Functions
1. **checkForBingo(card: BingoCard): WinningLine | null**
   - Check 5 rows
   - Check 5 columns
   - Check 2 diagonals
   - Return first winning line found, or null

2. **countFilled(card: BingoCard): number**
   - Count total filled squares (including free space)

3. **getClosestToWin(card: BingoCard): { needed: number; line: string } | null**
   - Find the line closest to winning
   - Used for UI hints
   - Returns null if no progress

## Win Conditions
- **Row**: 5 consecutive filled squares horizontally
- **Column**: 5 consecutive filled squares vertically
- **Diagonal 1**: Top-left to bottom-right (0,0 → 4,4)
- **Diagonal 2**: Top-right to bottom-left (0,4 → 4,0)

## Acceptance Criteria
- [ ] Detects all 12 winning patterns
- [ ] Returns first winning line (order: rows, columns, diagonals)
- [ ] Free space counts toward all lines
- [ ] countFilled returns accurate count
- [ ] getClosestToWin identifies nearest win

## Token Budget: ~30k tokens
`,
    labels: ["feature", "core"],
    priority: 1,
    estimate: 3
  },

  {
    title: "[Phase 2] Word Detection Logic",
    description: `## Objective
Implement buzzword detection in speech transcripts.

## File to Create
- src/lib/wordDetector.ts

## Functions
1. **normalizeText(text: string): string**
   - Lowercase
   - Normalize quotes (' → ', " → ")
   - Trim whitespace

2. **escapeRegex(string: string): string**
   - Escape special regex characters

3. **detectWords(transcript, cardWords, alreadyFilled): string[]**
   - Check transcript for card words
   - Skip already-filled words
   - Handle multi-word phrases (substring match)
   - Handle single words (word boundary match)

4. **WORD_ALIASES: Record<string, string[]>**
   - Map common variations: CI/CD, MVP, ROI, API, DevOps

5. **detectWordsWithAliases(transcript, cardWords, alreadyFilled): string[]**
   - Extended detection with alias support

## Matching Rules
- Case-insensitive
- Word boundaries for single words (\\b regex)
- Substring match for phrases
- Return original card word (not alias)

## Acceptance Criteria
- [ ] Matches exact words case-insensitively
- [ ] Handles phrases like "code review"
- [ ] Respects word boundaries ("sprint" not in "sprinter")
- [ ] Ignores already-filled words
- [ ] Alias detection works

## Token Budget: ~30k tokens
`,
    labels: ["feature", "core"],
    priority: 1,
    estimate: 3
  },

  {
    title: "[Phase 2] Utility Functions & Share Logic",
    description: `## Objective
Implement utility functions and share functionality.

## Files to Create
- src/lib/utils.ts
- src/lib/shareUtils.ts

## utils.ts Functions
1. **cn(...classes): string**
   - Combine class names
   - Filter falsy values
   - Handle conditional classes

## shareUtils.ts Functions
1. **generateShareText(game: GameState): string**
   - Create shareable text summary
   - Include: category, time, winning word, squares filled
   - Include link to play

2. **copyToClipboard(text: string): Promise<boolean>**
   - Use Clipboard API
   - Return success/failure

3. **canShare(): boolean**
   - Check Web Share API support

4. **nativeShare(data: ShareData): Promise<boolean>**
   - Use Web Share API on mobile
   - Fallback to clipboard

## Share Text Format
\`\`\`
🎯 BINGO! Meeting Bingo

📊 Results:
⏱️ Time: 18 minutes
🏆 Winning word: "Synergy"
📋 Category: Corporate Speak
✅ Squares: 12/24

Play at: [URL]
\`\`\`

## Acceptance Criteria
- [ ] cn() handles conditional classes
- [ ] Share text is formatted correctly
- [ ] Clipboard copy works
- [ ] Mobile share triggers native sheet

## Token Budget: ~20k tokens
`,
    labels: ["feature", "core"],
    priority: 2,
    estimate: 2
  },

  {
    title: "[Phase 2] Unit Tests for Core Logic",
    description: `## Objective
Write comprehensive unit tests for core game logic.

## Files to Create
- src/lib/__tests__/cardGenerator.test.ts
- src/lib/__tests__/bingoChecker.test.ts
- src/lib/__tests__/wordDetector.test.ts

## Test Setup
Install testing dependencies:
\`\`\`bash
npm install -D vitest @testing-library/react @testing-library/jest-dom
\`\`\`

## Test Cases

### cardGenerator.test.ts
- generates 5x5 grid (25 squares)
- has free space at center [2][2]
- free space is pre-filled
- no duplicate words on card
- uses only words from selected category
- different cards are randomized

### bingoChecker.test.ts
- returns null for empty card
- detects row win (all 5 rows)
- detects column win (all 5 columns)
- detects diagonal win (both diagonals)
- free space counts toward wins
- countFilled returns accurate count
- getClosestToWin finds nearest line

### wordDetector.test.ts
- matches exact words (case-insensitive)
- matches phrases ("code review")
- respects word boundaries
- ignores already-filled words
- detects aliases (CI/CD → "ci cd")

## Acceptance Criteria
- [ ] All tests pass
- [ ] Coverage > 80% for core logic
- [ ] Edge cases covered

## Token Budget: ~40k tokens
`,
    labels: ["testing", "core"],
    priority: 2,
    estimate: 5
  },

  // ============================================================================
  // PHASE 3: UI COMPONENTS
  // ============================================================================
  {
    title: "[Phase 3] Base UI Components",
    description: `## Objective
Create reusable UI components with Tailwind CSS.

## Files to Create
- src/components/ui/Button.tsx
- src/components/ui/Card.tsx
- src/components/ui/Toast.tsx

## Button Component
Props:
- variant: 'primary' | 'secondary' | 'outline'
- size: 'sm' | 'md' | 'lg'
- disabled: boolean
- onClick: () => void
- children: ReactNode

Styles:
- Primary: blue background, white text
- Secondary: gray background
- Outline: border only, transparent bg
- Hover/focus/active states
- Disabled state (opacity)

## Card Component
Props:
- className?: string
- children: ReactNode

Styles:
- White background
- Rounded corners
- Shadow
- Padding variants

## Toast Component
Props:
- message: string
- type: 'success' | 'info' | 'warning'
- onClose: () => void
- duration?: number

Features:
- Auto-dismiss after duration
- Close button
- Type-based colors
- Slide-in animation

## Acceptance Criteria
- [ ] All components typed with TypeScript
- [ ] Accessible (ARIA labels, keyboard nav)
- [ ] Responsive
- [ ] Consistent styling

## Token Budget: ~35k tokens
`,
    labels: ["feature", "frontend"],
    priority: 1,
    estimate: 3
  },

  {
    title: "[Phase 3] Landing & Category Pages",
    description: `## Objective
Create the landing page and category selection screens.

## Files to Create
- src/components/LandingPage.tsx
- src/components/CategorySelect.tsx

## LandingPage
Props:
- onStart: () => void

Sections:
1. Hero: "🎯 MEETING BINGO" title
2. Subtitle: "Turn any meeting into a game"
3. CTA Button: "🎮 NEW GAME"
4. Privacy notice: "🔒 Audio processed locally"
5. How it works: 4 steps with icons

## CategorySelect
Props:
- onSelect: (categoryId: CategoryId) => void
- onBack: () => void

Features:
- 3 category cards in grid
- Each card shows: icon, name, description, sample words
- Hover effects
- Back button to return home

Category Cards:
1. 🏃 Agile & Scrum - "Sprint planning, standups..."
2. 💼 Corporate Speak - "Synergy, leverage..."
3. 💻 Tech & Engineering - "APIs, cloud..."

## Acceptance Criteria
- [ ] Responsive layout (mobile-first)
- [ ] Clear CTAs
- [ ] Privacy notice visible
- [ ] Category preview shows sample words
- [ ] Keyboard navigation works

## Token Budget: ~40k tokens
`,
    labels: ["feature", "frontend"],
    priority: 1,
    estimate: 3
  },

  {
    title: "[Phase 3] Bingo Card Components",
    description: `## Objective
Create the bingo card and square components.

## Files to Create
- src/components/BingoSquare.tsx
- src/components/BingoCard.tsx

## BingoSquare
Props:
- square: BingoSquare
- isWinningSquare: boolean
- onClick: () => void

States:
1. Default: white bg, gray border
2. Filled: blue bg, white text, strikethrough
3. Auto-filled: filled + pulse animation
4. Free space: amber bg, star emoji
5. Winning: green bg, ring highlight

Features:
- Click to toggle (except free space)
- Word wrapping for long phrases
- Aspect-square ratio
- Responsive text size

## BingoCard
Props:
- card: BingoCard
- winningLine: WinningLine | null
- onSquareClick: (row: number, col: number) => void

Features:
- 5x5 CSS grid layout
- Map squares to BingoSquare components
- Calculate winning squares from winningLine
- Gap between squares

## Acceptance Criteria
- [ ] 5x5 grid renders correctly
- [ ] All square states display properly
- [ ] Winning squares highlighted
- [ ] Touch-friendly on mobile
- [ ] Accessible buttons

## Token Budget: ~40k tokens
`,
    labels: ["feature", "frontend"],
    priority: 1,
    estimate: 4
  },

  {
    title: "[Phase 3] Game Board & Controls",
    description: `## Objective
Create the main game container with controls and transcript panel.

## Files to Create
- src/components/GameBoard.tsx
- src/components/GameControls.tsx
- src/components/TranscriptPanel.tsx

## GameBoard
Props:
- game: GameState
- setGame: React.Dispatch<SetStateAction<GameState>>
- onWin: (line: WinningLine, word: string) => void

Layout:
1. Header: Logo, listening status, progress
2. BingoCard component
3. TranscriptPanel component
4. GameControls component

Integration:
- Connect useSpeechRecognition hook
- Handle word detection on transcript change
- Check for bingo after each fill
- Update game state

## GameControls
Props:
- isListening: boolean
- filledCount: number
- onNewCard: () => void
- onToggleListening: () => void

Buttons:
- 🔄 New Card
- 🎤 Start/Stop Listening (toggle)
- Progress: "8/24 filled"

## TranscriptPanel
Props:
- transcript: string
- interimTranscript: string
- detectedWords: string[]
- isListening: boolean

Display:
- Red dot (listening indicator)
- "🎤 Listening..." / "🎤 Paused"
- Last ~100 chars of transcript
- Interim text in gray italic
- Detected words as green pills

## Acceptance Criteria
- [ ] All components integrate correctly
- [ ] Speech recognition connects
- [ ] Word detection fills squares
- [ ] Progress updates in real-time
- [ ] Controls are responsive

## Token Budget: ~50k tokens
`,
    labels: ["feature", "frontend"],
    priority: 1,
    estimate: 5
  },

  {
    title: "[Phase 3] Win Screen & Celebration",
    description: `## Objective
Create victory celebration with confetti and share functionality.

## Files to Create
- src/components/WinScreen.tsx

## WinScreen
Props:
- game: GameState
- onPlayAgain: () => void
- onHome: () => void

Sections:
1. Confetti animation (canvas-confetti)
2. "🎉 🎊 BINGO! 🎊 🎉" headline
3. Winning card with highlighted line
4. Game stats panel
5. Share button
6. Play Again / Home buttons

## Confetti Integration
\`\`\`typescript
import confetti from 'canvas-confetti';

useEffect(() => {
  confetti({
    particleCount: 100,
    spread: 70,
    origin: { y: 0.6 }
  });
}, []);
\`\`\`

## Stats Display
- ⏱️ Time to BINGO: X minutes
- 🏆 Winning word: "word"
- 📋 Category: Name
- ✅ Squares filled: X/24

## Share Flow
1. Generate share text
2. Try native share (mobile)
3. Fallback to clipboard
4. Show success toast

## Acceptance Criteria
- [ ] Confetti plays on mount
- [ ] Stats calculated correctly
- [ ] Winning line highlighted on card
- [ ] Share copies to clipboard
- [ ] Mobile share works
- [ ] Buttons navigate correctly

## Token Budget: ~35k tokens
`,
    labels: ["feature", "frontend"],
    priority: 1,
    estimate: 4
  },

  // ============================================================================
  // PHASE 4: SPEECH RECOGNITION
  // ============================================================================
  {
    title: "[Phase 4] Speech Recognition Hook",
    description: `## Objective
Implement Web Speech API integration as a React hook.

## File to Create
- src/hooks/useSpeechRecognition.ts

## Hook Implementation
\`\`\`typescript
export function useSpeechRecognition() {
  // State
  const [state, setState] = useState<SpeechRecognitionState>({
    isSupported: boolean,
    isListening: boolean,
    transcript: string,
    interimTranscript: string,
    error: string | null,
  });

  // Refs
  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const onResultCallback = useRef<((text: string) => void) | null>(null);

  // Initialize on mount
  useEffect(() => { /* setup */ }, []);

  // Methods
  return {
    ...state,
    startListening: (onResult?) => void,
    stopListening: () => void,
    resetTranscript: () => void,
  };
}
\`\`\`

## Key Features
1. **Feature Detection**: Check window.SpeechRecognition || window.webkitSpeechRecognition
2. **Continuous Mode**: recognition.continuous = true
3. **Interim Results**: recognition.interimResults = true
4. **Auto-restart**: On recognition.onend, restart if still listening
5. **Error Handling**: Handle 'not-allowed', 'no-speech', etc.

## Recognition Config
\`\`\`typescript
recognition.continuous = true;
recognition.interimResults = true;
recognition.lang = 'en-US';
\`\`\`

## Acceptance Criteria
- [ ] Works in Chrome (primary target)
- [ ] Works in Safari (webkit prefix)
- [ ] Graceful fallback if unsupported
- [ ] Handles permission denial
- [ ] Auto-restarts after silence
- [ ] Cleans up on unmount

## Token Budget: ~40k tokens
`,
    labels: ["feature", "core"],
    priority: 1,
    estimate: 4
  },

  {
    title: "[Phase 4] Game State Hook",
    description: `## Objective
Create comprehensive game state management hook.

## File to Create
- src/hooks/useGame.ts

## Hook Implementation
\`\`\`typescript
export function useGame() {
  const [game, setGame] = useState<GameState>(initialState);

  // Initialize new game
  const newGame = (categoryId: CategoryId) => {
    const card = generateCard(categoryId);
    setGame({ ...initialState, card, category: categoryId, status: 'playing' });
  };

  // Fill a square by word
  const fillSquare = (word: string) => {
    // Find square with word, mark as filled
    // Check for bingo
  };

  // Toggle square manually
  const toggleSquare = (row: number, col: number) => {
    // Toggle isFilled state
    // Check for bingo
  };

  // Process transcript
  const processTranscript = (transcript: string) => {
    const words = detectWordsWithAliases(transcript, cardWords, filledWords);
    words.forEach(fillSquare);
  };

  return {
    game,
    newGame,
    fillSquare,
    toggleSquare,
    processTranscript,
  };
}
\`\`\`

## State Updates
- Use immutable updates
- Calculate filledCount after changes
- Store filledAt timestamp
- Mark isAutoFilled for speech detections

## Acceptance Criteria
- [ ] State updates correctly
- [ ] Bingo detection triggers
- [ ] Manual toggle works
- [ ] Speech detection fills squares
- [ ] No duplicate fills

## Token Budget: ~35k tokens
`,
    labels: ["feature", "core"],
    priority: 1,
    estimate: 3
  },

  {
    title: "[Phase 4] localStorage Persistence",
    description: `## Objective
Implement game state persistence using localStorage.

## Files to Create
- src/hooks/useLocalStorage.ts
- src/hooks/useBingoDetection.ts

## useLocalStorage Hook
\`\`\`typescript
export function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch { /* ignore */ }
  }, [key, value]);

  return [value, setValue] as const;
}
\`\`\`

## useBingoDetection Hook
\`\`\`typescript
export function useBingoDetection(card: BingoCard | null) {
  const [winningLine, setWinningLine] = useState<WinningLine | null>(null);
  const [closestToWin, setClosestToWin] = useState<{ needed: number; line: string } | null>(null);

  useEffect(() => {
    if (!card) return;
    setWinningLine(checkForBingo(card));
    setClosestToWin(getClosestToWin(card));
  }, [card]);

  return { winningLine, closestToWin };
}
\`\`\`

## Persistence Keys
- 'meeting-bingo-game': Current game state
- 'meeting-bingo-stats': Win statistics (future)

## Acceptance Criteria
- [ ] Game persists on refresh
- [ ] SSR-safe (check window exists)
- [ ] Handles parse errors gracefully
- [ ] Bingo detection runs on card changes

## Token Budget: ~25k tokens
`,
    labels: ["feature", "core"],
    priority: 2,
    estimate: 2
  },

  // ============================================================================
  // PHASE 5: INTEGRATION & POLISH
  // ============================================================================
  {
    title: "[Phase 5] App Integration & Navigation",
    description: `## Objective
Wire up all components in the main App with screen navigation.

## File to Modify
- src/App.tsx

## Screen Flow
\`\`\`
landing → category → game → win
                ↑         │
                └─────────┘ (play again)
\`\`\`

## App Implementation
\`\`\`typescript
type Screen = 'landing' | 'category' | 'game' | 'win';

export default function App() {
  const [screen, setScreen] = useState<Screen>('landing');
  const [game, setGame] = useState<GameState>(initialState);

  const handleStart = () => setScreen('category');

  const handleCategorySelect = (categoryId: CategoryId) => {
    const card = generateCard(categoryId);
    setGame({ ...initialState, card, category: categoryId, status: 'playing', startedAt: Date.now() });
    setScreen('game');
  };

  const handleWin = (winningLine: WinningLine, winningWord: string) => {
    setGame(prev => ({ ...prev, status: 'won', completedAt: Date.now(), winningLine, winningWord }));
    setScreen('win');
  };

  const handlePlayAgain = () => setScreen('category');
  const handleBackToHome = () => { setGame(initialState); setScreen('landing'); };

  return (
    <div className="min-h-screen bg-gray-50">
      {screen === 'landing' && <LandingPage onStart={handleStart} />}
      {screen === 'category' && <CategorySelect onSelect={handleCategorySelect} onBack={handleBackToHome} />}
      {screen === 'game' && game.card && <GameBoard game={game} setGame={setGame} onWin={handleWin} />}
      {screen === 'win' && <WinScreen game={game} onPlayAgain={handlePlayAgain} onHome={handleBackToHome} />}
    </div>
  );
}
\`\`\`

## Acceptance Criteria
- [ ] Full navigation flow works
- [ ] State preserved between screens
- [ ] Back navigation works
- [ ] Play again resets correctly

## Token Budget: ~30k tokens
`,
    labels: ["feature", "frontend"],
    priority: 1,
    estimate: 3
  },

  {
    title: "[Phase 5] Error Handling & Polish",
    description: `## Objective
Add error boundaries, responsive polish, and final touches.

## Files to Create
- src/components/ErrorBoundary.tsx

## ErrorBoundary
\`\`\`typescript
class ErrorBoundary extends React.Component<Props, State> {
  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-screen">
          <h1>Something went wrong</h1>
          <button onClick={() => window.location.reload()}>Reload</button>
        </div>
      );
    }
    return this.props.children;
  }
}
\`\`\`

## Responsive Polish
- Mobile: stack layout, larger touch targets
- Tablet: side-by-side card and transcript
- Desktop: centered content, max-width

## Final Touches
- Loading states
- Empty states
- Focus management
- Keyboard shortcuts (space to toggle listening)

## Acceptance Criteria
- [ ] Errors don't crash app
- [ ] Mobile layout works
- [ ] Keyboard navigation complete
- [ ] No console errors

## Token Budget: ~25k tokens
`,
    labels: ["feature", "frontend"],
    priority: 2,
    estimate: 3
  },

  // ============================================================================
  // PHASE 6: DOCKER VERIFICATION
  // ============================================================================
  {
    title: "[Phase 6] Docker Development Build",
    description: `## Objective
Verify Docker development build works correctly.

## Steps
1. Build dev container
\`\`\`bash
docker compose --profile dev build
\`\`\`

2. Start container
\`\`\`bash
docker compose --profile dev up -d
\`\`\`

3. Install dependencies
\`\`\`bash
docker exec meeting-bingo-dev-1 npm install
\`\`\`

4. Run checks
\`\`\`bash
docker exec meeting-bingo-dev-1 npm run typecheck
docker exec meeting-bingo-dev-1 npm run build
docker exec meeting-bingo-dev-1 npm test
\`\`\`

5. Verify dev server
- Open http://localhost:3000
- Test hot reload (edit file, see change)

## Acceptance Criteria
- [ ] Container builds successfully
- [ ] npm install succeeds
- [ ] TypeScript compiles
- [ ] Vite dev server runs
- [ ] Hot reload works
- [ ] Tests pass in container

## Token Budget: ~20k tokens
`,
    labels: ["chore", "infrastructure", "testing"],
    priority: 1,
    estimate: 2
  },

  {
    title: "[Phase 6] Docker Production Build",
    description: `## Objective
Verify Docker production build and nginx serving.

## Steps
1. Build prod container
\`\`\`bash
docker compose --profile prod build
\`\`\`

2. Start production
\`\`\`bash
docker compose --profile prod up -d
\`\`\`

3. Verify
- Open http://localhost:80
- Test all routes (/, /game, etc.)
- Verify SPA routing (refresh on /game should work)
- Check health endpoint (/health)

## Health Check
\`\`\`bash
curl -s http://localhost:80/health
# Should return: "healthy"
\`\`\`

## Nginx Configuration Verification
- Gzip compression enabled
- Security headers present
- Static asset caching (1 year)
- SPA fallback to index.html

## Acceptance Criteria
- [ ] Multi-stage build completes
- [ ] Nginx serves static files
- [ ] SPA routing works (refresh test)
- [ ] Health check passes
- [ ] No console errors
- [ ] Assets load quickly

## Token Budget: ~20k tokens
`,
    labels: ["chore", "infrastructure", "testing"],
    priority: 1,
    estimate: 2
  },

  // ============================================================================
  // PHASE 7: VERCEL DEPLOYMENT
  // ============================================================================
  {
    title: "[Phase 7] Vercel Configuration",
    description: `## Objective
Configure project for Vercel deployment.

## Files to Create
- vercel.json
- .env.example

## vercel.json
\`\`\`json
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "framework": "vite",
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ],
  "headers": [
    {
      "source": "/assets/(.*)",
      "headers": [
        { "key": "Cache-Control", "value": "public, max-age=31536000, immutable" }
      ]
    }
  ]
}
\`\`\`

## .env.example
\`\`\`
# Meeting Bingo Environment Variables
# No secrets required - app is 100% client-side

VITE_APP_NAME=Meeting Bingo
VITE_APP_URL=https://meetingbingo.vercel.app
\`\`\`

## Deployment Steps
1. Connect GitHub repo to Vercel
2. Configure build settings (auto-detected for Vite)
3. Deploy
4. Test production URL

## Acceptance Criteria
- [ ] vercel.json valid
- [ ] SPA rewrites configured
- [ ] Asset caching headers set
- [ ] Deploy succeeds

## Token Budget: ~15k tokens
`,
    labels: ["chore", "infrastructure"],
    priority: 1,
    estimate: 2
  },

  {
    title: "[Phase 7] GitHub Actions CI/CD (Optional)",
    description: `## Objective
Set up GitHub Actions for CI/CD.

## Files to Create
- .github/workflows/ci.yml
- .github/workflows/deploy.yml

## ci.yml (on PR)
\`\`\`yaml
name: CI
on:
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'
      - run: npm ci
      - run: npm run typecheck
      - run: npm run lint
      - run: npm test
      - run: npm run build
\`\`\`

## deploy.yml (on push to main)
\`\`\`yaml
name: Deploy
on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
      - run: npm ci
      - run: npm run build
      - uses: amondnet/vercel-action@v25
        with:
          vercel-token: \${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: \${{ secrets.ORG_ID }}
          vercel-project-id: \${{ secrets.PROJECT_ID }}
          vercel-args: '--prod'
\`\`\`

## Acceptance Criteria
- [ ] CI runs on PRs
- [ ] Deploy triggers on merge to main
- [ ] All checks pass

## Token Budget: ~20k tokens
`,
    labels: ["chore", "infrastructure"],
    priority: 3,
    estimate: 2
  },

  {
    title: "[Phase 7] Production Verification",
    description: `## Objective
Final verification of Vercel deployment.

## Verification Checklist

### Functionality
- [ ] Landing page loads
- [ ] Category selection works
- [ ] Card generates correctly
- [ ] Manual tap fills squares
- [ ] Speech recognition works (HTTPS required)
- [ ] BINGO detection triggers
- [ ] Win screen displays
- [ ] Confetti plays
- [ ] Share functionality works
- [ ] Play again works

### Performance
- [ ] Lighthouse score > 90
- [ ] First Contentful Paint < 1.5s
- [ ] Time to Interactive < 3s
- [ ] Bundle size < 500KB gzipped

### Cross-Browser
- [ ] Chrome (desktop)
- [ ] Safari (desktop)
- [ ] Firefox (manual mode)
- [ ] Chrome (mobile)
- [ ] Safari (iOS)

### Security
- [ ] HTTPS enabled
- [ ] No mixed content warnings
- [ ] CSP headers (optional)

## Acceptance Criteria
- [ ] All functionality verified
- [ ] Performance targets met
- [ ] Works on target browsers
- [ ] No console errors

## Token Budget: ~15k tokens
`,
    labels: ["testing", "infrastructure"],
    priority: 1,
    estimate: 2
  }
];

// ============================================================================
// MAIN EXECUTION
// ============================================================================

async function main() {
  console.log('='.repeat(60));
  console.log('Meeting Bingo - Linear Project Setup');
  console.log('='.repeat(60));
  console.log('');

  // Get user info
  const me = await client.viewer;
  const org = await me.organization;
  console.log(`Logged in as: ${me.name} (${org?.name})`);
  console.log('');

  // Get team
  const teams = await client.teams();
  if (teams.nodes.length === 0) {
    console.error('[ERROR] No teams found');
    process.exit(1);
  }
  const team = teams.nodes[0];
  console.log(`Using team: ${team.name} (${team.key})`);
  console.log('');

  // Step 1: Create Initiative
  console.log('Step 1: Creating initiative...');
  const initResult = await client.createInitiative({
    name: PROJECT_CONFIG.initiative.name,
    description: PROJECT_CONFIG.initiative.description,
    ownerId: me.id
  });
  const initiative = await initResult.initiative;
  if (!initiative) {
    console.error('[ERROR] Failed to create initiative');
    process.exit(1);
  }
  console.log(`  ✓ Created: ${initiative.name}`);
  console.log(`  URL: ${initiative.url || 'N/A'}`);
  console.log('');

  // Step 2: Create Project
  console.log('Step 2: Creating project...');
  const projResult = await client.createProject({
    name: PROJECT_CONFIG.project.name,
    description: PROJECT_CONFIG.project.description,
    teamIds: [team.id],
    initiativeIds: [initiative.id]
  });
  const project = await projResult.project;
  if (!project) {
    console.error('[ERROR] Failed to create project');
    process.exit(1);
  }
  console.log(`  ✓ Created: ${project.name}`);
  console.log(`  URL: ${project.url}`);
  console.log('');

  // Step 3: Set project to Planned
  console.log('Step 3: Setting project status to Planned...');
  await (client as any).updateProject(project.id, { state: 'planned' });
  console.log('  ✓ Project status: Planned');
  console.log('');

  // Step 4: Create Issues
  console.log('Step 4: Creating issues...');
  console.log('');

  const createdIssues: { id: string; identifier: string; title: string }[] = [];

  for (let i = 0; i < ISSUES.length; i++) {
    const issue = ISSUES[i];
    console.log(`  [${i + 1}/${ISSUES.length}] ${issue.title}`);

    // Resolve labels
    const labelIds: string[] = [];
    const labels = await team.labels();
    for (const labelName of issue.labels) {
      const label = labels.nodes.find(l => l.name.toLowerCase() === labelName.toLowerCase());
      if (label) {
        labelIds.push(label.id);
      } else {
        console.log(`    [WARN] Label not found: ${labelName}`);
      }
    }

    // Create parent issue
    const result = await client.createIssue({
      teamId: team.id,
      projectId: project.id,
      title: issue.title,
      description: issue.description,
      priority: issue.priority,
      ...(issue.estimate && { estimate: issue.estimate }),
      ...(labelIds.length > 0 && { labelIds })
    });

    const created = await result.issue;
    if (!created) {
      console.log(`    [ERROR] Failed to create issue`);
      continue;
    }

    createdIssues.push({ id: created.id, identifier: created.identifier, title: created.title });
    console.log(`    ✓ ${created.identifier}`);

    // Create sub-issues if defined
    if (issue.subIssues && issue.subIssues.length > 0) {
      for (const subIssue of issue.subIssues) {
        // Resolve sub-issue labels
        const subLabelIds: string[] = [];
        for (const labelName of subIssue.labels) {
          const label = labels.nodes.find(l => l.name.toLowerCase() === labelName.toLowerCase());
          if (label) subLabelIds.push(label.id);
        }

        const subResult = await client.createIssue({
          teamId: team.id,
          projectId: project.id,
          parentId: created.id,
          title: subIssue.title,
          description: subIssue.description,
          priority: subIssue.priority,
          ...(subLabelIds.length > 0 && { labelIds: subLabelIds })
        });

        const subCreated = await subResult.issue;
        if (subCreated) {
          console.log(`      ↳ ${subCreated.identifier}: ${subIssue.title}`);
        }
      }
    }
  }

  console.log('');

  // Step 5: Create Project Update
  console.log('Step 5: Creating project update...');
  const updateBody = `## Project Initialized

The Meeting Bingo implementation project has been set up with all phases and issues.

### Summary
- **Total Issues**: ${createdIssues.length}
- **Phases**: 7
- **Target**: Docker local build → Vercel deployment

### Phases
1. Foundation & Setup
2. Core Game Logic
3. UI Components
4. Speech Recognition
5. Integration & Polish
6. Docker Verification
7. Vercel Deployment

### Next Steps
1. Begin Phase 1: Project Foundation
2. Set up development environment
3. Create base files and configurations

### Resources
- Architecture Plan: meeting-bingo-architecture.md
- PRD: meeting-bingo-prd.md
- Implementation Plan: docs/implementation/IMPLEMENTATION_PLAN.md
`;

  const updateResult = await client.createProjectUpdate({
    projectId: project.id,
    body: updateBody,
    health: ProjectUpdateHealthType.OnTrack
  });
  const update = await updateResult.projectUpdate;
  if (update) {
    console.log(`  ✓ Project update created`);
    console.log(`  URL: ${update.url}`);
  }
  console.log('');

  // Step 6: Add resource links
  console.log('Step 6: Adding resource links...');

  const links = [
    { url: 'file://meeting-bingo-architecture.md', label: 'Architecture Plan' },
    { url: 'file://meeting-bingo-prd.md', label: 'Product Requirements Document' },
    { url: 'file://docs/implementation/IMPLEMENTATION_PLAN.md', label: 'Implementation Plan' },
  ];

  // Note: External links require absolute URLs. For local files, we'll skip or use placeholder
  console.log('  [INFO] Resource links require absolute URLs for Linear.');
  console.log('  [INFO] Add links manually once deployed to a URL.');
  console.log('');

  // Summary
  console.log('='.repeat(60));
  console.log('SETUP COMPLETE');
  console.log('='.repeat(60));
  console.log('');
  console.log('Initiative:', initiative.name);
  console.log('Project:', project.name);
  console.log('Total Issues:', createdIssues.length);
  console.log('');
  console.log('Project URL:', project.url);
  console.log('');
  console.log('Next: Start working on Phase 1 issues!');
}

main().catch(error => {
  console.error('\n[ERROR]', error.message);
  process.exit(1);
});
