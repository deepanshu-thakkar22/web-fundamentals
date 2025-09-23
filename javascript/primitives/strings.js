// 1. Different quotes and template literals
let single = 'single-quoted';
let double = "double-quoted";
let backticks = `backticks and template literals`;

console.log(single, double, backticks);
// Using backticks to embed an expression:
let a = 5, b = 7;
console.log(`Sum of ${a} + ${b} = ${a + b}`);  // Sum of 5 + 7 = 12

// Multiline string with backticks:
let guestList = `Guests:
 * Alice
 * Bob
 * Carol`;
console.log(guestList);

// 2. Special characters and escapes
let special = "Line1\nLine2\tTabbed\\Backslash and quote: \" ' ";
console.log(special);

// 3. String length
let str = "Hello\n";
console.log(str.length);  // counting \n as one character

// 4. Accessing characters
let greeting = "Hello";
console.log( greeting[0] );        // "H"
console.log( greeting.at(0) );     // "H"
console.log( greeting.at(-1) );    // "o"
console.log( greeting[-2] );       // undefined

// Iteration over characters
for (let ch of "Hello") {
  console.log(ch);
}

// 5. Immutability
let s = "Hi";
// Attempt to change first character:
s[0] = "h";
console.log(s);  // still "Hi"
// To "change": create new string
s = "h" + s[1];
console.log(s);  // "hi"

// 6. Changing case
console.log("Interface".toUpperCase());   // "INTERFACE"
console.log("INTERFACE".toLowerCase());   // "interface"

// 7. Searching
let text = "Widget with id";
console.log( text.indexOf("Widget") );   // 0
console.log( text.indexOf("widget") );   // -1 (case-sensitive)
console.log( text.includes("id") );      // true
console.log( text.startsWith("Wid") );   // true
console.log( text.endsWith("id") );       // true

// With starting position
console.log( text.includes("id", 5) );    // maybe false, depends where "id" occurs from pos 5

// 8. Getting substrings
let word = "stringify";
console.log( word.slice(0, 5) );       // "strin"
console.log( word.slice(2) );          // "ringify"
console.log( word.slice(-4, -1) );     // "gif"

console.log( word.substring(2, 6) );    // "ring"
console.log( word.substring(6, 2) );    // also "ring" (because it swaps arguments)
console.log( word.substr(2, 4) );       // "ring" — from pos 2 take 4 chars
console.log( word.substr(-4, 2) );      // "gi" — start from 4th from end, take 2 chars

// 9. Comparing strings
console.log("a" > "Z");   // true (because character code of "a" > "Z")
console.log("Österreich" > "Zealand");  // might be true depending on encoding / locale

// Using localeCompare
console.log( "Österreich".localeCompare("Zealand") );  // negative means first < second under locale rules

// 10. Some task examples

// ucFirst: uppercase first character
function ucFirst(str) {
  if (!str) return str;
  return str[0].toUpperCase() + str.slice(1);
}
console.log( ucFirst("john") );  // "John"
console.log( ucFirst("") );      // ""

// checkSpam: case insensitive check of spam words
function checkSpam(str) {
  let lower = str.toLowerCase();
  return lower.includes("viagra") || lower.includes("xxx");
}
console.log( checkSpam("buy ViAgRA now") );       // true
console.log( checkSpam("free xxxxx") );          // true
console.log( checkSpam("innocent rabbit") );      // false

// truncate: if too long, shorten and append “…” to maximum length
function truncate(str, maxlength) {
  return (str.length > maxlength)
    ? str.slice(0, maxlength - 1) + '…'
    : str;
}
console.log( truncate("What I'd like to tell on this topic is:", 20) );  // "What I'd like to te…"
console.log( truncate("Hi everyone!", 20) );  // "Hi everyone!"

// extractCurrencyValue: given "$120", return number 120
function extractCurrencyValue(str) {
  return +str.slice(1);
}
console.log( extractCurrencyValue("$120") === 120 );  // true
