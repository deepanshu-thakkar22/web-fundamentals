// --- MAP examples ---

// 1. Basic usage with different key types
let map = new Map();

map.set('1', 'string key');
map.set(1, 'number key');
map.set(true, 'boolean key');

console.log(map.get('1'));  // "string key"
console.log(map.get(1));    // "number key"
console.log(map.get(true)); // "boolean key"

console.log(map.size);      // 3

// 2. Using object as key
let objKey = { name: "Alice" };
map.set(objKey, { age: 25 });
console.log(map.get(objKey));  // { age: 25 }

// If we use a different object with same content, it's a different key
console.log(map.get({ name: "Alice" })); // undefined

// 3. NaN as a key
map.set(NaN, "not a number key");
console.log(map.get(NaN));  // "not a number key" — works even though NaN !== NaN normally

// 4. Checking existence, deleting, clearing
console.log(map.has(1));     // true
console.log(map.delete(1));  // true (removes the entry with key `1`)
console.log(map.has(1));     // false

map.clear();
console.log(map.size);       // 0

// Rebuild map
map.set('apple', 5).set('banana', 10).set('carrot', 12);

// 5. Iteration
console.log("Keys:");
for (let key of map.keys()) {
    console.log(key);
}

console.log("Values:");
for (let value of map.values()) {
    console.log(value);
}

console.log("Entries:");
for (let [key, val] of map.entries()) {
    console.log(key, "→", val);
}

// for..of map gives entries by default
for (let [key, val] of map) {
    console.log("Entry:", key, val);
}

// forEach on Map
map.forEach((value, key, m) => {
    console.log(`forEach: ${key} => ${value}`);
});

// 6. Map ↔ Object conversion
let obj = { name: "Bob", age: 30 };
let map2 = new Map(Object.entries(obj));
console.log(map2.get("name"));  // "Bob"

let plainObj = Object.fromEntries(map2);
console.log(plainObj.age);       // 30


// --- SET examples ---

// 7. Basic Set usage
let set = new Set();

set.add(1);
set.add(5);
set.add(1);  // duplicate, has no effect
console.log(set.size);  // 2

// using object values
let alice = { name: "Alice" };
let bob = { name: "Bob" };

set.add(alice);
set.add(bob);
set.add(alice);  // again, same reference, duplicate
console.log(set.size);  // 4 → entries: 1,5,alice,bob

// 8. Checking, deleting
console.log(set.has(5));      // true
console.log(set.delete(5));   // true
console.log(set.has(5));      // false

// 9. Iteration
for (let value of set) {
    console.log("Value in set:", value);
}

set.forEach((value, valueAgain, s) => {
    console.log("forEach:", value, valueAgain);
    // note: in Set.forEach, callback receives (value, sameValueAgain, set)
    // the second arg is same as first, for compatibility with Map
});

// 10. Use Set for “unique” tasks

function unique(arr) {
    return Array.from(new Set(arr));
}

console.log(unique([1, 2, 2, 3, 4, 4, 5]));  // [1,2,3,4,5]

// 11. Task: filter anagrams using Map and Set

function aclean(arr) {
    let map = new Map();
    for (let word of arr) {
        let sorted = word.toLowerCase()
            .split('')
            .sort()
            .join('');
        map.set(sorted, word);
    }
    return Array.from(map.values());
}

let words = ["nap", "teachers", "cheaters", "PAN", "ear", "era", "hectares"];
console.log(aclean(words));
// Might log something like ["nap","teachers","ear"] depending on insertion order

