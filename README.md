# PhD Scholarship: a self-study CS course

A computer science curriculum at Oxford / Imperial depth, studied one hour a day,
with Claude as tutor.

- `SYLLABUS.md`: the full plan and the language for each phase
- `PROGRESS.md`: what has been done, scores and weak spots
- `CLAUDE.md`: the rules Claude follows as tutor in this repo (no solutions, only hints and marking)
- `00-haskell-setup/`: install Haskell before lesson 2
- `NN-topic/`: one folder per lesson
  - `lesson.md`: theory
  - `exercises.md`: exercises and the tutorial question
  - `my-answers.md`: your proofs and written answers
  - `code/`: runnable code and tests

## Languages

| Phase | Language |
|---|---|
| Lesson 1 | JavaScript |
| 1. Foundations (from lesson 2) | Haskell |
| 2. Systems | C and ARM assembly |
| 3. Theory | Haskell |

## Daily routine

Read `lesson.md`, then `exercises.md`. Write your answers in `my-answers.md`, then run the tests:

```bash
# Lesson 1 (JavaScript)
node --test 01-loop-invariants/code/*.test.js

# Haskell lessons, from the lesson's code/ folder
runghc SomethingTest.hs
```

Then open Claude Code in the repo and say: *"Mark my answers for lesson N."*

## Requirements

- Node.js 18 or later (lesson 1)
- GHC, cabal and QuickCheck (from lesson 2): see `00-haskell-setup/README.md`
- gcc (phase 2)
