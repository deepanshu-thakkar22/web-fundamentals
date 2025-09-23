// Basic Type Conversion of boolean to string
let value = true;
console.log(typeof value);

value = String(value);
console.log(typeof value);


// example of type conversion while dividing

console.log('6' / '2'); // 3

// If the string is not a valid number, the result of such a conversion is NaN. For instance:

let age = Number("an arbitrary string instead of a number");

console.log(age);

// Simple numeric addition
console.log( 2 + 3 );  
// → 5   (number + number = number)


// String concatenation: if any operand is string, + does concatenation
console.log( "hello" + "world" );  
// → "helloworld"

console.log( "1" + 2 );  
// → "12"   (number 2 converted to string "2", then concatenated)

console.log( 2 + "1" );  
// → "21"   (same, first number converted to string because + with string)


// More complex: multiple + in one expression
console.log( 2 + 2 + "1" );  
// → "41"  
// Explanation: (2 + 2) evaluated first → 4, then 4 + "1" → "41"

console.log( "1" + 2 + 2 );  
// → "122"  
// Explanation: "1" + 2 → "12", then "12" + 2 → "122"


// Other arithmetic operators always convert to numbers
console.log( 6 - "2" );  
// → 4   ("2" → 2)

console.log( "6" / "2" );  
// → 3   (both converted to numbers)

console.log( "6" * "3" );  
// → 18

console.log( "6px" - 2 );  
// → NaN   because "6px" can’t cleanly convert to number


// Unary + converts its operand to number
console.log( + "123" );  
// → 123   (string → number)

console.log( + true );  
// → 1

console.log( + false );  
// → 0

console.log( +"abc" );  
// → NaN   ("abc" is not numeric)


// Mixing unary + with binary + to force number addition even when originally strings
let a = "2";
let b = "3";
console.log( +a + +b );  
// → 5   because +a => number 2, +b => number 3, then 2 + 3 = 5


// Precedence note: unary + has higher precedence than binary +
console.log( +"2" + 3 );  
// → 5   (first +"2" → 2, then 2 + 3)

console.log( "2" + +3 );  
// → "23"   ("2" + ( +3 → 3 ) but since one operand is string, result is string concatenation)


// Edge cases
console.log( "" + 1 + 0 );  
// → "10"   ("" + 1 → "1", then "1" + 0 → "10")

console.log( "" - 1 + 0 );  
// → -1    ("" converts to 0, 0 - 1 → -1, then +0 stays -1)

console.log( null + 1 );  
// → 1     (null converts to 0)

console.log( undefined + 1 );  
// → NaN   (undefined converts to NaN)

console.log( " \t\n" - 2 );  
// → -2    (string with only whitespace converts to 0, 0 - 2 = -2)
