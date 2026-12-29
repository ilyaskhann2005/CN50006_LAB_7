// Week4Lab.js: MongoDB CRUD functions (Mongoose) reused by the REST API in index.js
// Name: Muhammad Ilyas   ID: u2997352
//
// The database connection is made in index.js (mongoose.connect), so these
// functions only define the schema, the model and the operations.

const mongoose = require('mongoose');

const PersonSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    age: Number,
    gender: String,
    salary: Number
});

const Person = mongoose.model(
    'modelname',
    PersonSchema,
    'personCollection'
);

// Insert one document
async function insertOne(name, age, gender, salary) {
    const doc = new Person({ name, age, gender, salary });
    return await doc.save();
}

// Insert many documents. "persons" is an array of { name, age, gender, salary }
async function insertMany(persons) {
    return await Person.insertMany(persons);
}

// Find all documents
async function findAll() {
    return await Person.find({})
        .sort({ salary: 1 })
        .select('name salary age gender')
        .limit(100);
}

// Find females aged givenAge or above (default 30)
async function findFemalesOver30(givenAge = 30) {
    return await Person.find({
        gender: 'Female',
        age: { $gte: givenAge }
    })
        .sort({ salary: 1 })
        .select('name salary age gender')
        .limit(10);
}

// Count all documents
async function countDocuments() {
    return await Person.countDocuments();
}

// Delete all documents where age is greater than or equal to minAge
async function deleteManyPersons(minAge = 45) {
    return await Person.deleteMany({
        age: { $gte: minAge }
    });
}

// Update all documents of a given gender and set their salary
async function updateManyPersons(gender = 'Female', salary = 5555) {
    return await Person.updateMany(
        { gender: gender },
        { salary: salary }
    );
}

module.exports = {
    insertOne,
    insertMany,
    findAll,
    findFemalesOver30,
    countDocuments,
    deleteManyPersons,
    updateManyPersons
};
