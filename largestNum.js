// Find the largest number in an array in JavaScript.

// Input : [99, 5, 3, 100, 1]
// output : 100

function largestNum(arr) {
  let largest = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > largest) largest = arr[i];
  }
  return largest;
}
console.log(largestNum([99, 5, 3, 100, 1]));
