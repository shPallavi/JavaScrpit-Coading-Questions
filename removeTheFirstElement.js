// How Remove the first element from an array in JavaScript?

// input : [5, 6, 7]
// output : [ 6, 7 ]

let arr2 = [5, 6, 7];
arr2.shift(0);
console.log(arr2);
arr2.splice(0, 1);
console.log(arr2);

let arr = [5, 6, 7];
console.log(arr.slice(1));

function removeArr(arr) {
  for (let i = 1; i <= arr.length; i++) {
    arr[i - 1] = arr[i];
  }

  arr.length = arr.length - 1;
  return arr;
}
console.log(removeArr([5, 6, 7]));
