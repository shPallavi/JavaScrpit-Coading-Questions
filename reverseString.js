// Input: "hello"
// Output: "olleh"

function reverseStr(str) {
  return str.split("").reverse().join("");
}

const result = reverseStr("hello");
console.log(result);

function reverseString(str) {
  let result = "";
  for (let i = str.length - 1; i >= 0; i--) {
    result += str[i];
  }
  return result;
}

console.log(reverseString("Pallavi"));

const newResult = (str) => [...str].reverse().join("");
console.log(newResult("Kunal"));

// // function stringNum(str) {
// //   let result = "";
// //   for (let i = str.length - 1; i >= 0; i--) {
// //     result += str[i];
// //   }
// //   return result;
// // }
// // console.log(stringNum("World"));

// function arrayNum(str) {
//   let result = "";
//   for (let i = str.length - 1; i >= 0; i--) {
//     result += str[i];
//   }
//   return result;
// }
// console.log(arrayNum("Gapp"));
