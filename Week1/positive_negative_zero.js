// Week 1: check if a number is Positive, Negative or Zero (uses prompt-sync)
// Run with:  node positive_negative_zero.js
const prompt = require('prompt-sync')(); // this line is essential
console.log("starting");
const name = prompt('Enter your name: ');
console.log(`Hello, ${name}`);

// input from the user
const number = parseInt(prompt("Enter a number: "));

// check if number is greater than 0
if (number > 0) {
    console.log("The number is positive");
}
// check if number is 0
else if (number == 0) {
    console.log("The number is zero");
}
// if number is less than 0
else {
    console.log("The number is negative");
}
