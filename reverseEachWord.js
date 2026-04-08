// "hello world" → "olleh dlrow"

// function reverseWord(str) {
//   return str
//     .split(" ")
//     .map((word) => word.split(" ").reverse().join(""))
//     .join("");
// }

// const result = reverseWord("hello world");
// console.log(result);

function reverseWord(str) {
  let result = " ";
  let start = 0;
  for (let i = 0; i <= str.length; i++) {
    if (str[i] === " " || i === str.length) {
      for (let j = i - 1; j >= start; j--) {
        result += str[j];
      }
      if (i !== str.length) result += " ";
      start = i + 1;
    }
  }
  return result;
}
console.log(reverseWord("Pallavi Name"));
