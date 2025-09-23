// ===============================
// 1. FOR LOOP
// ===============================
// A for loop is used when you know how many times you want to repeat a block of code.
console.log("For Loop Example:");
for (let i = 1; i <= 5; i++) {
    console.log("Iteration number:", i);
}
// Output: 1, 2, 3, 4, 5

console.log("\n");

// ===============================
// 2. WHILE LOOP
// ===============================
// A while loop repeats a block of code while a condition is true.
console.log("While Loop Example:");
let count = 1;
while (count <= 5) {
    console.log("Count is:", count);
    count++;
}
// Output: 1, 2, 3, 4, 5

console.log("\n");

// ===============================
// 3. DO...WHILE LOOP
// ===============================
// A do...while loop executes the code block **at least once** before checking the condition.
console.log("Do...While Loop Example:");
let number = 1;
do {
    console.log("Number is:", number);
    number++;
} while (number <= 5);
// Output: 1, 2, 3, 4, 5

console.log("\n");

// ===============================
// KEY DIFFERENCE:
// while checks the condition first, do...while executes once first even if the condition is false.
let x = 10;
while (x < 5) {
    console.log("This won't print because x < 5 is false");
}
do {
    console.log("This prints once even though x < 5 is false");
} while (x < 5);
