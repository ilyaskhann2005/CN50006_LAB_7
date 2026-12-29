// Portfolio Activity: Learning Development and Reflection Log
// Run:  node PortfolioTask.js
// Keep your system clock visible in the screenshot.

// ----- 1. Personal details (change the lab group to your own) -----
const fullName = "Muhammad Ilyas";
const studentID = "u2997352";
const labGroup = "Replace with your Lab Group, e.g. Tuesday Group A";

console.log("Student Name: " + fullName);
console.log("Student ID: " + studentID);
console.log("Lab Group: " + labGroup);
console.log("");

// ----- 2. Current date and time -----
console.log("Current Date and Time:");
console.log(new Date().toLocaleString());
console.log("");

// ----- 3. Arrow function: favourite programming language -----
const showFavouriteLanguage = (language) => {
    console.log("Favourite Programming Language: " + language);
};
showFavouriteLanguage("JavaScript");

// ----- 4. Verification number: sum of the last 4 digits of the Student ID -----
const lastFour = studentID.slice(-4);                 // "7352"
const verificationNumber = lastFour
    .split("")
    .reduce((total, digit) => total + Number(digit), 0);   // 7 + 3 + 5 + 2
console.log("");
console.log("Verification Number: " + verificationNumber);
