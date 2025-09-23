// ===========================
// JavaScript Object Copy Examples
// ===========================

// 1️⃣ Assignment by Reference
let original = { name: "Alice" };
let copyRef = original;

copyRef.name = "Bob";
console.log("Assignment by Reference:");
console.log("original.name:", original.name); // Bob
console.log("copyRef.name:", copyRef.name);   // Bob
console.log("-----");

// 2️⃣ Shallow Copy
let user = { name: "Alice", address: { city: "Wonderland" } };

// Using Object.assign()
let shallowCopy1 = Object.assign({}, user);
shallowCopy1.name = "Bob";
shallowCopy1.address.city = "New City";

console.log("Shallow Copy using Object.assign():");
console.log("user.name:", user.name);             // Alice
console.log("user.address.city:", user.address.city); // New City
console.log("shallowCopy1.name:", shallowCopy1.name); // Bob
console.log("shallowCopy1.address.city:", shallowCopy1.address.city); // New City
console.log("-----");

// Using Spread Syntax
let shallowCopy2 = { ...user };
shallowCopy2.name = "Charlie";
shallowCopy2.address.city = "Another City";

console.log("Shallow Copy using Spread Syntax:");
console.log("user.name:", user.name);             // Alice
console.log("user.address.city:", user.address.city); // Another City
console.log("shallowCopy2.name:", shallowCopy2.name); // Charlie
console.log("shallowCopy2.address.city:", shallowCopy2.address.city); // Another City
console.log("-----");

// 3️⃣ Deep Copy

// Using structuredClone() (modern browsers / Node.js 17+)
let deepCopy1 = structuredClone(user);
deepCopy1.name = "David";
deepCopy1.address.city = "Deep City";

console.log("Deep Copy using structuredClone():");
console.log("user.name:", user.name);             // Alice
console.log("user.address.city:", user.address.city); // Another City
console.log("deepCopy1.name:", deepCopy1.name);   // David
console.log("deepCopy1.address.city:", deepCopy1.address.city); // Deep City
console.log("-----");

// Using a custom deep copy function
function deepCopy(obj) {
  if (obj === null || typeof obj !== "object") return obj;
  if (obj instanceof Date) return new Date(obj);
  if (Array.isArray(obj)) return obj.map(deepCopy);
  let copiedObj = {};
  for (let key in obj) {
    if (obj.hasOwnProperty(key)) {
      copiedObj[key] = deepCopy(obj[key]);
    }
  }
  return copiedObj;
}

let deepCopy2 = deepCopy(user);
deepCopy2.name = "Eve";
deepCopy2.address.city = "Custom Deep City";

console.log("Deep Copy using custom function:");
console.log("user.name:", user.name);             // Alice
console.log("user.address.city:", user.address.city); // Another City
console.log("deepCopy2.name:", deepCopy2.name);   // Eve
console.log("deepCopy2.address.city:", deepCopy2.address.city); // Custom Deep City
