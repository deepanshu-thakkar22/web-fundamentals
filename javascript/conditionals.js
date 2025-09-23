// === Basic if statement ===
let year = 2015;
if (year == 2015) {
  console.log('You are right!'); // Executes because condition is true
}

// === If with multiple statements ===
if (year == 2015) {
  console.log("That's correct!"); // Executes
  console.log("You're so smart!"); // Executes
}

// === If-else for alternative actions ===
let inputYear = 2014;
if (inputYear == 2015) {
  console.log('You guessed it right!');
} else {
  console.log('How can you be so wrong?'); // Executes because inputYear != 2015
}

// === Else-if for multiple conditions ===
let guessedYear = 2016;
if (guessedYear < 2015) {
  console.log('Too early...');
} else if (guessedYear > 2015) {
  console.log('Too late'); // Executes
} else {
  console.log('Exactly!');
}

// === Ternary operator for conditional assignment ===
let age = 20;
let accessAllowed = (age > 18) ? true : false;
console.log('Access allowed:', accessAllowed); // true

// === Multiple conditions example (like switch) ===
let browser = 'Chrome';
if (browser == 'Edge') {
  console.log("You've got the Edge!");
} else if (browser == 'Chrome' || browser == 'Firefox' || browser == 'Safari' || browser == 'Opera') {
  console.log('Okay we support these browsers too'); // Executes
} else {
  console.log('We hope that this page looks ok!');
}

// === Early return to avoid nested ifs (demonstrated in function) ===
function pow(x, n) {
  if (n < 0) {
    console.log("Negative 'n' not supported"); // Executes if n < 0
    return;
  }
  let result = 1;
  for (let i = 0; i < n; i++) {
    result *= x;
  }
  console.log(`${x}^${n} = ${result}`);
}

pow(2, 3); // 2^3 = 8
pow(2, -1); // Negative 'n' not supported
