// Week 3 index.js: Exercises 1, 2 and 3 together
// Name: Muhammad Ilyas   ID: u2997352

// ---------- Exercise 1: function ----------
function EmployeeInfo(name, Salary) {
    console.log("Welcome " + name + " Your monthly Salary is " + Salary);
}

// Display current date and time
const currentDateTime = new Date();

console.log("This is my first program");
console.log("Programe run on : " + currentDateTime.toLocaleString());

var EmpName = "John";
var EmpSalary = 50000;

// Calling the function
EmployeeInfo(EmpName, EmpSalary);

// ---------- Exercise 2: arrow function with three parameters ----------
const EmpSkills = (skills, Name, LabGrp) => {
    console.log(" Student ID " + Name + " Expert in " + skills);
    console.log("Lab Group Name", LabGrp);
};
// change the lab group to your own one
EmpSkills("java", "u2997352", "Replace with your Lab Group");

// ---------- Exercise 3: local modules ----------
const student = require('./StudentInfo');
const Person = require('./Person');

// getName is a function so we use ()
console.log("Student Name: " + student.getName());
console.log(student.Location());
// dob is a variable so we do not use ()
console.log(student.dob);
console.log("grade is " + student.Studentgrade(55));
console.log("grade is " + student.Studentgrade(85));

const person1 = new Person("Jim", "USA", "myemail@gmail.com");
console.log("using Person Module", person1.getPersonInfo());
console.log("Programe ended");
