Great. We now have enough information to lock the product direction.

# PRD v1.0 — Interactive Processor Architecture Explorer

**Working title:** **Interactive Processor Architecture Explorer**
**Short name:** **PipeSim**
**Subtitle:** *Addressing Modes, Registers, Instruction Pipelining & Pipeline Hazards*

**Build window:** 10 days
**Team:** 5 advanced developers
**Stack:** Next.js 16.2 + TypeScript + Tailwind CSS + shadcn/ui + Motion
**Deployment:** Vercel
**Backend:** None
**Database:** None
**Primary device:** Desktop/laptop/projector
**Secondary:** Tablet/mobile responsive
**Presentation duration:** 10–12 minutes
**Primary showcase:** 5-stage pipeline + automatic hazard detection/stalls

The academic content below is based on your uploaded lecture slide.  The second uploaded file proposes the same general interactive direction and 5-member division. 

---

# 1. Product Vision

Build a **single-page interactive presentation portal** that turns the entire Lecture 05 material into a live CPU architecture laboratory.

It should not feel like:

> "We converted our PowerPoint into a website."

It should feel like:

> **"We built a small interactive processor simulator to teach the concepts in our lecture."**

The instructor should be able to see the theory, manipulate values, run instructions, observe pipeline stages, create hazards, and understand stalls—all from one polished interface.

---

# 2. Core Product Principle

Every major theoretical concept should have this pattern:

**Explain → Visualize → Interact → Simulate**

For example:

### Data Hazard

Instead of:

> RAW means Read After Write.

The portal should allow:

```text
ADD R1, R2, R3
SUB R4, R1, R2
```

Then automatically identify:

```text
RAW dependency

ADD → produces R1
SUB → requires R1

Therefore:
SUB must wait
```

Then show the actual stalled pipeline.

That's the fundamental difference between your portal and a slide deck.

---

# 3. Academic Scope

The portal must cover the complete supplied lecture.

## Chapter 1 — Addressing Techniques

Must cover:

* Immediate
* Direct
* Indirect
* Register
* Register Indirect
* Displacement
* Stack
* Effective Address
* Virtual address / physical address relationship
* MMU concept

The source explains that addressing techniques involve trade-offs involving address range/flexibility, memory references, and address-calculation complexity. 

---

## Chapter 2 — Register Organization

Must cover:

### User-visible registers

* Data registers
* Address registers
* Segment pointers
* Index registers
* Stack pointer

### Control/status registers

* PC
* IR
* MAR
* MBR
* PSW

### PSW

* Sign
* Zero
* Carry
* Equal
* Overflow
* Interrupt Enable/Disable
* Supervisor

These categories and definitions should stay aligned with the supplied lecture. 

---

# 4. Chapter 3 — Instruction Pipelining

Must cover:

* Assembly-line analogy
* Laundry example
* Sequential vs pipelined execution
* 2-stage instruction pipeline
* Instruction prefetch / fetch overlap
* Limitations of 2-stage pipeline
* 5-stage instruction pipeline

### Five stages

```text
IF → ID → OF → IE → W/O
```

Where:

```text
IF = Instruction Fetch
ID = Instruction Decode
OF = Operands Fetch
IE = Instruction Execute
W/O = Store/Write Operand
```

These stages and descriptions come directly from the source. 

---

# 5. Chapter 4 — Pipeline Hazards

Must cover:

### Resource hazard

Also referred to as structural hazard.

### Data hazard

* RAW
* WAR
* WAW

### Control hazard

Also called branch hazard.

The supplied lecture specifically defines these three major hazard categories and explains the three data dependency types. 

---

# 6. Information Architecture

I recommend one primary route:

```text
/
```

Everything exists within this experience.

Internally, you can structure it into sections:

```text
/
├── Hero
├── Addressing Lab
├── Register Lab
├── Pipeline Introduction
├── Laundry Simulation
├── Pipeline Studio
├── Hazard Laboratory
└── Summary
```

You don't need:

```text
/about
/team
/login
/dashboard
/profile
/settings
```

They don't contribute to your presentation.

---

# 7. Landing / Hero

The first screen should immediately communicate what you've built.

### Hero content

**Interactive Processor Architecture Explorer**

> Explore how a processor addresses data, organizes registers, executes instructions through a pipeline, and handles pipeline hazards.

Primary CTA:

**Launch Interactive Lab**

Secondary CTA:

**Presentation Mode**

---

## Hero visual

Rather than a generic CPU illustration, show a **mini animated pipeline**:

