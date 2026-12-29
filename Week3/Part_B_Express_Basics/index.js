// Week 3 Part B: Express basics (no database yet)
// Name: Muhammad Ilyas   ID: u2997352
//
// Exercises 1 to 3 of the Express lab: hello route, URL parameters,
// reading a JSON file, and a POST form. The MongoDB routes come in Week 9.

const express = require('express');
const fs = require('fs');
const app = express();

// Built-in middleware for parsing form data and JSON
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// ---------------------------------------------------------------
// Exercise 1: basic Express "hello" application
// ---------------------------------------------------------------
app.get('/', (req, res) => {
    res.send('Hello! This is my first Express application.');
});

// ---------------------------------------------------------------
// Exercise 2: more routes, and URL parameters (req.params)
// ---------------------------------------------------------------
app.get('/about', function (req, res) {
    res.send('This is a basic Express application');
});

app.get('/users/:userId/books/:bookId', function (req, res) {
    res.send(req.params);
});

// ---------------------------------------------------------------
// Exercise 3: read a JSON file with the fs module
// ---------------------------------------------------------------
app.get('/GetStudents', (req, res) => {
    fs.readFile(__dirname + '/Students.json', 'utf8', (err, data) => {

        if (err) {
            return res.status(500).json({
                status: false,
                statusCode: 500,
                message: 'Error reading Students.json'
            });
        }

        res.status(200).json({
            status: true,
            statusCode: 200,
            requestedAt: new Date().toISOString(),
            requestUrl: req.originalUrl,
            requestMethod: req.method,
            studentData: JSON.parse(data)
        });
    });
});

// Searching the JSON file: /GetStudent/1, /GetStudent/2, ...
app.get('/GetStudent/:id', (req, res) => {

    console.log('GetStudent called');

    fs.readFile(__dirname + '/Students.json', 'utf8', (err, data) => {

        if (err) {
            return res.status(500).json({
                status: false,
                statusCode: 500,
                message: 'Error reading Students.json'
            });
        }

        const students = JSON.parse(data);
        const student = students['Student' + req.params.id];

        console.log(student);

        if (student) {
            res.status(200).json(student);
        } else {
            res.status(404).json({
                status: false,
                statusCode: 404,
                message: 'Student Not Found',
                requestedAt: new Date().toISOString(),
                requestUrl: req.originalUrl,
                requestMethod: req.method
            });
        }
    });
});

// ---------------------------------------------------------------
// Use of the POST method with an HTML form (StudentInfo.html)
// ---------------------------------------------------------------
app.get('/studentinfo', (req, res) => {
    res.sendFile('StudentInfo.html', { root: __dirname });
});

app.post('/submit-data', (req, res) => {

    const name = req.body.firstName + ' ' + req.body.lastName;
    const age = req.body.myAge;
    const Gender = ' Gender: ' + req.body.gender;
    const qual = 'Qualification: ' + req.body.Qual;

    console.log(req.body.Qual);

    res.send({
        status: true,
        message: 'Form Details',
        data: {
            name: name,
            age: age,
            gender: Gender,
            qualification: qual
        }
    });
});

// ---------------------------------------------------------------
// Start server
// ---------------------------------------------------------------
const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
