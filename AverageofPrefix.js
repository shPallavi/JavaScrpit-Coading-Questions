// Average of Prefix

// Given an array arr, find the average or mean of the prefix array at every index.
// Examples:

// Input: arr[] = [10, 20, 30, 40, 50]
// Output: [10, 15, 20, 25, 30]
// Explanation: 10 / 1 = 10, (10 + 20) / 2 = 15, (10 + 20 + 30) / 3 = 20 and so on.
// Input: arr[] = [12, 2]
// Output: [12, 7]

function Average(arr) {
  let sum = 0;
  let result = [];
  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
    let avg = sum / (i + 1);
    result.push(avg);
  }
  return result;
}

console.log(Average([10, 20, 30, 40, 50]));
