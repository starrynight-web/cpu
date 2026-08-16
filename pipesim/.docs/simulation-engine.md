# PipeSim Simulation Engine

The core simulation logic of PipeSim lives within `src/simulation/`. This logic is pure TypeScript and executes entirely in the browser.

## Pipeline Engine

The pipeline engine is responsible for accepting a list of instruction strings and producing a fully scheduled cycle-by-cycle timeline.

### 1. Instruction Parsing (`parser.ts`)
Converts raw strings (e.g., `ADD R1, R2, R3`) into `Instruction` objects, identifying the opcode, destination registers, and source registers.

### 2. Dependency Analysis (`dependency-analyzer.ts`)
Scans the `Instruction` array to identify:
- **RAW (Read After Write)**: True data dependencies.
- **WAR (Write After Read)**: Anti-dependencies.
- **WAW (Write After Write)**: Output dependencies.

### 3. Hazard Analysis (`hazard-analyzer.ts`)
Maps identified dependencies to actual pipeline stalls based on the configured architecture. For our simple 5-stage in-order pipeline, a RAW dependency with distance 1 requires 2 stall cycles.

### 4. Scheduler (`scheduler.ts`)
Takes instructions and stalls, and produces a `SimulationTimeline`. The timeline specifies exactly which stage (`IF`, `ID`, `OF`, `IE`, `W`, or `STALL`) each instruction occupies during every clock cycle.

## Addressing Engine (`addressing/engine.ts`)
Provides stateless evaluation of different addressing modes. Given an instruction, an operand string, the current register state, and the memory state, it computes the effective address and the final retrieved operand.
