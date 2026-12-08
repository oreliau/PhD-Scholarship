# Haskell setup

Do this once, before lesson 2. It takes about 15 minutes.

## 1. Install GHCup

GHCup installs the Haskell compiler (GHC), the build tool (cabal) and the
editor language server (HLS). Follow the official instructions at
<https://www.haskell.org/ghcup/>. On macOS and Linux it is one command in the terminal;
accept the defaults, and say **yes** when it offers to install HLS.

Then check:

```bash
ghc --version
cabal --version
```

## 2. Install QuickCheck

QuickCheck tests a property against hundreds of random inputs,
the Haskell version of the random test harness in lesson 1.

```bash
cabal update
cabal install --lib QuickCheck
```

## 3. Editor

In VS Code, install the **Haskell** extension (`haskell.haskell`).
It uses HLS to show types on hover, which matters a lot in Haskell:
hover over everything.

## 4. Check that it works

From this folder:

```bash
ghci Hello.hs
```

Inside GHCi (the interactive prompt), try:

```haskell
ghci> greet "Oxford"
ghci> double 21
ghci> :type double
ghci> :quit
```

Then run the property test:

```bash
runghc HelloTest.hs
```

You should see `+++ OK, passed 100 tests.`

## GHCi cheat sheet

| Command | What it does |
|---|---|
| `:load File.hs` (`:l`) | load a file |
| `:reload` (`:r`) | reload after editing |
| `:type expr` (`:t`) | show the type of an expression |
| `:info name` (`:i`) | show where something is defined |
| `:quit` (`:q`) | leave |

## Coming from JavaScript: the five big differences

1. **No mutation.** `x = 5` is a definition, not an assignment. You can't change `x` later.
2. **No loops.** Repetition is recursion. Lesson 2 shows this is a gift: recursion
   and induction are the same shape, so proofs become natural.
3. **Types are checked before running**, and inferred: you rarely have to write them,
   but writing them first is a good habit.
4. **Function calls have no brackets or commas.** `f(x, y)` in JS is `f x y` in Haskell.
5. **Laziness.** Nothing is computed until it's needed. `take 3 [1..]` works on an
   infinite list.