```text
          PROCESSOR PIPELINE

ADD ───► IF ───► ID ───► OF ───► IE ───► W
             ╲
SUB ──────────► IF ───► ID ───► OF ───► IE ───► W
```

The animation immediately establishes what the project does.

---

# 8. Persistent Navigation

Desktop:

```text
┌─────────────────────────────────────────────────────────────┐
│ PIPE•SIM    Addressing   Registers   Pipeline   Hazards     │
│                                                Presentation │
└─────────────────────────────────────────────────────────────┘
```

Keep it compact.

The active section should be obvious.

---

# 9. Chapter Navigation

Use a visual progress indicator:

```text
01 ───── 02 ───── 03 ───── 04
Address   Registers Pipeline  Hazards
```

Clicking a chapter jumps to it.

During Presentation Mode this becomes:

```text
01 / 04
```

---

# 10. Addressing Mode Lab

## Layout

```text
┌─────────────────────────────────────────────────────────────┐
│ ADDRESSING TECHNIQUES                                      │
│                                                             │
│ Select Mode                                                 │
│ [Immediate] [Direct] [Indirect] [Register]                 │
│ [Reg Indirect] [Displacement] [Stack]                      │
│                                                             │
├─────────────────────────┬───────────────────────────────────┤
│ Instruction             │ Processor State                   │
│                         │                                   │
│ ADD A, 5                │ R1       100                     │
│                         │ R2       200                     │
│ Operand                 │                                   │
│ 5                       │ Memory                            │
│                         │ 100 → 500                         │
│ Effective Address       │ 200 → 700                         │
│ —                       │                                   │
└─────────────────────────┴───────────────────────────────────┘
```

---

# 11. Addressing Simulation Model

The user changes:

* addressing mode
* register values
* memory values
* instruction operands

The simulation recalculates the displayed result.

For each mode, display:

```text
Instruction
Operand
Effective Address
Memory References
Explanation
```

Where applicable.

Do **not** invent unsupported academic formulas. The portal should explain the supplied lecture's concepts and examples faithfully.

---

# 12. Addressing Mode Visualization

Use animated arrows.

Example conceptually:

```text
Instruction
     │
     ▼
Operand ───────► CPU
```

For memory-based addressing:

```text
Instruction
     │
     ▼
Address
     │
     ▼
Memory
     │
     ▼
Operand
```

For MMU:

```text
Virtual Address
       │
       ▼
      MMU
       │
       ▼
Physical Address
       │
       ▼
     Memory
```

The source explicitly states that physical mapping is handled by the MMU and is invisible to the programmer. 

---

# 13. Register Lab

The register lab should look like a simplified CPU control panel.

```text
┌─────────────────────────────────────────────────────────────┐
│ REGISTER ORGANIZATION                                      │
│                                                             │
│ USER VISIBLE             CONTROL / STATUS                   │
│                                                             │
│ R1  100                  PC   0040                          │
│ R2  200                  IR   ADD R1,R2,R3                  │
│ R3   50                  MAR  1000                          │
│                         MBR  00AF                           │
│                                                             │
│                         PSW                                 │
│                         S  0   Z  1   C  0                 │
│                         E  1   O  0                         │
└─────────────────────────────────────────────────────────────┘
```

---

# 14. Register Interaction

The presenter can edit:

```text
R1
R2
R3
```

and run an operation.

The interface visually demonstrates that registers can reduce main-memory references, matching the lecture's explanation of user-visible registers. 

---

# 15. PC / IR / MAR / MBR Visualization

Have an optional **"Trace Instruction"** interaction.

Example:

```text
START

PC
 ↓
Fetch instruction
 ↓
IR
 ↓
MAR
 ↓
MBR
 ↓
Execute
```

Use Motion for transitions.

This is a presentation visual, not intended to model every internal CPU implementation detail.

---

# 16. PSW Interaction

Display the flags prominently:

```text
SIGN        ●
ZERO        ●
CARRY       ○
EQUAL       ●
OVERFLOW    ○
```

After supported operations, update the relevant state.

The source lists these as common PSW fields/flags. 

---

# 17. Laundry Pipeline

This should be an interactive bridge between the abstract idea and CPU pipeline.

## Default

Four loads.

```text
         Wash    Dry    Fold

Load 1   ████ → ████ → ████
Load 2          ████ → ████ → ████
Load 3                 ████ → ████ → ████
Load 4                        ████ → ████ → ████
```

Controls:

