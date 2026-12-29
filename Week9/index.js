// Week 9: Express application that creates a REST API
// Name: Muhammad Ilyas   ID: u2997352
//
// Exercises 1 to 3 from the lab, then REST routes that call the MongoDB
// functions in Week4Lab.js, then the extra routes for the portfolio activity.

const express = require('express');
const fs = require('fs');
const mongoose = require('mongoose');

const {
    insertOne,
    insertMany,
    findAll,
    countDocuments,
    findFemalesOver30,
    deleteManyPersons,
    updateManyPersons
} = require('./Week4Lab');

const app = express();

// Built-in middleware for parsing form data and JSON
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// ---------------------------------------------------------------
// MongoDB connection
// Local MongoDB (database Employee). For Atlas, set the MONGO_URI
// environment variable to your own connection string, ending in /Employee
// ---------------------------------------------------------------
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/Employee';

mongoose.connect(MONGO_URI)
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.log(err));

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
// REST API routes that call the MongoDB functions in Week4Lab.js
// ---------------------------------------------------------------

// Show the HTML form (PersonForm.html). Its form posts to /insertOne
app.get('/Showform', (req, res) => {
    res.sendFile('PersonForm.html', { root: __dirname });
});

// POST: insert one person
app.post('/insertOne', async (req, res) => {

    try {

        const result = await insertOne(
            req.body.name,
            req.body.age,
            req.body.gender,
            req.body.salary
        );

        res.status(201).json({
            status: true,
            message: 'Person inserted successfully',
            data: result
        });

    } catch (err) {

        res.status(500).json({
            status: false,
            message: err.message
        });
    }
});

// GET: find all persons
app.get('/persons', async (req, res) => {
    try {
        console.log('calling all find');
        const result = await findAll();
        res.json(result);
    } catch (err) {
        res.status(500).json(err);
    }
});

// ---------------------------------------------------------------
// Portfolio activity: extra REST API endpoints
// ---------------------------------------------------------------

// POST /insertMany : insert several persons
// Body (JSON): [ { "name": "Ali", "age": 30, "gender": "Male", "salary": 2000 }, ... ]
app.post('/insertMany', async (req, res) => {

    try {

        if (!Array.isArray(req.body) || req.body.length === 0) {
            return res.status(400).json({
                status: false,
                message: 'Send a JSON array of persons in the request body'
            });
        }

        const result = await insertMany(req.body);

        res.status(201).json({
            status: true,
            message: 'Persons inserted successfully',
            count: result.length,
            data: result
        });

    } catch (err) {

        res.status(500).json({
            status: false,
            message: err.message
        });
    }
});

// GET /findFemalesOver30 : females aged 30 or above.
// Optional: /findFemalesOver30?age=40 to change the age.
app.get('/findFemalesOver30', async (req, res) => {

    try {

        const age = req.query.age ? Number(req.query.age) : 30;
        const result = await findFemalesOver30(age);

        res.json({
            status: true,
            age: age,
            count: result.length,
            data: result
        });

    } catch (err) {

        res.status(500).json({
            status: false,
            message: err.message
        });
    }
});

// GET /countDocuments : total number of records
app.get('/countDocuments', async (req, res) => {

    try {

        const count = await countDocuments();
        res.json({ status: true, count: count });

    } catch (err) {

        res.status(500).json({
            status: false,
            message: err.message
        });
    }
});

// PUT /updateManyPersons : set the salary for every person of a gender
// Body (JSON): { "gender": "Female", "salary": 5555 }
app.put('/updateManyPersons', async (req, res) => {

    try {

        const gender = req.body.gender || 'Female';
        const salary = req.body.salary !== undefined ? Number(req.body.salary) : 5555;

        const result = await updateManyPersons(gender, salary);

        res.json({
            status: true,
            message: 'Update successful',
            matched: result.matchedCount,
            modified: result.modifiedCount
        });

    } catch (err) {

        res.status(500).json({
            status: false,
            message: err.message
        });
    }
});

// DELETE /deleteManyPersons : delete everyone aged minAge or above
// Optional: /deleteManyPersons?minAge=50  (default 45)
app.delete('/deleteManyPersons', async (req, res) => {

    try {

        const minAge = req.query.minAge ? Number(req.query.minAge) : 45;
        const result = await deleteManyPersons(minAge);

        res.json({
            status: true,
            message: 'Delete successful',
            minAge: minAge,
            deleted: result.deletedCount
        });

    } catch (err) {

        res.status(500).json({
            status: false,
            message: err.message
        });
    }
});

// ---------------------------------------------------------------
// Start server
// ---------------------------------------------------------------
const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
