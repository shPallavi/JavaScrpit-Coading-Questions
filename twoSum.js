// Given an array of numbers and a target, return the indices
//  of the two numbers that add up to the target.

// 👉 Input: [2,7,11,15], target = 9
// 👉 Output: [0,1]
// (Because 2 + 7 = 9)

function twoSum(arr, target) {
  let right = 0;
  let left = arr.length - 1;
  while (right < left) {
    let sum = arr[right] + arr[left];
    if (sum === target) return [right, left];
    else if (sum > target) left--;
    else right++;
  }
  return undefined;
}
console.log(twoSum([2, 7, 11, 15], 9));