```text
▶ Play
⏸ Pause
Step
Reset
```

---

# 18. Laundry Performance Comparison

Display:

```text
SEQUENTIAL

4 × 90 minutes
= 360 minutes
= 6 hours
```

and:

```text
PIPELINED

2.5 hours
```

These are the exact performance values supplied in the lecture. 

---

# 19. Pipeline Studio — Hero Feature

This is the heart of the application.

## Input

```text
Instruction Editor

1  ADD  R1, R2, R3
2  SUB  R4, R3, R2
3  MULT R5, R6, R7
```

Buttons:

```text
Run
Step
Pause
Reset
```

---

# 20. Instruction Set

Keep the supported set intentionally controlled.

### Initial supported operations

```text
ADD
SUB
MULT
LOAD
STORE
BEQ
```

This gives you arithmetic, memory, and control-flow examples without pretending to be a complete assembly language.

---

# 21. Pipeline Configuration

```text
Pipeline Stages

○ 2 Stage
● 5 Stage
```

Five stage:

```text
IF → ID → OF → IE → W
```

Two stage:

```text
FETCH → EXECUTE
```

---

# 22. Pipeline Timeline

The simulator generates a real cycle timeline.

Example:

```text
             Cycle
             1    2    3    4    5    6    7

ADD          IF   ID   OF   IE   W

SUB               IF   ID   OF   IE   W

MULT                   IF   ID   OF   IE   W
```

The source provides essentially this example and timing structure. 

---

# 23. Live Cycle Engine

When the presenter presses:

**Step**

the simulation advances exactly one cycle.

Example:

```text
Cycle 3 / 7
```

and the active instruction cards move.

This is better for presentation than relying entirely on an automatic animation.

---

# 24. Auto Play

Press:

**Run**

and the simulator automatically advances.

Provide a speed selector:

```text
Speed
0.5×  1×  1.5×  2×
```

This allows the presenter to slow down when explaining something.

---

# 25. Pipeline Statistics

At the end:

```text
INSTRUCTIONS        3
CYCLES              7
PIPELINE STAGES     5
STALLS              0
THROUGHPUT          —
```

Avoid presenting unsupported theoretical metrics unless the simulator can calculate them correctly.

---

# 26. Automatic Dependency Engine

This is where the project becomes technically interesting.

For every instruction:

```text
Sources
Destinations
```

are extracted.

Example:

```text
ADD R1,R2,R3

Reads:  R2, R3
Writes: R1
```

Then:

```text
SUB R4,R1,R2

Reads:  R1, R2
Writes: R4
```

The engine detects:

```text
ADD writes R1
SUB reads R1

→ RAW
```

---

# 27. Hazard Laboratory

Display a dedicated diagnostic panel:

```text
PIPELINE DIAGNOSTICS

⚠ 1 Hazard Detected

Type
RAW — True Dependency

Producer
ADD R1,R2,R3

Consumer
SUB R4,R1,R2

Dependency
R1

Stalls
2
```

Then highlight the corresponding pipeline cells.

---

# 28. RAW

Use the supplied example:

```assembly
ADD R1, R2, R3
SUB R4, R1, R2
MULT R5, R6, R7
```

The source shows the resulting stall behavior. 

The simulator should reproduce that behavior.

---

# 29. WAR

Provide a controlled example.

The portal should explain:

```text
Instruction A reads X
Instruction B writes X

Potential anti-dependency
```

Do not claim that every simple five-stage in-order configuration necessarily produces a WAR stall. The simulator should distinguish **hazard type** from **whether this particular pipeline configuration actually needs a stall**.

That distinction is important for correctness.

---

# 30. WAW

Similarly:

```text
Instruction A writes X
Instruction B writes X
```

Display the output dependency and explain the ordering issue.

Again, the engine should determine whether the configured pipeline actually requires serialization.

---

# 31. Resource Hazard

Create a resource model:

```text
Instruction 1 ─┐
               ├──► ALU
Instruction 2 ─┘
```

If the configured architecture only provides one relevant execution resource:

```text
⚠ Resource Hazard

Both instructions require ALU
```

Then show the stall.

The source describes this as two or more instructions requiring the same resource. 

---

# 32. Control Hazard

Support:

```text
BEQ
```

Visualization:

```text
BEQ
 │
 ├── predicted path
 │
 └── actual path
```

If the branch changes the instruction flow:

```text
Wrong instructions
      ↓
   Discard
      ↓
Target instruction
```

This represents the supplied lecture's description of branch/control hazards. 

