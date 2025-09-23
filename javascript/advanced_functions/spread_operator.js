// file: rest-spread.js
function sum(...numbers) {
  return numbers.reduce((a, b) => a + b, 0);
}
console.log(sum(1, 2, 3)); // Output: 6

const arr = [1, 2, 3];
console.log(...arr); // Output: 1 2 3
