// Week 8: MongoDB CRUD operations in a Node.js application using Mongoose
// Name: Muhammad Ilyas   ID: u2997352
//
// Tasks 1 to 7 follow the lab tutorial. The "Portfolio Activity" at the end
// extends the schema with a city field and queries by city.

const mongoose = require('mongoose');

// Local MongoDB. For Atlas, set the MONGO_URI environment variable or paste
// your own connection string here (include /Week8 as the database name).
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/Week8';

// ---------- Schema and model ----------
const PersonSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    age: Number,
    gender: String,
    salary: Number,
    city: String            // Portfolio Activity: new field
});

const Person = mongoose.model(
    'modelname',
    PersonSchema,
    'personCollection'
);

// ---------- Task 1: insert one document ----------
async function insertOne() {

    const doc1 = new Person({
        name: 'NHQ',
        age: 32,
        gender: 'Male',
        salary: 1234
    });

    const savedDoc = await doc1.save();

    console.log('One document inserted');
    console.log(savedDoc);
}

// ---------- Task 2: insert many documents ----------
async function insertMany() {

    const manypersons = [
        { name: 'SimonNHQ', age: 42, gender: 'Male', salary: 3456 },
        { name: 'NeeshaNN', age: 53, gender: 'Female', salary: 1000 },
        { name: 'MaryNHQ', age: 27, gender: 'Female', salary: 5402 },
        { name: 'MikeNJQ', age: 40, gender: 'Male', salary: 4519 }
    ];

    const result = await Person.insertMany(manypersons);

    console.log('Many documents inserted');
    console.log(result);
}

// ---------- Task 3: find all documents ----------
async function findAll() {

    const docs = await Person.find({})
        .sort({ salary: 1 })            // sort by salary ascending
        .select('name salary age')
        .limit(100);

    console.log('Showing multiple documents');

    docs.forEach(doc => {
        console.log(doc.age, doc.name, doc.salary);
    });
}

// ---------- Task 4: females aged 30 or above ----------
async function findFemalesOver30() {

    const givenAge = 30;

    const docs = await Person.find({
        gender: 'Female',
        age: { $gte: givenAge }
    })
        .sort({ salary: 1 })
        .select('name salary age')
        .limit(10);

    console.log(`Females aged ${givenAge} or above:`);

    docs.forEach(doc => {
        console.log(doc.age, doc.name, doc.salary);
    });
}

// ---------- Task 5: count all documents ----------
async function countDocuments() {

    const count = await Person.countDocuments();

    console.log('Total Documents Count:', count);
}

// ---------- Task 6: delete documents for a given criteria ----------
// The tutorial code deletes every person whose age is 45 or more.
async function deleteManyPersons() {

    const result = await Person.deleteMany({
        age: { $gte: 45 }
    });

    console.log('Deleted documents:', result);
}

// ---------- Task 7: update all females, set salary to 5555 ----------
async function updateManyPersons() {

    const result = await Person.updateMany(
        { gender: 'Female' },
        { salary: 5555 }
    );

    console.log('Update successful');
    console.log(result);
}

// ---------- Portfolio Activity ----------
// 1. The schema above now has a "city" field.
// 2. Insert values for the city field for at least three records.
async function addCities() {

    const updates = [
        { name: 'NHQ', city: 'London' },
        { name: 'SimonNHQ', city: 'Lahore' },
        { name: 'MaryNHQ', city: 'London' },
        { name: 'MikeNJQ', city: 'Karachi' }
    ];

    for (const u of updates) {
        const result = await Person.updateMany(
            { name: u.name },
            { city: u.city }
        );
        console.log(`City set for ${u.name}: ${u.city} (matched ${result.matchedCount}, modified ${result.modifiedCount})`);
    }
}

// Insert new people that already include a city.
async function insertWithCity() {

    const result = await Person.insertMany([
        { name: 'AishaK', age: 29, gender: 'Female', salary: 3100, city: 'Manchester' },
        { name: 'BilalR', age: 35, gender: 'Male', salary: 2900, city: 'Lahore' },
        { name: 'ZainabS', age: 31, gender: 'Female', salary: 4100, city: 'London' }
    ]);

    console.log('Documents with city inserted:', result.length);
}

// 3. Query: show only the people from a specific city.
async function findByCity(city) {

    const docs = await Person.find({ city: city })
        .sort({ name: 1 })
        .select('name age gender salary city');

    console.log(`People from ${city}: ${docs.length}`);

    docs.forEach(doc => {
        console.log(doc.name, doc.age, doc.gender, doc.salary, doc.city);
    });
}

// ---------- main ----------
async function main() {

    try {

        await mongoose.connect(MONGO_URI);
        console.log(`Connected to ${MONGO_URI}`);

        // Tasks 1 to 7 (add one line at a time and run after each, as in the lab)
        await insertOne();
        await insertMany();
        await findAll();
        await findFemalesOver30();
        await countDocuments();
        await deleteManyPersons();
        await updateManyPersons();

        // Portfolio Activity
        await addCities();
        await insertWithCity();
        await findByCity('London');

    } catch (err) {

        console.error('Error:', err);

    } finally {

        await mongoose.connection.close();
        console.log('Connection closed');

    }
}

main();