---

# 33. Dependency Visualization

This is a major innovation opportunity.

When the user selects an instruction:

```text
SUB R4,R1,R2
```

highlight:

```text
ADD R1,R2,R3
      │
      │ produces R1
      ▼
SUB R4,R1,R2
      ▲
      │ requires R1
```

This makes the dependency obvious even to someone who doesn't understand pipeline timing yet.

---

# 34. Presentation Mode

This should be a **first-class feature**, not an afterthought.

Normal mode:

```text
Navigation
Controls
Explanations
Simulation
```

Presentation mode:

```text
Full screen
Large typography
Minimal controls
Current chapter
Simulation
Previous / Next
```

---

# 35. Presentation Mode Controls

Keyboard shortcuts:

| Key     | Action            |
| ------- | ----------------- |
| `→`     | Next section      |
| `←`     | Previous section  |
| `Space` | Play/Pause        |
| `S`     | Step simulation   |
| `R`     | Reset             |
| `P`     | Presentation mode |

Add an on-screen hint initially:

> Press `?` for keyboard controls.

---

# 36. Presentation Navigation

The entire 10–12 minute presentation should be designed as one continuous journey.

Recommended sequence:

```text
00:00 — Hero
00:30 — Addressing Modes
02:30 — Registers / MMU
04:30 — Pipeline concept
06:00 — 5-stage pipeline
08:00 — Hazards
10:30 — Final summary
```

This is approximate; each speaker can naturally take around 2 minutes.

---

# 37. Five-Member Presentation Mapping

You asked not to show team details on the website, so this division is **presentation planning only**.

### Member 1

**Addressing Techniques**

Interactive moment:

> Change addressing mode and demonstrate how operand/address handling changes.

### Member 2

**Effective Address + Registers**

Interactive moment:

> Change register/memory values and demonstrate the register/MMU model.

### Member 3

**Pipelining Concept**

Interactive moment:

> Run the laundry pipeline and compare sequential vs pipelined execution.

### Member 4

**Five-Stage Pipeline**

Interactive moment:

> Enter three instructions and step through cycles.

### Member 5

**Pipeline Hazards**

Interactive moment:

> Enter dependent instructions and allow the engine to detect the RAW hazard and show stalls.

This follows the structure suggested in the second uploaded file while tightening it around the actual simulation experience. 

---

# 38. Visual Design System

You selected **Modern University**.

I recommend:

### Background

Very light neutral.

### Primary

Academic blue.

### Secondary

Slate/indigo tones.

### Typography

Modern sans-serif with strong hierarchy.

### Cards

Subtle borders.

Small radius.

Minimal shadows.

### Avoid

* neon cyberpunk
* excessive gradients
* excessive glassmorphism
* gaming UI
* excessive emoji
* giant decorative CPU graphics

The product should look like something a university could actually use.

---

# 39. Animation System

Use **Motion** selectively.

Animations should communicate state changes.

### Good animations

* instruction moving between pipeline stages
* register value changing
* dependency line appearing
* stall appearing
* MMU address translation
* laundry load movement
* section transitions

### Avoid

* animations on every card
* bouncing buttons
* decorative particle effects
* long page transitions

The simulator should feel fast.

---

# 40. Component Architecture

Suggested structure:

```text
src/
├── app/
│   ├── page.tsx
│   ├── layout.tsx
│   └── globals.css
│
├── components/
│   ├── presentation/
│   ├── addressing/
│   ├── registers/
│   ├── laundry/
│   ├── pipeline/
│   ├── hazards/
│   ├── navigation/
│   └── ui/
│
├── simulation/
│   ├── addressing/
│   ├── registers/
│   ├── pipeline/
│   └── hazards/
│
├── lib/
│   ├── constants.ts
│   ├── utils.ts
│   └── validation.ts
│
└── types/
    ├── addressing.ts
    ├── instruction.ts
    ├── pipeline.ts
    └── hazard.ts
```

The important point is to **separate simulation logic from React components**.

---

# 41. Simulation Architecture

Do not put pipeline calculations directly inside UI components.

Use:

```text
Input
 ↓
Parser
 ↓
Instruction Model
 ↓
Dependency Analyzer
 ↓
Hazard Analyzer
 ↓
Pipeline Scheduler
 ↓
Simulation Timeline
 ↓
UI
```

This allows you to test the CPU logic independently.

---

# 42. Simulation Timeline

The pipeline engine should produce something conceptually like:

