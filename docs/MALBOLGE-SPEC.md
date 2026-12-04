# Malbolge runtime specification baseline

**Status:** research baseline cross-checked against the pinned `zb3/malbolge-vm` development oracle. This is not yet a normative, independently verified specification.

## 1. Classic machine model

- Memory contains 59,049 cells (3^10).
- The machine has accumulator A and instruction/data pointers C and D.
- Program text is loaded into memory, which is subsequently self-modified.
- The instruction cipher and post-execution encryption are position-dependent.

Source filtering, initial memory fill, oversized-source behavior, dialect differences and I/O edge cases still require independent references and fixtures.

## 2. Instruction decoding — corrected

The classic decoder does **not** use `(memory[C] + C) % 94` as the instruction code, and it does not directly compare that result with the eight instruction numbers.

The pinned oracle decodes the current instruction as:

```js
instruction = XLAT1[(memory[C] - 33 + C) % 94]
```

The resulting character is one of `j i * p < / v o`. The positions of those characters in XLAT1 are:

| XLAT1 index | Instruction | Meaning in the pinned oracle |
|---:|:---:|---|
| 8 | `j` | Set D to memory[D]. |
| 66 | `i` | Set C to memory[D]. |
| 7 | `*` | Rotate memory[D] right by one ternary digit; store in A and memory[D]. |
| 30 | `p` | Apply the crazy operation to A and memory[D]; store in A and memory[D]. |
| 67 | `<` | Output A modulo 256. |
| 85 | `/` | Read one input value into A. |
| 49 | `v` | Halt immediately. |
| 36 | `o` | No operation. |

These are **indexes in XLAT1**, not the decoded instruction code from `(memory[C] + C) % 94`. The separate `assembly` map in the oracle maps instruction characters to these XLAT1 indexes. Keep the source cipher table, decoded instruction character, and XLAT1 index conceptually separate.

## 3. Transition behavior observed in the pinned oracle

The following behavior is now covered by `pnpm test:transitions`:

- `j` loads D from memory[D], after which the normal D increment occurs.
- `i` loads C from memory[D]. In this oracle, post-instruction encryption uses the **current C after the instruction effect**, then C and D advance. This means a jump through `i` encrypts the destination cell, not the original instruction cell.
- `<` emits A modulo 256 and then follows the ordinary post-instruction path.
- `v` returns the halt result immediately; the ordinary encryption and pointer increments do not run.

This records the behavior of the pinned oracle revision, not a claim that every historical Malbolge dialect behaves identically. The transition tests deliberately make the oracle behavior explicit so the earlier conflicting description cannot silently return.

## 4. Deterministic transition contract

The future runtime must expose a deterministic transition from MachineState to StepResult.

StepResult distinguishes:
- Executed: one instruction completed;
- Halted: halt instruction executed;
- InputRequired: execution needs input;
- Fault: defined runtime error;
- LimitReached: execution budget exhausted.

A debug step may report C, D and A before/after, decoded instruction and memory writes. The normal fast path must not allocate a debug-event object per instruction.

## 5. Compatibility decisions still open

Before claiming conformance, specify and test:
1. source filtering and ignored characters;
2. source length and memory initialization;
3. XLAT1/XLAT2 tables and exact update timing;
4. ternary rotation direction and accumulator effects;
5. crazy-operation truth table and digit order;
6. pointer wraparound and jump sequencing;
7. input encoding and EOF;
8. output encoding;
9. invalid source and execution-limit behavior.

Each decision requires a reference and regression fixture. Historical differences must be explicit dialect settings, not silent behavior.

## 6. Memory and performance contract

The classic memory array is fixed at 59,049 cells. Prefer a single compact contiguous allocation with a cell width proven sufficient by the selected specification. Avoid per-cell objects, boxed numbers, hash maps, per-instruction strings and event allocations.

- Allocate VM memory once per run.
- Keep C, D and A as scalar values.
- Decode instructions numerically or through a compact lookup table in the execution loop.
- Make tracing opt-in; disable it by default.
- Bound instruction count, wall time and captured output.
- Reuse bounded I/O buffers.
- Release the VM allocation when a run ends.
- Never precompute or retain a full history of states in normal mode.

The final Malbolge-native implementation must be profiled separately; these are constraints for its host and integration layers, not a claim about current runtime performance.

## 7. Implementation boundary

The production interpreter target is Malbolge source. A temporary external reference interpreter may be used only as a development oracle and must not be confused with the shipped runtime. Rust remains the Tauri host, not the final interpreter.

## 8. Exit criteria

This baseline becomes normative only after every compatibility decision has a precise rule, an independent reference, edge cases and passing conformance tests. Passing oracle regression tests proves consistency with the pinned oracle only; it does not prove full Malbolge conformance.
