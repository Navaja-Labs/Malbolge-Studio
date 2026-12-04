# Malbolge runtime specification baseline

**Status:** corrected research baseline; not yet a normative conformance specification.

This document records the classic Malbolge instruction decoding table separately from the source cipher table. Do not use the instruction names reported by an unverified interpreter as the authority.

## 1. Classic machine model

- Memory contains 59,049 cells (3^10).
- The machine is ternary-oriented and uses a position-dependent instruction cipher.
- Program text is loaded into the same memory later modified by execution.
- The machine state includes memory, instruction pointer C, data pointer D, accumulator A and I/O state.
- Execution is self-modifying: memory changes are part of the language semantics.

The precise source filtering, accepted character range, initial memory fill algorithm and behavior for oversized programs must be confirmed before implementation.

## 2. Instruction decoding — corrected mapping

For the classic machine, decode the instruction at the current instruction pointer using:

`instruction = (memory[C] + C) % 94`

The resulting number is compared directly with the decoded instruction codes below. It is **not** an index into the `XLAT` source-encryption table.

| Decoded code | Instruction | Meaning |
|---:|:---:|---|
| 4 | `j` | Set C from the value in memory[D]. |
| 5 | `i` | Set D from the value in memory[D]. |
| 23 | `*` | Rotate memory[D] right by one ternary digit and store it back. |
| 39 | `p` | Apply the ternary crazy operation to A and memory[D], storing the result in memory[D]. |
| 40 | `<` | Output A as a character. |
| 62 | `/` | Read one character into A. |
| 68 | `v` | Halt. |
| 81 | `o` | No operation. |

**Important correction to the Claude report:** the numeric codes in that report were associated with the wrong operation names. In particular, 5 is `i` (not output), 23 is `*` (not input), 39 is `p` (not rotate), 40 is `<` (not movd), 62 is `/` (not crazy), 68 is `v` (not nop), and 81 is `o` (not end). Keep this table as the single mapping used by tests and implementation.

The source cipher/encryption table `XLAT` is a separate mechanism. Do not substitute its entries for the decoded instruction codes.

## 3. Instruction transition order

The implementation must preserve the instruction address that was used for decoding. In particular, a jump may change the next C value, but self-modification/encryption applies to the instruction cell at the original C address, not to the jump destination.

The exact sequencing of instruction effects, encryption and pointer increments, including wraparound, must be verified against a primary description and the pinned oracle before being treated as normative. Add regression tests for jump and non-jump transitions before claiming conformance.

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
3. source cipher/encryption table and exact update timing;
4. ternary rotation direction;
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
- Decode instructions numerically in the execution loop.
- Make tracing opt-in; disable it by default.
- Bound instruction count, wall time and captured output.
- Reuse bounded I/O buffers.
- Release the VM allocation when a run ends.
- Never precompute or retain a full history of states in normal mode.

The final Malbolge-native implementation must be profiled separately; these are constraints for its host and integration layers, not a claim about current runtime performance.

## 7. Implementation boundary

The production interpreter target is Malbolge source. A temporary external reference interpreter may be used only as a development oracle and must not be confused with the shipped runtime. Rust remains the Tauri host, not the final interpreter.

## 8. Exit criteria

This baseline becomes normative only after every compatibility decision has a precise rule, edge cases, a cited reference and passing conformance tests.
