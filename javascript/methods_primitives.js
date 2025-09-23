// Example 1: Calling a method on a string primitive

let str = "hello world";
// `toUpperCase()` is a method provided by the temporary String wrapper
let upper = str.toUpperCase();
console.log(upper); 
// Expected output: "HELLO WORLD"

// The original primitive `str` remains unchanged
console.log(str); 
// "hello world"


// Example 2: Calling a number method

let num = 3.14159;
// `toFixed(2)` returns a string representation rounded to 2 decimal places
console.log( num.toFixed(2) ); 
// Expected output: "3.14"

// The primitive `num` is still a number
console.log( typeof num, num ); 
// "number" 3.14159


// Example 3: Using constructors vs primitives

let primitiveNum = 5;
let objectNum = new Number(5);

console.log( typeof primitiveNum, primitiveNum ); 
// "number" 5
console.log( typeof objectNum, objectNum ); 
// "object" [Number: 5]

// Difference in truthiness:
if (primitiveNum) {
  console.log("primitiveNum is truthy");
} else {
  console.log("primitiveNum is falsy");
}
// Prints "primitiveNum is truthy" since 5 is truthy

if (objectNum) {
  console.log("objectNum is truthy");
} else {
  console.log("objectNum is falsy");
}
// Also truthy, because objects are always truthy even if they wrap “0” etc.
// But note: comparisons might behave differently.


/*
Example 4: Trying to add a property to a primitive

We try to attach a custom property on a string primitive.
*/

let s = "abc";
s.myProp = 123;
console.log(s.myProp); 
// Expected output: undefined
// Because the wrapper that gets created to allow property access
// is temporary; any property set on it is lost once wrapper is destroyed.

/*
Example 5: null or undefined have no methods or properties
*/

try {
  let x = null;
  console.log( x.toString() );  
} catch (e) {
  console.log("Error:", e.message);
  // Expected: TypeError: Cannot read properties of null (reading 'toString')
}

try {
  let y = undefined;
  console.log( y.toString() );
} catch (e) {
  console.log("Error:", e.message);
  // Expected: TypeError: Cannot read properties of undefined (reading 'toString')
}
