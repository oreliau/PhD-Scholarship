# Lesson 1: Exercises

Write your answers in `my-answers.md`.
For each function: state the invariant, then prove **initialisation**, **maintenance**,
**termination** (with a variant), and conclude the postcondition.

## Exercise 1 (warm-up): maximum

```js
function max(arr) { // precondition: arr is non-empty
  let best = arr[0];
  let i = 1;
  while (i < arr.length) {
    if (arr[i] > best) best = arr[i];
    i++;
  }
  return best;
}
```

## Exercise 2 (medium): reverse in place

```js
function reverse(arr) {
  let i = 0, j = arr.length - 1;
  while (i < j) {
    [arr[i], arr[j]] = [arr[j], arr[i]];
    i++; j--;
  }
}
```

*Hint: the invariant has to describe two regions of the array, plus one region left untouched.*
*Use `orig` to name the array as it was before the call.*

## Exercise 3 (hard): a broken binary search

Someone "fixes" binary search like this:

```js
while (lo < hi) {
  const mid = Math.floor((lo + hi) / 2);
  if (arr[mid] < target) lo = mid;      // changed!
  else if (arr[mid] > target) hi = mid;
  else return mid;
}
```

1. Does the invariant still hold?
2. Which part of the proof fails?
3. Find the smallest input (`arr`, `target`) where it breaks, and say what happens.

Then check your answer by running the code in `code/brokenBinarySearch.js`.

## Coding exercise: proof vs testing

In `code/binarySearch.js`, implement binary search **from memory**, starting from the invariant,
without looking at the lesson. Then run:

```bash
node --test code/*.test.js
```

The test harness checks your function against 10,000 random sorted arrays.
If it fails, find the bug by asking *which part of the proof is broken*, not by fiddling with `+1`/`-1`.

## Tutorial question (discuss with Claude)

> Why isn't "the loop variable `i` goes up by one each time" a useful invariant for `sum`,
> even though it's true?
