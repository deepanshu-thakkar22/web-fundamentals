// Ways of creating objects

let user = new Object(); // "object constructor" syntax
let user1 = {};  // "object literal" syntax

// ===========================
// JavaScript Objects Examples
// ===========================

// 1️⃣ Basic Object
const person = {
  name: "Alice",
  age: 30,
  greet: function() {
    console.log("Hello, " + this.name);
  }
};

console.log("Basic Object:", person);
person.greet(); // Hello, Alice

// 2️⃣ Accessing Properties
console.log("Access using dot:", person.name);   // Alice
console.log("Access using bracket:", person["age"]); // 30

// 3️⃣ Adding and Modifying Properties
person.city = "Wonderland";
person.age = 31;
console.log("Added city:", person.city); // Wonderland
console.log("Modified age:", person.age); // 31

// 4️⃣ Deleting Properties
delete person.city;
console.log("Deleted city:", person.city); // undefined

// 5️⃣ Methods and 'this'
const car = {
  brand: "Toyota",
  model: "Corolla",
  displayInfo: function() {
    console.log(this.brand + " " + this.model);
  }
};

car.displayInfo(); // Toyota Corolla

// 6️⃣ Object Constructor
const person2 = new Object();
person2.name = "Bob";
person2.age = 25;
console.log("Object Constructor:", person2);

// 7️⃣ Iterating Over Properties
for (let key in person) {
  console.log(key + ": " + person[key]);
}

// 8️⃣ Nested Objects
const student = {
  name: "Charlie",
  courses: {
    math: "A",
    science: "B"
  }
};

console.log("Nested Object:", student.courses.math); // A

// 9️⃣ Object Destructuring
const { name, age } = person;
console.log("Destructured name:", name); // Alice
console.log("Destructured age:", age); // 31

// 🔟 console.table() for arrays of objects
const people = [
  { name: "Alice", age: 30 },
  { name: "Bob", age: 25 },
  { name: "Charlie", age: 35 }
];

console.table(people);