```text
cycle 1
  ADD: IF

cycle 2
  ADD: ID
  SUB: IF

cycle 3
  ADD: OF
  SUB: ID
  MULT: IF

cycle 4
  ADD: IE
  SUB: STALL
  MULT: STALL
```

The UI simply renders this timeline.

---

# 43. Why this architecture matters

You can then have **three different renderers** using the same simulation:

### Normal pipeline view

Animated cards.

### Academic timing table

Traditional cycle table.

### Presentation view

Large simplified pipeline.

All three are powered by the same engine.

That's a strong technical implementation story for your presentation.

---

# 44. State Management

Because there's no backend, keep state local.

Use React state/context where appropriate.

Potential top-level state:

```text
activeChapter
presentationMode
pipelineMode
instructions
simulationState
currentCycle
simulationSpeed
addressingMode
registerState
memoryState
hazardState
```

Don't introduce Redux unless you actually encounter a need for it.

---

# 45. No Backend

Correct architecture:

```text
Browser
   │
   ├── Simulation Engine
   ├── React State
   ├── Animation
   └── UI
        │
        ▼
     Vercel
```

No API routes are required for the core experience.

---

# 46. Responsive Strategy

Desktop is primary.

At approximately desktop/projector dimensions:

```text
Two-column simulator
```

At tablet:

```text
Two-column → stacked
```

At mobile:

```text
Navigation
↓
Controls
↓
Simulation
↓
Explanation
```

Don't simply shrink the desktop pipeline table until it's unreadable.

For mobile, allow horizontal scrolling for timing diagrams where necessary.

---

# 47. Accessibility

Minimum requirements:

* semantic HTML
* keyboard navigation
* visible focus states
* sufficient contrast
* buttons with accessible labels
* reduced-motion support
* don't rely solely on color for hazard identification

For example, RAW should show:

```text
RAW
Read After Write
```

rather than only displaying a red color.

---

# 48. Performance

Target:

* fast initial load
* minimal JavaScript outside interactive sections
* no unnecessary external API calls
* animations using transform/opacity where possible
* avoid huge image assets
* lazy-load nonessential interactive modules if beneficial

Since the application is primarily a client-side simulator, performance should be very manageable.

---

# 49. Error Handling

If someone enters:

```text
ADD HELLO WORLD
```

don't crash.

Display:

```text
Unsupported instruction format

Expected:
ADD R1, R2, R3
```

If an instruction is unsupported:

```text
Unsupported opcode: XYZ
```

If registers are invalid:

```text
Unknown register: R99
```

The presenter should never see a blank screen.

---

# 50. Reset Behavior

Every simulation needs:

**Reset**

It should restore:

* registers
* memory
* instructions
* cycle
* hazards
* animations
* diagnostics

to the initial state.

---

# 51. Preset Scenarios

This is very important for your live presentation.

Don't depend entirely on typing instructions during the presentation.

Provide presets:

```text
Examples

01  Basic Pipeline
02  RAW Hazard
03  Multiple Dependencies
04  Resource Hazard
05  Branch Hazard
```

The presenter clicks one.

This dramatically reduces presentation risk.

---

# 52. Preset: Basic Pipeline

```assembly
ADD R1, R2, R3
SUB R4, R3, R2
MULT R5, R6, R7
```

This follows the simple pipeline example from the source. 

---

# 53. Preset: RAW Hazard

```assembly
ADD R1, R2, R3
SUB R4, R1, R2
MULT R5, R6, R7
```

This directly corresponds to the supplied data-dependency example. 

---

# 54. Preset: Extended Dependency

```assembly
ADD R1, R2, R3
SUB R4, R1, R2
MULT R5, R3, R4
```

This follows the extended hazard example from the lecture. 

---

# 55. Academic Fidelity Requirement

This is a key acceptance criterion.

The portal must **not silently alter the supplied lecture's terminology**.

For example, preserve:

```text
Operands Fetch
Instruction Execute
Store Operand / Write Operand
```

rather than casually replacing them with terminology from another textbook.

Likewise, preserve:

```text
Resource Hazard
Data Hazard
Control Hazard
```

and the source's RAW/WAR/WAW definitions. 

---

# 56. Summary Section

End with a visual four-card summary:

```text
ADDRESSING
How operands are specified

REGISTERS
Where processor state is held

PIPELINING
How instruction work overlaps

HAZARDS
Why the pipeline may stall
```

Then:

```text
IF → ID → OF → IE → W
```

with a final **Run Again** button.

---

# 57. Final Presentation Moment

