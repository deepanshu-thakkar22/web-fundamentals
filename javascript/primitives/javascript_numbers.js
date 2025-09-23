// 1. Different ways to write numbers
console.log(1_000_000);           // 1000000   — underscores for readability
console.log(1e3);                 // 1000
console.log(1e-6);                // 0.000001
console.log(1234e-2);             // 12.34

// 2. Different numeral systems
console.log(0xFF);                // 255 (hex)
console.log(0b11111111);          // 255 (binary)
console.log(0o377);               // 255 (octal)

// 3. toString with base
let num = 255;
console.log(num.toString(16));    // "ff"
console.log(num.toString(2));     // "11111111"

// 4. Rounding functions
console.log(Math.floor(3.7));     // 3
console.log(Math.ceil(3.1));      // 4
console.log(Math.round(3.5));     // 4
console.log(Math.round(−3.5));    // -3
console.log(Math.trunc(3.9));      // 3
console.log(Math.trunc(−1.9));     // -1

// 5. toFixed
let x = 12.3456;
console.log(x.toFixed(2));        // "12.35" — note string
console.log(+x.toFixed(2));       // 12.35  — coerced back to number

// 6. Precision issues
console.log(0.1 + 0.2 == 0.3);     // false
console.log(0.1 + 0.2);            // 0.30000000000000004

// 7. isNaN / Number.isNaN etc
console.log(isNaN("foo"));         // true  (because "foo" → NaN)
console.log(Number.isNaN("foo"));  // false (type check)
console.log(Number.isNaN(NaN));    // true

console.log(isFinite("123"));      // true (string converted to number)
console.log(Number.isFinite("123"));// false (string type)

// 8. parseInt / parseFloat
console.log(parseInt("100px"));     // 100
console.log(parseFloat("12.5em"));   // 12.5
console.log(parseInt("12.3"));       // 12
console.log(parseFloat("12.3.4"));   // 12.3
console.log(parseInt("ff", 16));     // 255

// 9. Object.is special edge cases
console.log(Object.is(NaN, NaN));   // true
console.log(NaN === NaN);           // false
console.log(Object.is(0, -0));      // false
console.log(0 === -0);              // true

// 10. Very large number & overflow
console.log(1e500);                 // Infinity

// 11. Edge rounding example: 6.35 → toFixed(1)
console.log(6.35.toFixed(1));       // "6.3"   (unexpected to some)  
// A workaround:
console.log(Math.round(6.35 * 10) / 10); // 6.4

