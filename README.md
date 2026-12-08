# PhD Scholarship: a self-study CS course

A computer science curriculum at Oxford / Imperial depth, studied one hour a day,
with Claude as tutor.

- `SYLLABUS.md`: the full plan
- `PROGRESS.md`: what has been done, scores and weak spots
- `CLAUDE.md`: the rules Claude follows as tutor in this repo (no solutions, only hints and marking)
- `NN-topic/`: one folder per lesson
  - `lesson.md`: theory
  - `exercises.md`: exercises and the tutorial question
  - `my-answers.md`: your proofs and written answers
  - `code/`: runnable code and tests

## Daily routine

```bash
cd 01-loop-invariants
# read lesson.md, then exercises.md
# write your answers in my-answers.md
node --test code/*.test.js      # run the tests
```

Then open Claude Code in the repo and say: *"Mark my answers for lesson 1."*

## Requirements

Node.js 18 or later. No dependencies.
