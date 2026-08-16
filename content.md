# Advanced Processor Architecture
## Lecture 05: Addressing Mode and Pipeline Architecture

**Instructor:** Ayesha Siddika, Assistant Professor, SWE, DIU  
**Date:** 8/15/2026

---

## Table of Contents

1. [Addressing Techniques](#addressing-techniques)
2. [Register Organization](#register-organization)
3. [Instruction Pipelining](#instruction-pipelining)
4. [Pipeline Hazards](#pipeline-hazards)

---

## Addressing Techniques

Addressing techniques depend on a trade-off between:
- Address range and/or addressing flexibility, and
- The number of memory references in the instruction and/or the complexity of address calculation.

### Types of Addressing Modes

1. **Immediate** — e.g., `ADD A, 5`
2. **Direct** — e.g., `ADD A, B`
3. **Indirect**
4. **Register**
5. **Register Indirect** — e.g., `ADD R1, R2`
6. **Displacement** — e.g., `ADD A, R1`
7. **Stack**

### Key Points

- Virtually all computer architectures provide more than one of these addressing modes.
  - Often, different opcodes will use different addressing modes.
  - Also, one or more bits in the instruction format can be used as a **mode field**.

- **Effective Address (EA):**
  - In a system **without virtual memory**, the effective address will be either a main memory address or a register.
  - In a **virtual memory system**, the effective address is a virtual address or a register.
  - The actual mapping to a physical address is a function of the **Memory Management Unit (MMU)** and is invisible to the programmer.

---

## Register Organization

The registers in the processor perform two roles:

1. **User-visible registers:** Enable the machine- or assembly-language programmer to minimize main memory references by optimizing use of registers.
2. **Control and status registers:** Used by the control unit to control the operation of the processor and by privileged, operating system programs to control the execution of programs.

### User-Visible Registers

- **Data registers** may be used only to hold data and cannot be employed in the calculation of an operand address.
- **Address registers** may themselves be somewhat general purpose, or they may be devoted to a particular addressing mode. Such as:
  - **Segment pointers:** Hold the address of the base of the segment.
  - **Index registers:** These are used for indexed addressing and may be auto-indexed.
  - **Stack pointer:** If there is user-visible stack addressing, then typically there is a dedicated register that points to the top of the stack.
    - This allows **implicit addressing**; that is, push, pop, and other stack instructions need not contain an explicit stack operand.

### Control and Status Registers

Four main categories:

| Register | Function |
|----------|----------|
| **Program Counter (PC)** | Contains the address of an instruction to be fetched |
| **Instruction Register (IR)** | Contains the instruction most recently fetched |
| **Memory Address Register (MAR)** | Contains the address of a location in memory |
| **Memory Buffer Register (MBR)** | Contains a word of data to be written to memory or the word most recently read |

### Program Status Word (PSW)

Contains condition codes plus other status information. Common fields or flags include the following:

| Flag | Description |
|------|-------------|
| **Sign** | Contains the sign bit of the result of the last arithmetic operation |
| **Zero** | Set when the result is 0 |
| **Carry** | Set if an operation resulted in a carry (addition) into or borrow (subtraction) out of a high-order bit |
| **Equal** | Set if a logical compare result is equality |
| **Overflow** | Used to indicate arithmetic overflow |
| **Interrupt Enable/Disable** | Used to enable or disable interrupts |
| **Supervisor** | Indicates whether the processor is executing in supervisor or user mode |

---

## Instruction Pipelining

- Similar to the use of an **assembly line** in a manufacturing plant.
- An instruction has a number of stages.

### The 3-Stage Laundry Pipeline Example

| Stage | Name | Duration | Description |
|-------|------|----------|-------------|
| Stage 1 | Washing | 30 mins | The washer cleans a load of dirty clothes |
| Stage 2 | Drying | 30 mins | The dryer dries the wet clothes |
| Stage 3 | Folding/Stashing | 30 mins | An operator folds the dry clothes and puts them away |

**Pipeline Schedule:**

| Load | W (Wash) | D (Dry) | F (Fold) |
|------|----------|---------|----------|
| 1st | W | D | F |
| 2nd | | W | D | F |
| 3rd | | | W | D | F |
| 4th | | | | W | D | F |

**Why this is efficient:**  
While load A is being folded (Stage 3), load B is being dried (Stage 2), and load C is being washed (Stage 1) simultaneously.

**Performance Comparison:**
- **Sequential Laundry (4 loads):** Takes 6 hours (4 loads × 90 mins each)
- **Pipelined Laundry (4 loads):** 2.5 hours

### Two-Stage Instruction Pipeline

- This pipeline has two independent stages:
  - The first stage **fetches** an instruction and buffers it.
  - When the second stage is free, the first stage passes it the buffered instruction.
- While the second stage is executing the instruction, the first stage takes advantage of any unused memory cycles to fetch and buffer the next instruction.
- This is called **instruction prefetch** or **fetch overlap**.

**Speed-up is unlikely for two reasons:**

1. The execution time will generally be longer than the fetch time.
   - Fetch stage may have to wait for some time before it can empty its buffer.
2. A conditional branch instruction makes the address of the next instruction to be fetched unknown.
   - Fetch stage must wait until it receives the next instruction address from the execute stage.
   - The execute stage may then have to wait while the next instruction is fetched.

### 5 Stages of Instruction Processing

| Stage | Abbreviation | Description |
|-------|--------------|-------------|
| Instruction Fetch | IF | Read the next expected instruction into a buffer |
| Instruction Decode | ID | Determine the opcode and the operand specifiers |
| Operands Fetch | OF | Fetch each operand from memory. Operands in registers need not be fetched |
| Instruction Execute | IE | Perform the indicated operation and store the result, if any, in the specified destination operand location |
| Store Operand/Write Operand | OS/WO | Store the result in memory |

### Simple Pipeline Example

**Given Instructions:**

```
Inst 1: Add R1, R2, R3
Inst 2: Sub R4, R3, R2
Inst 3: Mult R5, R6, R7
```

**Pipeline Timing Diagram:**

| Cycle | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 |
|-------|---|---|---|---|---|---|---|---|---|----|----|
| Inst 1 | IF | ID | OF | IE | W | | | | | | |
| Inst 2 | | IF | ID | OF | IE | W | | | | | |
| Inst 3 | | | IF | ID | OF | IE | W | | | | |

---

## Pipeline Hazards

A **pipeline hazard** occurs when the pipeline, or some portion of the pipeline, must stall because conditions do not permit continued execution.

There are **three types of hazards:**

1. Resource
2. Data
3. Control

### Resource Hazards

A resource hazard occurs when two (or more) instructions that are already in the pipeline need the same resource. The result is that the instructions must be executed in serial rather than parallel for a portion of the pipeline.

> Sometimes referred to as a **structural hazard**.

### Pipeline Hazard Example (Data Dependency)

**Given Instructions:**

```
Inst 1: Add R1, R2, R3
Inst 2: Sub R4, R1, R2    // here R1 is dependent variable
Inst 3: Mult R5, R6, R7
```

**Pipeline Timing Diagram (with stalls):**

| Cycle | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 |
|-------|---|---|---|---|---|---|---|---|---|----|----|
| Inst 1 | IF | ID | OF | IE | W | | | | | | |
| Inst 2 | | IF | ID | S | S | OF | IE | W | | | |
| Inst 3 | | | IF | S | S | ID | OF | IE | W | | |

### Extended Pipeline Hazard Example

**Given Instructions:**

```
Inst 1: Add R1, R2, R3
Inst 2: Sub R4, R1, R2    // R1 is dependent variable
Inst 3: Mult R5, R3, R4   // R4 is dependent variable
```

**Pipeline Timing Diagram (with stalls):**

| Cycle | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 |
|-------|---|---|---|---|---|---|---|---|---|----|----|
| Inst 1 | IF | ID | OF | IE | W | | | | | | |
| Inst 2 | | IF | ID | S | S | OF | IE | W | | | |
| Inst 3 | | | IF | S | S | ID | S | S | OF | IE | W |

> **Self Study:** What happens when multiple instructions are ready to enter the execute instruction phase and there is a single ALU?

### Data Hazards

Data hazards occur when there is a conflict in the access of an operand location.

- Two instructions in a program are to be executed in sequence and both access a particular memory or register operand.
- If the two instructions are executed in strict sequence, no problem occurs.
- However, if the instructions are executed in a pipeline, then it is possible for the operand value to be updated in such a way as to produce a different result than would occur with strict sequential execution.
- In other words, the program produces an **incorrect result** because of the use of pipelining.

### Types of Data Hazards

#### 1. Read After Write (RAW) — True Dependency

- An instruction modifies a register or memory location and a succeeding instruction reads the data in that memory or register location.
- A hazard occurs if the read takes place **before** the write operation is complete.

#### 2. Write After Read (WAR) — Anti-Dependency

- An instruction reads a register or memory location and a succeeding instruction writes to the location.
- A hazard occurs if the write operation completes **before** the read operation takes place.

#### 3. Write After Write (WAW) — Output Dependency

- Two instructions both write to the same location.
- A hazard occurs if the write operations take place in the **reverse order** of the intended sequence.

### Control Hazards

Control hazards, also known as **branch hazards**, occur when the pipeline makes the wrong decision on a branch prediction and therefore brings instructions into the pipeline that must subsequently be discarded.

---

## Summary

| Topic | Key Concepts |
|-------|--------------|
| Addressing Modes | Immediate, Direct, Indirect, Register, Register Indirect, Displacement, Stack |
| Registers | User-visible (Data, Address) and Control/Status (PC, IR, MAR, MBR, PSW) |
| Pipelining | IF → ID → OF → IE → W/O |
| Hazards | Resource (Structural), Data (RAW, WAR, WAW), Control (Branch) |

---

*End of Lecture 05*