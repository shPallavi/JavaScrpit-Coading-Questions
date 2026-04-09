// ❓ Problem: Find the Largest Nested Array

// You are given an array that may contain numbers and other nested arrays.
// Your task is to find the nested array with the maximum number of elements.

// 👉 If multiple nested arrays have the same maximum length, return the first one foun

// Input : [1, [2, 3], [4, 5, 6], [7], 8, [9, 10, 11, 12]]

// Output : [9, 10, 11, 12]

function largestArray(arr) {
  let largest = [];

  for (let i = 1; i < arr.length; i++) {
    if (Array.isArray(arr[i])) {
      if (arr[i].length > largest.length) largest = arr[i];
    }
  }
  return largest;
}
console.log(largestArray([1, [2, 3], [4, 5, 6], [7], 8, [9, 10, 11, 12]]));
