# PipeSim Architecture Decision Record

## ADR-001: Pure Client-Side Simulation Architecture
**Date**: 2026-08-15
**Status**: Accepted

### Context
We are building a highly interactive, presentation-focused processor simulator. The application needs to demonstrate CPU behavior, address resolution, and pipeline hazards in real time without network latency. 

### Decision
We have decided to build a **Zero-Backend Architecture**:
1. All simulation logic runs in the browser using TypeScript.
2. The application relies entirely on React state and hooks (`useState`, `useContext`) instead of global stores like Redux to maintain simplicity.
3. The Next.js 16.2 App Router is used exclusively for routing and static generation. No API routes are defined.

### Consequences
- **Benefits**: Instantaneous feedback during presentations, no server hosting costs beyond static deployment, highly portable.
- **Drawbacks**: State is lost upon page refresh. We mitigate this with pre-built scenario presets.

## ADR-002: Decoupled Simulation Engine
**Date**: 2026-08-15
**Status**: Accepted

### Context
Mixing complex pipeline scheduling logic directly into React components makes the UI fragile and the simulation logic difficult to verify.

### Decision
The simulation core is entirely isolated from React:
- **Parser**: Converts text to `Instruction` objects.
- **Dependency Analyzer**: Identifies RAW, WAR, and WAW data dependencies.
- **Hazard Analyzer**: Interprets dependencies to calculate required stalls.
- **Scheduler**: Produces a `SimulationTimeline` which maps cycles to pipeline stages for each instruction.

### Consequences
- The UI components simply render the `SimulationTimeline`. 
- The same timeline object powers the animated instruction cards and the cycle grid.
