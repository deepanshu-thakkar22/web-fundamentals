// === Logical AND (&&) ===
let age = 25;
let hasPermission = true;

if (age >= 18 && hasPermission) {
  console.log("Access granted."); // Executes because both conditions are true
} else {
  console.log("Access denied.");
}

// === Logical OR (||) ===
let username = null;
let defaultUsername = "Guest";

let currentUsername = username || defaultUsername;
console.log("Current username:", currentUsername); // Output: Guest

// === Logical NOT (!) ===
let isLoggedIn = false;

if (!isLoggedIn) {
  console.log("Please log in."); // Executes because !false is true
} else {
  console.log("Welcome back!");
}

// === Nullish Coalescing (??) ===
let userSettings = {
  theme: null,
  language: "English"
};

let theme = userSettings.theme ?? "Default Theme";
console.log("Theme:", theme); // Output: Default Theme

// === Short-Circuit Evaluation ===
let x = 5;
let y = 0;

let result = x && y;
console.log("Result of x && y:", result); // Output: 0, because y is falsy
