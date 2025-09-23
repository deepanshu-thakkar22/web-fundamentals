// 1. Add / Remove items: push, pop, shift, unshift

let arr = ["a", "b", "c"];
console.log("Initial:", arr);                // ["a","b","c"]

arr.push("d");
console.log("After push:", arr);            // ["a","b","c","d"]

let last = arr.pop();
console.log("Popped:", last, "Remaining:", arr);  // "d", ["a","b","c"]

arr.unshift("start");
console.log("After unshift:", arr);         // ["start","a","b","c"]

let first = arr.shift();
console.log("Shifted:", first, "Remaining:", arr); // "start", ["a","b","c"]


// 2. splice: remove, insert, replace

let arr2 = [1, 2, 3, 4, 5];
console.log("arr2:", arr2);

let removed = arr2.splice(2, 2);  // from index 2, remove 2 items
console.log("Removed via splice:", removed);  // [3,4]
console.log("After removal:", arr2);          // [1, 2, 5]

// insert without remove
arr2.splice(2, 0, 3, 4);  // at index 2, delete 0, insert 3,4
console.log("After insertion:", arr2);         // [1,2,3,4,5]

// replace some items
arr2.splice(1, 2, "a", "b");
console.log("After replace:", arr2);           // [1, "a","b",4,5]


// 3. slice & concat (non-mutating)

let arr3 = ["t", "e", "s", "t"];
console.log("slice(1,3):", arr3.slice(1, 3));    // ["e","s"]
console.log("slice(-2):", arr3.slice(-2));      // ["s","t"]
console.log("Original arr3:", arr3);            // unchanged

let arr4 = [1, 2];
console.log("concat with arrays and values:",
    arr4.concat([3, 4], 5, [6]));         // [1,2,3,4,5,6]

// array-like object behavior with concat
let arrayLike = { 0: "something", length: 1 };
let joined = arr4.concat(arrayLike);
console.log("concat arrayLike object:", joined);  // [1,2, {0:"something", length:1}]

// with Symbol.isConcatSpreadable
arrayLike[Symbol.isConcatSpreadable] = true;
arrayLike[1] = "else";
arrayLike.length = 2;
let spread = arr4.concat(arrayLike);
console.log("concat with spreadable array-like:", spread);  // [1,2, "something","else"]


// 4. forEach

["Bilbo", "Gandalf", "Nazgul"].forEach((item, index, array) => {
    console.log(`Element at index ${index}: ${item} in [${array.join(",")}]`);
});


// 5. Searching: indexOf, includes, find, findIndex, lastIndexOf

let arr5 = [1, 0, false, NaN];

console.log("indexOf 0:", arr5.indexOf(0));        // 1
console.log("indexOf false:", arr5.indexOf(false));// 2
console.log("includes NaN:", arr5.includes(NaN));  // true, includes handles NaN correctly :contentReference[oaicite:6]{index=6}
console.log("indexOf NaN:", arr5.indexOf(NaN));    // -1

// find and findIndex
let users = [
    { id: 1, name: "John" },
    { id: 2, name: "Pete" },
    { id: 3, name: "Mary" }
];

let user = users.find(u => u.id === 2);
console.log("Found user:", user);                  // { id:2, name:"Pete" }
console.log("Index of found user:", users.findIndex(u => u.id === 2)); // 1

// lastIndexOf
let fruits = ["Apple", "Orange", "Apple"];
console.log("first Apple index:", fruits.indexOf("Apple"));        // 0
console.log("last Apple index:", fruits.lastIndexOf("Apple"));     // 2


// 6. Transform / reorder: map, sort, reverse

let arr6 = [1, 2, 15, 4, 10];
console.log("Before sort:", arr6);

arr6.sort();       // lexicographic sort by default
console.log("After default sort:", arr6);  // unexpected: [1,10,15,2,4]

arr6.sort((a, b) => a - b);
console.log("After numeric sort:", arr6);  // [1,2,4,10,15]

// map
let lengths = ["Bilbo", "Gandalf", "Nazgul"].map(s => s.length);
console.log("Lengths:", lengths);  // [5,7,6]

// reverse
let arr7 = ["a", "b", "c"];
console.log("Reversed:", arr7.reverse());  // ["c","b","a"]


// 7. join & split

let names = "Bilbo, Gandalf, Nazgul";
let arrNames = names.split(", ");
console.log("Split names:", arrNames);      // ["Bilbo","Gandalf","Nazgul"]

let strNames = arrNames.join(" | ");
console.log("Joined names:", strNames);     // "Bilbo | Gandalf | Nazgul"


// 8. reduce & reduceRight

let numbers = [1, 2, 3, 4, 5];
let sum = numbers.reduce((acc, cur) => acc + cur, 0);
console.log("Sum:", sum);                    // 15

// without initial value
let sumNoInit = numbers.reduce((acc, cur) => acc + cur);
console.log("Sum without initial:", sumNoInit);  // also 15

// empty array + no initial causes error
try {
    [].reduce((a, b) => a + b);
} catch (e) {
    console.log("Error when reducing empty array without initial:", e.message);
}

// reduceRight: e.g. flatten nested arrays
let nested = [[0, 1], [2, 3], [4, 5]];
let flattened = nested.reduceRight((acc, cur) => acc.concat(cur), []);
console.log("Flattened via reduceRight:", flattened); // [4,5,2,3,0,1]


// 9. Array.isArray

console.log("Is [] array?", Array.isArray([]));            // true
console.log("Is {} array?", Array.isArray({}));            // false

// 10. some, every

let arrBool = [1, 2, 3, -4, 5];

console.log("some > 0?", arrBool.some(n => n > 0));        // true
console.log("every > 0?", arrBool.every(n => n > 0));      // false


// 11. fill and copyWithin

let arrFill = [1, 2, 3, 4, 5];
arrFill.fill(0, 2, 4);  // from index 2 up to (but not including) index 4 fill with 0
console.log("After fill:", arrFill);                        // [1,2,0,0,5]

let arrCW = [1, 2, 3, 4, 5];
arrCW.copyWithin(0, 3, 5);  // copy items at indices 3,4 to start at index 0
console.log("After copyWithin:", arrCW);                    // [4,5,3,4,5]


// 12. flat, flatMap

let nested2 = [1, 2, [3, 4, [5, 6]]];
console.log("flat(1):", nested2.flat(1));        // [1,2,3,4,[5,6]]
console.log("flat(2):", nested2.flat(2));        // [1,2,3,4,5,6]

let words = ["hello world", "goodbye world"];
let wordsSplit = words.flatMap(str => str.split(" "));
console.log("flatMap split:", wordsSplit);        // ["hello","world","goodbye","world"]
