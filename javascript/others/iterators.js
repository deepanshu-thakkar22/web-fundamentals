// 1. A custom iterable: “range” object

let range = {
    from: 1,
    to: 5,

    [Symbol.iterator]() {
        let current = this.from;
        let last = this.to;
        return {
            next() {
                if (current <= last) {
                    return { done: false, value: current++ };
                } else {
                    return { done: true };
                }
            }
        };
    }
};

console.log("range is iterable:");
for (let num of range) {
    console.log(num);  // 1, 2, 3, 4, 5
}

// 2. Using the “iterator explicitly” on a string

let str = "Hello 🎉";  // includes an emoji outside the BMP

let iterator = str[Symbol.iterator]();
while (true) {
    let result = iterator.next();
    if (result.done) break;
    console.log(result.value);
}
// Expected output: "H", "e", "l", "l", "o", " ", "🎉"
// Notice the emoji is one “character” in for..of / iterator even though underlying code units >1

// 3. Array-like but not iterable

let arrayLike = {
    0: "Hello",
    1: "World",
    length: 2
};

console.log("Access by index:", arrayLike[0], arrayLike[1]);  // Hello World
try {
    for (let item of arrayLike) {
        console.log(item);
    }
} catch (e) {
    console.log("Error iterating array-like (no Symbol.iterator):", e.message);
}

// 4. Using Array.from for iterable and array-like

let arr1 = Array.from(range);
console.log("Array from range:", arr1);   // [1,2,3,4,5]

let arr2 = Array.from(arrayLike);
console.log("Array from arrayLike:", arr2);  // ["Hello","World"]

// with map function

let squares = Array.from(range, x => x * x);
console.log("Squares from range:", squares);  // [1, 4, 9, 16, 25]

// Array.from on string, handling surrogate pairs

let text = "😀👍";  // system where each emoji may be represented by more than one UTF-16 code unit
let chars = Array.from(text);
console.log("Chars in emoji string:", chars);
// ["😀", "👍"] despite underlying surrogate code units

// 5. Infinite iterable example (careful with loops!)

let infinite = {
    current: 1,
    [Symbol.iterator]() {
        return this;
    },
    next() {
        // infinite sequence of natural numbers
        return { done: false, value: this.current++ };
    }
};

// We must break out or it will be endless
let i = 0;
for (let num of infinite) {
    console.log(num);
    i++;
    if (i >= 5) break;
}
// Output: 1,2,3,4,5

