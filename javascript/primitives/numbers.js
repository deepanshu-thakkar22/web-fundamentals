// 1. More ways to write a number

let billion1 = 1000000000;
let billion2 = 1_000_000_000;   // underscore separators for readability
let billion3 = 1e9;             // exponential notation: 1 × 10^9
console.log(billion1, billion2, billion3);  
// All should log the same: 1000000000

let small = 1e-6;   // 0.000001
console.log(small); // 0.000001

// Hex / binary / octal literals
let hex = 0xff;     // 255 in hex
let bin = 0b11111111; // 255 in binary
let oct = 0o377;    // 255 in octal
console.log(hex, bin, oct);  // 255 255 255


// 2. Converting number to different bases

let num = 255;
console.log(num.toString(16)); // "ff"   — hexadecimal
console.log(num.toString(2));  // "11111111" — binary
console.log((123456).toString(36)); // e.g. base-36 representation  :contentReference[oaicite:7]{index=7}


// 3. Rounding

let a = 3.1, b = -1.1;
console.log(Math.floor(a), Math.ceil(a), Math.round(a), Math.trunc(a));
// 3, 4, 3, 3

console.log(Math.floor(b), Math.ceil(b), Math.round(b), Math.trunc(b));
// -2, -1, -1, -1

// Rounding to nth decimal place via multiply / divide or toFixed()

let x = 1.23456;
let rounded = Math.round(x * 100) / 100;  // to 2 decimal places
console.log(rounded);  // 1.23

let y = 12.36;
console.log( y.toFixed(1) );   // "12.4" — note: toFixed returns a string
console.log( typeof y.toFixed(1) );

// If we want it back as number:
let z = +y.toFixed(1);
console.log(z, typeof z);  // 12.4, "number"


// 4. Imprecise calculations

console.log( 0.1 + 0.2 == 0.3 );       // false
console.log( 0.1 + 0.2 );              // 0.30000000000000004

// Using toFixed to format
let sum = 0.1 + 0.2;
console.log( sum.toFixed(2) );        // "0.30"
console.log( +sum.toFixed(2) );       // 0.3  (converted back to number)


// 5. Special values / tests

console.log( Infinity, -Infinity );         // Infinity -Infinity
console.log( "foo" * 2 );                   // NaN

console.log( isNaN(NaN), isNaN("str") );     // true, true
console.log( Number.isNaN(NaN), Number.isNaN("str") ); // true, false

console.log( isFinite("15"), isFinite("str"), isFinite(Infinity) );
// true, false, false

console.log( Number.isFinite(123), Number.isFinite("123"), Number.isFinite(Infinity) );
// true, false, false

// Checking -0 and +0

console.log( 0 === -0 );        // true
console.log( Object.is(0, -0) ); // false — distinguishes sign of zero


// 6. parseInt / parseFloat

console.log( parseInt("100px") );      // 100
console.log( parseFloat("12.5em") );    // 12.5

console.log( parseInt("12.3") );        // 12
console.log( parseFloat("12.3.4") );     // 12.3  (stops at second dot)

console.log( parseInt("ff", 16) );      // 255
console.log( parseInt("2n9c", 36) );     // 123456 — base 36 parsing


// 7. Other math functions

console.log( Math.max(3, 5, -10, 0, 1) );  // 5
console.log( Math.min(3, 5, -10, 0, 1) );  // -10

console.log( Math.pow(2, 10) );            // 1024

console.log( Math.random() );             // something between 0 (inclusive) and 1 (exclusive)


// 8. Task example: random integer between min and max inclusive

function randomInt(min, max) {
  // inclusive
  return Math.floor(min + Math.random() * (max - min + 1));
}

console.log( randomInt(1, 5) );  // could log 1,2,3,4,5

