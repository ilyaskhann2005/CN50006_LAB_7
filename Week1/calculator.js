// Week 1 PORTFOLIO EXERCISE: basic arithmetic on two numbers
// Addition, subtraction, multiplication and division.
// Run with:  node calculator.js            (uses 20 and 4)
//        or  node calculator.js 15 3       (your own numbers)
const a = process.argv[2] !== undefined ? Number(process.argv[2]) : 20;
const b = process.argv[3] !== undefined ? Number(process.argv[3]) : 4;

if (Number.isNaN(a) || Number.isNaN(b)) {
    console.log("Please give two valid numbers, e.g. node calculator.js 15 3");
    process.exit(1);
}

console.log("Student: Muhammad Ilyas (u2997352)");
console.log("Numbers: " + a + " and " + b);
console.log("Addition:       " + a + " + " + b + " = " + (a + b));
console.log("Subtraction:    " + a + " - " + b + " = " + (a - b));
console.log("Multiplication: " + a + " * " + b + " = " + (a * b));

if (b === 0) {
    console.log("Division:       cannot divide by zero");
} else {
    console.log("Division:       " + a + " / " + b + " = " + (a / b));
}
