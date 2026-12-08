// Exercise 3: the "fixed" binary search with lo = mid.
// Answer exercise 3 on paper FIRST, then run this file to check your prediction:
//
//   node 01-loop-invariants/code/brokenBinarySearch.js
//
// It stops after MAX_STEPS iterations so it cannot hang your terminal.

const MAX_STEPS = 50;

function brokenBinarySearch(arr, target) {
  let lo = 0;
  let hi = arr.length;
  let steps = 0;
  while (lo < hi) {
    if (++steps > MAX_STEPS) return 'STUCK';
    const mid = Math.floor((lo + hi) / 2);
    if (arr[mid] < target) lo = mid; // changed!
    else if (arr[mid] > target) hi = mid;
    else return mid;
  }
  return -1;
}

// Put your predicted failing input here:
const arr = [];
const target = 0;

console.log(`arr=${JSON.stringify(arr)} target=${target} ->`, brokenBinarySearch(arr, target));

module.exports = { brokenBinarySearch };
