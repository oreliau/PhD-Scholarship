# Lesson 1: How do you *know* your code is correct?

## The problem

Testing checks a handful of inputs; a function can receive infinitely many.
As Dijkstra put it, testing can show that bugs exist, never that they don't.

Oxford's first-year *Imperative Programming* course is about **proving** code correct.
The main tool is the **loop invariant**.

## Loop invariants

A **loop invariant** is a statement that is true:

1. **Initialisation**: before the loop starts.
2. **Maintenance**: after every iteration, provided it was true before that iteration.

When the loop stops, combine the invariant with the reason it stopped:

3. **Termination**: invariant + exit condition ⇒ the result is correct.

You must also show the loop *does* stop, usually by finding a quantity
(a **variant**) that is a non-negative integer and strictly decreases each iteration.

This is mathematical induction: get onto the first rung (initialisation),
show you can always reach the next rung (maintenance), and you can climb as high as you like.

## Example 1: summing an array

```js
function sum(arr) {
  let total = 0;
  let i = 0;
  while (i < arr.length) {
    total += arr[i];
    i++;
  }
  return total;
}
```

**Invariant:** `total = arr[0] + … + arr[i-1]` (the sum of the first `i` elements), and `0 ≤ i ≤ arr.length`.

- **Initialisation:** `i = 0`, `total = 0`. The sum of zero elements is 0. ✅
- **Maintenance:** assume `total = arr[0] + … + arr[i-1]`. The body adds `arr[i]`,
  then increments `i`. Now `total` is the sum of the first `i` elements for the new `i`. ✅
- **Variant:** `arr.length - i` is a non-negative integer that decreases by 1 each iteration, so the loop stops.
- **Termination:** the loop exits when `i = arr.length`. The invariant says `total`
  is the sum of all `arr.length` elements. ✅ **Proven, for every array.**

## Example 2: binary search

Binary search is famously easy to get wrong (off-by-one errors, infinite loops).
Jon Bentley reported that most professional programmers he asked couldn't write it correctly.

```js
// arr is sorted ascending. Return an index of target, or -1.
function binarySearch(arr, target) {
  let lo = 0;
  let hi = arr.length; // hi is EXCLUSIVE
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (arr[mid] < target) lo = mid + 1;
    else if (arr[mid] > target) hi = mid;
    else return mid;
  }
  return -1;
}
```

**Invariant:** if `target` is in `arr`, it is in `arr[lo..hi-1]`. Also `0 ≤ lo ≤ hi ≤ arr.length`.

- **Initialisation:** the range is the whole array. ✅
- **Maintenance:** if `arr[mid] < target`, then since `arr` is sorted, every element
  at index `≤ mid` is `< target`. So `target` can only be at index `> mid`, and
  `lo = mid + 1` preserves the invariant. The case `hi = mid` is symmetric. ✅
- **Variant:** `hi - lo`. Since `lo ≤ mid < hi`, both updates make it strictly smaller.
- **Termination:** at exit, `lo ≥ hi`, so the range is empty. By the invariant,
  `target` is not in `arr`, so `-1` is correct. ✅

**Lesson:** choose the invariant *first*. The decision "hi is exclusive" is what tells you
to write `hi = mid` (not `mid - 1`) and `lo < hi` (not `<=`).
Most binary search bugs come from mixing the two conventions.

## Vocabulary

| Term | Meaning |
|---|---|
| Precondition | what must be true of the inputs (e.g. "arr is sorted") |
| Postcondition | what the function guarantees on return |
| Invariant | a property preserved by every loop iteration |
| Variant | a decreasing non-negative quantity proving termination |
| Partial correctness | *if* it terminates, the result is right |
| Total correctness | partial correctness + termination |

## Further reading

- Jon Bentley, *Programming Pearls*, column 4 ("Writing Correct Programs")
- David Gries, *The Science of Programming*, chapters 11–12
- CLRS, *Introduction to Algorithms*, section 2.1 (insertion sort and loop invariants)
