// Example 1: Using methods on string primitive
let str = "hello";

// Even though str is a primitive:
// wrapper is created, method runs, then wrapper is destroyed
console.log( str.toUpperCase() );  // "HELLO"

// Example 2: Number method (toFixed)
let num = 1.23456;
console.log( num.toFixed(2) );  // "1.23"

// Example 3: Boolean primitive converted to string
let flag = true;
console.log( flag.toString() );  // "true"

// Example 4: Using constructor explicitly (NOT recommended)
let objNum = new Number(0);
console.log( typeof objNum );   // "object"
console.log( objNum == 0 );     // true    (loose equality works)
console.log( objNum === 0 );    // false   (different types: object vs number)

// Example 5: Using method/property on null or undefined => error
try {
    console.log( null.toString() );
} catch (err) {
    console.log( "Error:", err.message );  
    // e.g. "Cannot read properties of null (reading 'toString')"  
}

try {
    console.log( undefined.valueOf() );
} catch (err) {
    console.log( "Error:", err.message );
    // e.g. "Cannot read properties of undefined (reading 'valueOf')"
}

// Example 6: Trying to add property to a primitive
let s = "Hello";
s.test = 5;  // wrapper object might get the property temporarily
console.log( s.test );  // undefined

// Explanation: the `test` property does not persist, because  
// the wrapper object that got `test` is discarded.  

// Example 7: Using String/Number/Boolean as conversion functions
console.log( String(123) );      // "123"      -- converts number to string
console.log( Number("456") );    // 456        -- converts string to number
console.log( Boolean(0) );       // false      -- converts number to boolean
console.log( Boolean("hello") ); // true
