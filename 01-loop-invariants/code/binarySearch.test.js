const { test } = require('node:test');
const assert = require('node:assert');
const { binarySearch } = require('./binarySearch.js');

function randomSortedArray(maxLen, maxVal) {
  const len = Math.floor(Math.random() * (maxLen + 1));
  const arr = Array.from({ length: len }, () => Math.floor(Math.random() * maxVal));
  return arr.sort((a, b) => a - b);
}

function check(arr, target) {
  const result = binarySearch(arr, target);
  const present = arr.includes(target);
  if (present) {
    assert.ok(
      Number.isInteger(result) && arr[result] === target,
      `arr=${JSON.stringify(arr)} target=${target}: expected an index of target, got ${result}`
    );
  } else {
    assert.strictEqual(
      result, -1,
      `arr=${JSON.stringify(arr)} target=${target}: target is absent, expected -1, got ${result}`
    );
  }
}

test('edge cases', () => {
  check([], 1);
  check([5], 5);
  check([5], 4);
  check([5], 6);
  check([1, 2], 1);
  check([1, 2], 2);
  check([1, 2], 3);
  check([1, 2], 0);
  check([3, 3, 3], 3);
});

test('10,000 random sorted arrays', () => {
  for (let k = 0; k < 10000; k++) {
    const arr = randomSortedArray(20, 30);
    const target = Math.floor(Math.random() * 32) - 1;
    check(arr, target);
  }
});
