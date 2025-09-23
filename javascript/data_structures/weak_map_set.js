// Example 1: Basic WeakMap usage

let wm = new WeakMap();

let obj = { name: "Alice" };

// Setting a value
wm.set(obj, "some secret data");
console.log(wm.get(obj));    // "some secret data"
console.log(wm.has(obj));    // true

// If we remove the only strong reference to obj:
obj = null;

// Now, eventually, the object will be garbage-collected, and its entry removed from wm.
// We cannot reliably check that in code because we can't iterate or observe size.
// But after GC, wm.has(obj) will be false (because obj is gone).

// Example 2: WeakMap for caching computations

function makeCache() {
  let cache = new WeakMap();
  return function(obj) {
    if (!cache.has(obj)) {
      // Simulate expensive computation
      let result = { processed: true, timestamp: Date.now() };
      cache.set(obj, result);
      return result;
    }
    return cache.get(obj);
  };
}

let process = makeCache();

let myObj = { id: 1 };
console.log( process(myObj) );   // computes and returns
console.log( process(myObj) );   // retrieves from cache

myObj = null;  // The object key becomes unreachable somewhere else—its cache entry will be freed eventually by GC

// Example 3: WeakSet for “read flags” or “visited flags”

let visited = new WeakSet();

let message1 = { text: "Hello" };
let message2 = { text: "World" };

visited.add(message1);
console.log( visited.has(message1) );  // true
console.log( visited.has(message2) );  // false

// Later, if message1 is no longer referenced elsewhere:
message1 = null;
// visited.has(message1) will be false after GC

// Example 4: Use case: “unread messages”

let messages = [
  { text: "Hi", from: "John" },
  { text: "How are you?", from: "Alice" }
];

let readMessages = new WeakSet();

// Mark first message as read
readMessages.add(messages[0]);

console.log( "Is messages[0] read?", readMessages.has(messages[0]) ); // true

// Remove the first message from messages array
messages.shift();

// Now messages[0] is different, and the previously read object (which was messages[0]) is no longer strongly referenced.
// So that object and its read-flag in WeakSet can be garbage-collected. We can’t list read messages, but we can test on existing ones.

// Example 5: WeakMap for storing “read date” of messages

let messages2 = [
  { text: "Good morning", from: "Jane" },
  { text: "Good night", from: "Bob" }
];

let readDates = new WeakMap();

readDates.set(messages2[0], new Date(2025, 8, 24));  // say it’s read today

console.log( readDates.get(messages2[0]) );  // date

// After messages2[0] becomes unreachable (e.g. it's removed and no external references remain), its entry in readDates vanishes eventually.

