// Basic number comparisons
console.log(2 > 1);   // true — 2 is greater than 1
console.log(2 == 1);  // false — equality check, 2 is not equal to 1
console.log(2 != 1);  // true — inequality check

// String comparisons (lexicographical)
console.log('Z' > 'A');        // true — 'Z' comes after 'A' in Unicode
console.log('Glow' > 'Glee');  // true — compared letter by letter, "o" > "e"
console.log('Bee' > 'Be');     // true — longer string wins if prefix matches

// Different types (string vs number)
console.log('2' > 1);    // true — '2' gets converted to number 2
console.log('01' == 1);  // true — '01' gets converted to number 1

// Boolean comparisons
console.log(true == 1);   // true — true becomes 1
console.log(false == 0);  // true — false becomes 0

// Loose equality quirks
console.log(0 == false);   // true — 0 becomes false
console.log('' == false);  // true — empty string also becomes false

// Strict equality (no type conversion)
console.log(0 === false);   // false — number vs boolean, different types
console.log('' === false);  // false — string vs boolean

// Null and undefined
console.log(null === undefined); // false — strict equality requires same type
console.log(null == undefined);  // true — special rule in JS

// Tricky behavior with null
console.log(null > 0);   // false — null becomes 0, so 0 > 0 is false
console.log(null == 0);  // false — special rule, null only loosely equals undefined
console.log(null >= 0);  // true — null becomes 0, so 0 >= 0 is true

// Undefined in comparisons
console.log(undefined > 0);  // false — undefined becomes NaN, comparison is false
console.log(undefined < 0);  // false — NaN comparisons are always false
console.log(undefined == 0); // false — undefined only equals null with ==

// Safer strict checks
console.log(1 === '1');  // false — different types
console.log(1 == '1');   // true — string '1' is coerced to number