I recommend ending with the pipeline simulator rather than a static "Thank You".

Example:

```text
             FROM INSTRUCTION
                    ↓
             ┌─────────────┐
             │  PIPELINE   │
             └─────────────┘
                    ↓
          DEPENDENCY DETECTED
                    ↓
               HAZARD
                    ↓
                 STALL
                    ↓
              CORRECT RESULT
```

Then the final line:

> **"This is how the concepts from our lecture behave inside an interactive processor model."**

That gives the presentation a conclusion rather than simply reaching the end of a webpage.

---

# 58. Ten-Day Development Plan

Because all five members are advanced and you're using Antigravity, I would parallelize aggressively.

## Day 1 — Foundation

**Everyone**

* project setup
* Next.js 16.2
* TypeScript
* Tailwind
* shadcn/ui
* Motion
* design tokens
* app shell
* Git workflow
* component conventions

Deliverable:

**Clickable application skeleton.**

---

## Day 2 — Simulation Contracts

**Team split**

2 developers:

* instruction model
* parser

1 developer:

* addressing engine

1 developer:

* register model

1 developer:

* presentation/navigation engine

Deliverable:

**Core simulation interfaces working.**

---

## Day 3 — Addressing + Registers

Build:

* Addressing Lab
* register visualization
* memory model
* MMU visualization
* PSW

Deliverable:

**First two lecture sections interactive.**

---

## Day 4 — Laundry + Pipeline Core

Build:

* laundry animation
* 2-stage pipeline
* 5-stage pipeline
* cycle scheduler

Deliverable:

**Basic pipeline simulation working.**

---

## Day 5 — Hazard Engine

Build:

* dependency analyzer
* RAW
* WAR
* WAW
* resource hazards
* control hazards
* stalls

Deliverable:

**Automatic hazard detection.**

---

## Day 6 — Pipeline UI

Build:

* instruction editor
* timing table
* animated instruction cards
* diagnostics
* presets
* cycle controls

Deliverable:

**Hero simulator complete.**

---

## Day 7 — Presentation Experience

Build:

* presentation mode
* keyboard shortcuts
* chapter navigation
* transitions
* full-screen layout
* presenter-safe controls

Deliverable:

**Full 10–12 minute presentation can be performed.**

---

## Day 8 — Visual Polish

Focus exclusively on:

* spacing
* typography
* animations
* responsiveness
* empty states
* error states
* loading states
* accessibility

Deliverable:

**Professional UI.**

---

## Day 9 — Testing

Test:

* all seven addressing modes
* register state
* MMU
* 2-stage pipeline
* 5-stage pipeline
* basic pipeline
* RAW
* WAR
* WAW
* resource
* control
* mobile
* projector
* keyboard controls

Deliverable:

**Release candidate.**

---

## Day 10 — Presentation Freeze

Do **not** add major features.

Run the actual presentation:

```text
Member 1 → Member 2 → Member 3 → Member 4 → Member 5
```

Several times.

Test the Vercel deployment.

Prepare backup.

Final deliverable:

**Production-ready Vercel presentation portal.**

---

# 59. Team Parallelization

Since all five members code, I recommend:

### Developer 1

**Simulation Engine Lead**

* instruction parser
* pipeline scheduler
* dependency analysis

### Developer 2

**Addressing + Register**

* addressing lab
* register state
* MMU
* PSW

### Developer 3

**Pipeline UI**

* timing table
* instruction cards
* cycle controls
* Motion

### Developer 4

**Hazard Engine/UI**

* hazard detection
* diagnostics
* stalls
* resource/control hazards

### Developer 5

**Experience Lead**

* landing page
* presentation mode
* navigation
* responsive design
* integration
* visual consistency

These are development responsibilities only; they don't need to appear anywhere on the website.

---

# 60. Definition of Done

The project is complete when a presenter can:

### Addressing

* select a mode
* modify values
* see the addressing visualization
* understand the result

### Registers

* change registers
* observe processor state
* demonstrate PC/IR/MAR/MBR
* demonstrate PSW
* show MMU concept

### Pipeline

* select 2-stage/5-stage
* enter instructions
* run
* pause
* step
* reset
* view cycle timeline

### Hazards

* automatically detect dependencies
* identify RAW/WAR/WAW
* identify resource hazards
* demonstrate control hazards
* show stalls
* explain why the stall happened

### Presentation

* enter presentation mode
* navigate with keyboard
* operate the entire presentation from one laptop
* complete the presentation within 10–12 minutes

