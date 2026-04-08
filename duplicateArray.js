// const arr = [1, 2, 3, 2, 4, 1, 5];

function duplicateArr(arr) {
  let count = {};
  let result = [];
  for (let num of arr) {
    count[num] = (count[num] || 0) + 1;
    if (count[num] === 2) result.push(num);
  }
  return result;
}

function duplic(arr) {
  let count = {};
  let result = [];
  for (let num of arr) {
    count[num] = (count[num] || 0) + 1;
    if (count[num] === 2) result.push(num);
  }
  return result;
}
console.log(duplic([1, 2, 3, 2, 4, 1, 5]));

console.log(duplicateArr([1, 2, 3, 2, 4, 1, 5]));

// function findDuplicates(arr) {
//   let count = new Set();
//   let duplicate = new Set();
//   for (let num of arr) {
//     if (count.has(num)) {
//       duplicate.add(num);
//     } else {
//       count.add(num);
//     }
//   }
//   return [...duplicate];
// }

// console.log(findDuplicates([1, 2, 3, 2, 4, 1, 5]));
