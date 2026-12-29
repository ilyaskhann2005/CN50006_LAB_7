// Local module (Exercise 3). Functions and a variable are exported with exports.xxx
const dateofBirth = "12/12/1980";   // replace with your own date of birth if you wish

// arrow functions with no arguments
const getStudentName = () => {
    return "Muhammad Ilyas";
};
const getCampusName = () => {
    return ("UEL Campus ");
};

// exporting functions and a variable outside the module
exports.getName = getStudentName;
exports.Location = getCampusName;
exports.dob = dateofBirth;

// how to export a function with parameters
exports.Studentgrade = (marks) => {
    if (marks > 50 && marks < 70) return ("B grade");
    else
        return ("A grade");
};
