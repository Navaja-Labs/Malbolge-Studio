# Malbolge runtime specification baseline

**Status:** research baseline; not yet a normative conformance specification.

This document separates established properties of the classic machine from details that must be verified against the original language description and independently reproduced implementations. Do not fill gaps with assumptions.

## 1. Classic machine model

- Memory contains 59,049 cells (3^10).
- The machine is ternary-oriented and uses a position-dependent instruction cipher.
- Program text is loaded into the same memory later modified by execution.
- The machine state includes memory, instruction pointer C, data pointer D, accumulator A and I/O state.
- Execution is self-modifying: memory changes are part of the language semantics.

The precise source filtering, accepted character range, initial memory fill algorithm and behavior for oversized programs must be confirmed before implementation.

## 2. Decoded instruction set

The classic decoded instruction symbols are:

| Symbol | Required semantic definition |
|---|---|
| j | Set the instruction pointer from the data pointer cell; verify update order. |
| i | Set the data pointer from the addressed memory cell; verify wraparound. |
| * | Rotate the current data cell and store the result. |
| p | Apply the ternary crazy operation to A and the current data cell. |
| < | Output A as a character. |
| / | Read one character into A; define EOF behavior. |
| v | Halt. |
| o | No operation. |

These are decoded instruction symbols, not necessarily literal source characters. The source cipher, position arithmetic, post-instruction encryption and pointer-update order must be transcribed from a primary reference and locked by tests.

## 3. Deterministic transition contract

The future runtime must expose a deterministic transition from MachineState to StepResult.

StepResult distinguishes:
- Executed: one instruction completed;
- Halted: halt instruction executed;
- InputRequired: execution needs input;
- Fault: defined runtime error;
- LimitReached: execution budget exhausted.

A debug step may report C, D and A before/after, decoded instruction and memory writes. The normal fast path must not allocate a debug-event object per instruction.

## 4. Compatibility decisions

Before claiming conformance, specify and test:
1. source filtering and ignored characters;
2. source length and memory initialization;
3. ternary rotation direction;
4. crazy-operation truth table and digit order;
5. decoding and encryption arithmetic;
6. pointer wraparound;
7. input encoding and EOF;
8. output encoding;
9. invalid source and execution-limit behavior.

Each decision requires a reference and regression fixture. Historical differences must be explicit dialect settings, not silent behavior.

## 5. Memory and performance contract

The classic memory array is fixed at 59,049 cells. Prefer a single compact contiguous allocation with a cell width proven sufficient by the selected specification. Avoid per-cell objects, boxed numbers, hash maps, per-instruction strings and event allocations.

- Allocate VM memory once per run.
- Keep C, D and A as scalar values.
- Decode instructions numerically in the execution loop.
- Make tracing opt-in; disable it by default.
- Bound instruction count, wall time and captured output.
- Reuse bounded I/O buffers.
- Release the VM allocation when a run ends.
- Never precompute or retain a full history of states in normal mode.

The final Malbolge-native implementation must be profiled separately; these are constraints for its host and integration layers, not a claim about current runtime performance.

## 6. Implementation boundary

The production interpreter target is Malbolge source. A temporary external reference interpreter may be used only as a development oracle and must not be confused with the shipped runtime. Rust remains the Tauri host, not the final interpreter.

## 7. Exit criteria

This baseline becomes normative only after every compatibility decision has a precise rule, edge cases, a cited reference and passing conformance tests.
