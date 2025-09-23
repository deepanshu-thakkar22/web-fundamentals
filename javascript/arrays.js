// 1. Creation

let arr1 = [];                              // empty array
let arr2 = ["Apple", "Orange", "Pear"];
console.log(arr2[0], arr2[1], arr2[2]);     // "Apple" "Orange" "Pear"

// Using new Array:
let arr3 = new Array("Apple", "Pear", "etc");
console.log(arr3);                         // ["Apple", "Pear", "etc"]

let arr4 = new Array(3);                   // creates an array of length 3, no elements
console.log(arr4, arr4.length);            // [ <3 empty slots> ] 3
console.log(arr4[0]);                      // undefined

// 2. Access last element using at()

let fruits = ["Apple", "Orange", "Plum"];
console.log( fruits.at(-1) );              // "Plum"
console.log( fruits[fruits.length - 1] );  // same result: "Plum"

// 3. Push/pop, shift/unshift

let arr = ["Apple", "Orange", "Pear"];
console.log(arr.pop());                    // "Pear"
console.log(arr);                          // ["Apple", "Orange"]

arr.push("Peach");
console.log(arr);                          // ["Apple", "Orange", "Peach"]

console.log(arr.shift());                  // "Apple"
console.log(arr);                          // ["Orange", "Peach"]

arr.unshift("Pineapple", "Lemon");
console.log(arr);                          // ["Pineapple", "Lemon", "Orange", "Peach"]

// 4. Length property behaviors

let numbers = [1,2,3,4,5];
console.log(numbers.length);               // 5

numbers.length = 2;                        // truncate
console.log(numbers);                      // [1, 2]
console.log(numbers[2]);                   // undefined

numbers.length = 5;                        // extend length
console.log(numbers[3], numbers[4]);       // undefined undefined

// 5. Multidimensional arrays

let matrix = [
  [1,2,3],
  [4,5,6],
  [7,8,9]
];
console.log(matrix[0][1]);                 // 2

// 6. toString / string concatenation

let a = [1, 2, 3];
console.log( String(a) );                  // "1,2,3"
console.log( a + 1 );                      // "1,2,31"  since a becomes "1,2,3" then + "1"

// edge cases:
console.log( [] + 1 );                     // "1"
console.log( [1] + 1 );                    // "11"
console.log( [1,2] + 1 );                  // "1,21"

// 7. Array copying by reference

let fruits2 = ["Banana"];
let arrCopy = fruits2;
arrCopy.push("Pear");
console.log(fruits2);                      // ["Banana", "Pear"] — both refer to same array

// 8. Loops

let list = ["Apple", "Orange", "Pear"];

// classical for loop
for (let i = 0; i < list.length; i++) {
  console.log("Index", i, "Item", list[i]);
}

// for..of
for (let item of list) {
  console.log("Item:", item);
}

// for..in — not recommended for arrays
list.customProp = "hello";
for (let key in list) {
  console.log("for..in key:", key, "value:", list[key]);
}
// Notice it iterates over customProp and non-numeric keys too

// 9. Comparing arrays

let x = [1,2,3];
let y = [1,2,3];
console.log( x == y );    // false
console.log( x === y );   // false

let z = x;
console.log( x === z );   // true

// If you want equality by contents:
function arraysEqual(a, b) {
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) {
    if (a[i] !== b[i]) return false;
  }
  return true;
}
console.log( arraysEqual([1,2,3], [1,2,3]) );  // true
console.log( arraysEqual([1,2,3], [1,2,4]) );  // false

// 10. a “this” example inside array context

let arrWithFunc = ["a", "b"];
arrWithFunc.push(function() {
  console.log(this);
});
arrWithFunc[2]();  // logs the array itself, since called as method of the array

// 11. Task example: maximal subarray sum (fast version)

function getMaxSubSum(arr) {
  let maxSum = 0;
  let partialSum = 0;

  for (let item of arr) {
    partialSum += item;
    if (partialSum > maxSum) {
      maxSum = partialSum;
    }
    if (partialSum < 0) {
      partialSum = 0;
    }
  }
  return maxSum;
}

console.log( getMaxSubSum([-1, 2, 3, -9]) );        // 5
console.log( getMaxSubSum([-1, 2, 3, -9, 11]) );    // 11
console.log( getMaxSubSum([-2, -1, 1, 2]) );        // 3
console.log( getMaxSubSum([1, 2, 3]) );             // 6
console.log( getMaxSubSum([-1, -2, -3]) );          // 0
