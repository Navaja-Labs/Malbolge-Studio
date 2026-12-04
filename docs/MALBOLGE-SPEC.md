# Malbolge runtime specification baseline

**Status:** research baseline, not yet a conformance specification.

This document defines the questions and invariants the runtime must settle before implementation. It distinguishes established language characteristics from details that still need corroboration against a primary specification and independent implementations.

## 1. Machine model

The classic Malbolge machine has 59,049 memory cells (3^10), uses ternary-oriented memory operations, loads program text into memory, decodes instructions according to cell position, and modifies memory during execution. The machine state must expose the instruction pointer, data pointer, accumulator, memory and I/O state.

The accepted source-character range, source filtering, initial memory loading, memory expansion and malformed-source behavior must be verified before they are frozen in code.

## 2. Decoded instruction set

The classic decoded instruction symbols include:

| Symbol | Behavior to formalize |
|---|---|
| j | Transfer control using the current data pointer, with exact pointer-update order verified. |
| i | Move the data pointer using the addressed memory cell, including wraparound. |
| * | Rotate the current data cell and store the result. |
| p | Apply the ternary crazy operation to the accumulator and current data cell. |
| < | Output the accumulator as a character. |
| / | Read one character into the accumulator, including EOF behavior. |
| v | Halt execution. |
| o | No operation. |

These are decoded symbols, not necessarily literal source characters. A position-dependent cipher maps stored source characters to instructions. The cipher table, position arithmetic, post-instruction encryption and pointer-update order must be transcribed from a primary reference and locked by tests before implementation.

## 3. State-transition contract

The interpreter should expose a deterministic transition function from MachineState to StepResult.

StepResult must distinguish:
- Executed: one decoded instruction completed;
- Halted: the halt instruction was executed;
- InputRequired: execution needs more input;
- Fault: a defined runtime error occurred;
- LimitReached: an execution budget was exhausted.

A step should report instruction and data pointers before and after execution, decoded instruction, accumulator changes and memory writes. This forms the basis of the Studio debugger.

## 4. Compatibility decisions

Before claiming conformance, record explicit decisions for:
1. source filtering and ignored characters;
2. source length and memory initialization;
3. ternary rotation direction;
4. crazy-operation truth table and digit order;
5. instruction decoding and encryption arithmetic;
6. pointer wraparound;
7. input encoding and EOF;
8. output encoding;
9. invalid source and execution-limit behavior.

Every decision needs a reference and regression test. Do not silently choose behavior where historical interpreters differ.

## 5. Implementation boundary

The production interpreter target is Malbolge source. A temporary reference interpreter may be used outside the shipped application to validate programs and bootstrap the self-hosted implementation. Rust remains the Tauri host language; it must not become a substitute runtime.

## 6. Exit criteria

This baseline becomes normative only when every compatibility decision has a primary or independently corroborated reference, a precise rule with edge cases, and passing conformance tests.
