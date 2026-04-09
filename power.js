function powerNum(x, n) {
  let result = 1;
  for (let i = 0; i < n; i++) {
    result *= x;
  }
  return result;
}

console.log(powerNum(2, 3));

// recursion

function pow(x, n) {
  if (n == 1) return x;
  else return x * pow(x, n - 1);
}
console.log(pow(2, 3));

const result = (x, n) => {
  return n == 1 ? x : x * pow(x, n - 1);
};
console.log(result(2, 3));
