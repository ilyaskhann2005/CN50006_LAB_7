// Week 2: imports Peoples.csv into database PeopleDB, collection people.
// This does the same job as "ADD DATA > Import JSON or CSV file" in Compass.
// Use EITHER this script OR the Compass import, not both (you would get 500 documents).
const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/PeopleDB';

async function main() {
    try {
        await mongoose.connect(MONGO_URI);
        console.log('Connected to', mongoose.connection.name);

        const lines = fs.readFileSync(path.join(__dirname, 'Peoples.csv'), 'utf8')
            .split(/\r?\n/).filter(l => l.trim() !== '');
        const headers = lines[0].split(',');
        const docs = lines.slice(1).map(line => {
            const cells = line.split(',');
            const doc = {};
            headers.forEach((h, i) => { doc[h] = cells[i]; });
            doc.age = Number(doc.age);          // numbers must be numbers, not text
            doc.salary = Number(doc.salary);
            return doc;
        });

        const people = mongoose.connection.collection('people');
        const result = await people.insertMany(docs);
        console.log('Documents imported:', result.insertedCount);
    } catch (err) {
        console.error('Error:', err.message);
    } finally {
        await mongoose.connection.close();
    }
}
main();
