# Meeting Bingo - Linear Project Structure

## Quick Setup

```bash
# 1. Set your Linear API key
export LINEAR_API_KEY="lin_api_your_key_here"

# 2. Install dependencies (if needed)
cd .claude/skills/linear && npm install

# 3. Run the setup script
npx tsx scripts/setup-linear-project.ts
```

---

## Project Hierarchy

```
Initiative: Meeting Bingo MVP
└── Project: Meeting Bingo: React + Vite Implementation
    ├── [Phase 1] Project Foundation & Setup
    │   ├── Create package.json and install dependencies
    │   ├── Configure TypeScript (tsconfig.json)
    │   ├── Configure Vite (vite.config.ts)
    │   └── Set up Tailwind CSS
    │
    ├── [Phase 1] Type Definitions & Data Models
    ├── [Phase 1] Buzzword Category Data
    │
    ├── [Phase 2] Card Generation Logic
    │   ├── Implement Fisher-Yates shuffle function
    │   └── Implement generateCard function
    │
    ├── [Phase 2] Bingo Win Detection
    ├── [Phase 2] Word Detection Logic
    ├── [Phase 2] Utility Functions & Share Logic
    ├── [Phase 2] Unit Tests for Core Logic
    │
    ├── [Phase 3] Base UI Components
    ├── [Phase 3] Landing & Category Pages
    ├── [Phase 3] Bingo Card Components
    ├── [Phase 3] Game Board & Controls
    ├── [Phase 3] Win Screen & Celebration
    │
    ├── [Phase 4] Speech Recognition Hook
    ├── [Phase 4] Game State Hook
    ├── [Phase 4] localStorage Persistence
    │
    ├── [Phase 5] App Integration & Navigation
    ├── [Phase 5] Error Handling & Polish
    │
    ├── [Phase 6] Docker Development Build
    ├── [Phase 6] Docker Production Build
    │
    ├── [Phase 7] Vercel Configuration
    ├── [Phase 7] GitHub Actions CI/CD (Optional)
    └── [Phase 7] Production Verification
```

---

## Issue Summary

| Phase | Issues | Sub-Issues | Token Budget | Focus Area |
|-------|--------|------------|--------------|------------|
| 1 | 3 | 4 | ~65k | Foundation |
| 2 | 5 | 2 | ~145k | Core Logic |
| 3 | 5 | 0 | ~190k | UI |
| 4 | 3 | 0 | ~100k | Speech |
| 5 | 2 | 0 | ~55k | Integration |
| 6 | 2 | 0 | ~40k | Docker |
| 7 | 3 | 0 | ~50k | Deployment |
| **Total** | **23** | **6** | **~645k** | |

---

## Labels Used

### Type Labels (one per issue)
| Label | Usage |
|-------|-------|
| `feature` | New functionality |
| `chore` | Maintenance, setup |
| `testing` | Test coverage |

### Domain Labels (1-2 per issue)
| Label | Usage |
|-------|-------|
| `core` | Business logic |
| `frontend` | UI components |
| `infrastructure` | Docker, Vercel, CI/CD |

---

## Agent Routing by Phase

| Phase | Primary Agents | Focus |
|-------|---------------|-------|
| 1 | `coder`, `architect` | Setup & config |
| 2 | `coder`, `tester` | Game logic |
| 3 | `coder`, `reviewer` | UI components |
| 4 | `coder`, `tester` | Speech API |
| 5 | `coder`, `reviewer` | Integration |
| 6 | `coder`, `tester` | Docker |
| 7 | `cicd-engineer`, `tester` | Deployment |

---

## Execution Order

### Critical Path (P1)
```
1.1 Project Setup
  ↓
1.2 Type Definitions → 2.1 Card Generator
  ↓                      ↓
1.3 Category Data   → 2.2 Bingo Checker
                        ↓
                    2.3 Word Detector
                        ↓
3.4 BingoSquare → 3.5 BingoCard → 3.8 GameBoard
                        ↓
4.1 Speech Hook → 4.2 Game Hook
                        ↓
5.1 App Integration
                        ↓
6.1 Docker Dev → 6.2 Docker Prod
                        ↓
7.1 Vercel Config → 7.3 Verification
```

### Parallel Tracks
- **Track A**: Core logic (Phase 2)
- **Track B**: UI components (Phase 3)
- **Track C**: Testing (can run parallel after Phase 2)

---

## Swarm Execution

### Initialize
```bash
npx @claude-flow/cli@latest swarm init --topology hierarchical --max-agents 8 --strategy specialized
```

### Phase Execution
```bash
# Start Phase 1
npx @claude-flow/cli@latest hooks pre-task --description "Phase 1: Project Foundation"

# Monitor
npx @claude-flow/cli@latest swarm status
```

### Issue Status Updates
```bash
# Mark issues in progress
npx tsx .claude/skills/linear/scripts/linear-ops.ts wip ENG-XXX

# Mark issues done
npx tsx .claude/skills/linear/scripts/linear-ops.ts done ENG-XXX ENG-YYY
```

---

## Project Update Template

After completing each phase, create a project update:

```bash
npx tsx .claude/skills/linear/scripts/linear-ops.ts create-project-update "Meeting Bingo" "## Phase X Complete

### Completed
- Issue 1: Description
- Issue 2: Description

### Metrics
- Tests: X passing
- Coverage: X%
- Build time: Xs

### Next Phase
- Phase Y: Description
"
```

---

## Resources

| Document | Path |
|----------|------|
| Architecture | `meeting-bingo-architecture.md` |
| PRD | `meeting-bingo-prd.md` |
| Implementation Plan | `docs/implementation/IMPLEMENTATION_PLAN.md` |
| Linear Setup Script | `scripts/setup-linear-project.ts` |

---

## Manual Setup (Alternative)

If the script doesn't work, create manually:

1. **Create Initiative**
   ```bash
   npx tsx .claude/skills/linear/scripts/linear-ops.ts create-initiative "Meeting Bingo MVP" "Build and deploy Meeting Bingo"
   ```

2. **Create Project**
   ```bash
   npx tsx .claude/skills/linear/scripts/linear-ops.ts create-project "Meeting Bingo: React + Vite" "Meeting Bingo MVP"
   ```

3. **Create Issues** (repeat for each)
   ```bash
   npx tsx .claude/skills/linear/scripts/linear-ops.ts create-issue "Meeting Bingo" "[Phase 1] Project Foundation" "Description..." --priority 1 --labels feature,infrastructure
   ```

4. **Create Sub-Issues**
   ```bash
   npx tsx .claude/skills/linear/scripts/linear-ops.ts create-sub-issue ENG-XXX "Sub-task title" "Description..."
   ```

5. **Set Project Status**
   ```bash
   npx tsx .claude/skills/linear/scripts/linear-ops.ts project-status "Meeting Bingo" planned
   ```
