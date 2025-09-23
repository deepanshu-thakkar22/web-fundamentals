// Function Declaration
function greet(name) {
  console.log(`Hello, ${name}!`);
}

// Calling the function
greet("Alice"); // Output: Hello, Alice!

// Function Expression
const add = function(a, b) {
  return a + b;
};

console.log(add(5, 3)); // Output: 8

// Arrow Function
const multiply = (x, y) => x * y;
console.log(multiply(4, 2)); // Output: 8

// Function with Default Parameter
function say(message = "Hi there!") {
  console.log(message);
}
say(); // Output: Hi there!
say("Hello, World!"); // Output: Hello, World!

// Function with Return Value
function square(num) {
  return num * num;
}
console.log(square(6)); // Output: 36

const printName = () => console.log("Deepanshu")
printName()
