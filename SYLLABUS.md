# Syllabus

One hour a day: about 20 min theory, 30 min exercises, 10 min tutorial.
Durations are estimates; move on when the exercises feel solid, not when the calendar says so.

## Languages

The course follows the Oxford / Imperial pattern: a functional language for reasoning,
then C and assembly to see what the machine really does.

| Phase | Language | Why |
|---|---|---|
| 1. Foundations | **Haskell** (from lesson 2) | programs are mathematical functions, so proofs by induction apply directly to code. Oxford's first programming course uses Haskell. |
| 2. Systems | **C** and **ARM assembly** | memory, pointers, the stack and the CPU are visible instead of hidden by a runtime. Imperial's first year ends with an ARM assembler and emulator project in C. |
| 3. Theory | **Haskell** | lambda calculus and type systems are Haskell's home ground. |
| 4–5. Specialisation and research | whatever fits the topic | |

Lesson 1 (loop invariants) stays in JavaScript: invariants are about loops and mutable state,
and the reasoning is identical in any imperative language.

## Phase 1: Foundations, in Haskell (~11 weeks)

| Weeks | Topic | Key ideas |
|---|---|---|
| 1 | Proofs and program correctness | loop invariants, pre/postconditions, termination (lesson 1, JavaScript) |
| 2 | Haskell basics | expressions and types, evaluation, pattern matching, lists, recursion instead of loops (see `00-haskell-setup/`) |
| 3–4 | Induction and recursion | weak and strong induction, structural induction on lists and trees, proving properties of Haskell functions (`length (xs ++ ys) = length xs + length ys`), equational reasoning, property testing with QuickCheck |
| 5–6 | Complexity | Big-O/Θ/Ω, recurrences and the master theorem, amortised analysis, lazy evaluation and its cost, lower bound for comparison sorting |
| 7–8 | Data structures | algebraic data types, binary search trees, heaps, balanced trees (red-black), purely functional data structures (Okasaki) |
| 9–10 | Graph algorithms | representations, BFS/DFS, shortest paths, minimum spanning trees, topological sort |
| 11 | Imperative vs functional | translating functional programs into loops with invariants (Oxford's *Imperative Programming* bridge), mutable arrays in Haskell (`ST` monad) |

## Phase 2: Systems, in C and ARM assembly (~12 weeks)

| Weeks | Topic | Key ideas |
|---|---|---|
| 12–13 | C for a JavaScript developer | types and sizes, pointers, arrays, structs, manual memory (`malloc`/`free`), undefined behaviour, Valgrind and sanitizers |
| 14–15 | Computer architecture | binary and two's complement, logic gates, the fetch-decode-execute cycle, registers, memory hierarchy and caches |
| 16–17 | ARM assembly | AArch64 registers and instructions, branches, the stack and calling convention, calling assembly from C |
| 18–19 | **Project: ARM emulator and assembler in C** | Imperial-style: an emulator that runs ARM machine code, then an assembler that produces it. Optional: run the output on a Raspberry Pi |
| 20 | Operating systems | processes, threads, scheduling, virtual memory, system calls |
| 21 | Concurrency | race conditions, locks, deadlock, atomics, the JS event loop in depth |
| 22 | Networks | TCP/IP, HTTP, TLS, sockets in C |
| 23 | Databases | relational model, B-tree indexes, transactions, isolation levels |

## Phase 3: Theory, in Haskell (~8 weeks)

| Weeks | Topic | Key ideas |
|---|---|---|
| 24–25 | Automata and languages | DFAs, NFAs, regular expressions, context-free grammars, writing a parser in Haskell |
| 26–27 | Computability | Turing machines, the halting problem, reductions |
| 28–29 | Complexity theory | P, NP, NP-completeness, reductions |
| 30–31 | Programming language theory | lambda calculus, type systems, type soundness, writing a type checker in Haskell |

## Phase 4: Specialisation (~12 weeks)

Choose one when you get here:
- **Security**: cryptography, memory-safety bugs (using your C knowledge), software supply chain, dependency analysis
- **Machine learning**: linear algebra, optimisation, neural networks from scratch
- **Distributed systems**: consensus (Raft, Paxos), CRDTs, consistency models

## Phase 5: Research (~12 weeks)

Read the key papers of your specialisation, reproduce one result,
and produce a small original contribution (a write-up or an open-source tool).

## Main textbooks

| Phase | Book |
|---|---|
| 1 | Richard Bird, *Thinking Functionally with Haskell* (used at Oxford and Imperial) |
| 1 | Graham Hutton, *Programming in Haskell*, 2nd ed. (gentler start) |
| 1 | CLRS, *Introduction to Algorithms* |
| 2 | Kernighan & Ritchie, *The C Programming Language* |
| 2 | Bryant & O'Hallaron, *Computer Systems: A Programmer's Perspective* |
| 3 | Sipser, *Introduction to the Theory of Computation* |
| 3 | Pierce, *Types and Programming Languages* |
