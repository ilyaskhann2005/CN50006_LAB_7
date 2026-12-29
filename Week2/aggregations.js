// Week 2: aggregation pipelines for the people collection (PeopleDB).
// The same pipelines can be typed stage by stage in Compass > Aggregations tab.
const mongoose = require('mongoose');
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/PeopleDB';

async function run(title, people, pipeline) {
    console.log('\n=== ' + title + ' ===');
    const result = await people.aggregate(pipeline).toArray();
    console.table(result.map(r => {
        // round numbers so that the table is easy to read
        const row = {};
        for (const k in r) row[k] = typeof r[k] === 'number' ? Math.round(r[k] * 100) / 100 : r[k];
        return row;
    }));
}

async function main() {
    try {
        await mongoose.connect(MONGO_URI);
        console.log('Connected to', mongoose.connection.name);
        const people = mongoose.connection.collection('people');
        console.log('Total documents:', await people.countDocuments());

        // ---------- Tutorial queries (Bachelor, age >= 21) ----------
        await run('Tutorial 1: Bachelor and age >= 21, average age by gender', people, [
            { $match: { education: 'Bachelor', age: { $gte: 21 } } },
            { $group: { _id: '$gender', Avg: { $avg: '$age' } } }
        ]);

        await run('Tutorial 2: min and max age by gender', people, [
            { $match: { education: 'Bachelor', age: { $gte: 21 } } },
            { $group: { _id: '$gender', MinAge: { $min: '$age' }, MaxAge: { $max: '$age' } } }
        ]);

        await run('Tutorial 3: min, max and average salary by gender', people, [
            { $match: { education: 'Bachelor', age: { $gte: 21 } } },
            { $group: { _id: '$gender',
                MaxSalary: { $max: '$salary' }, MinSalary: { $min: '$salary' }, AvgSalary: { $avg: '$salary' } } }
        ]);

        // ---------- LAB TASKS ----------
        // Task 1: education = Master, avg/min/max age and avg/min/max salary by marital status
        await run('Lab task 1: Master, grouped by marital status', people, [
            { $match: { education: 'Master' } },
            { $group: { _id: '$maritalStatus',
                AvgAge: { $avg: '$age' }, MinAge: { $min: '$age' }, MaxAge: { $max: '$age' },
                AvgSalary: { $avg: '$salary' }, MinSalary: { $min: '$salary' }, MaxSalary: { $max: '$salary' } } }
        ]);

        // Task 2: min, max, average salary of each age group of females
        await run('Lab task 2: females, salary by age', people, [
            { $match: { gender: 'Female' } },
            { $group: { _id: '$age',
                MinSalary: { $min: '$salary' }, MaxSalary: { $max: '$salary' }, AvgSalary: { $avg: '$salary' } } },
            { $sort: { _id: 1 } }
        ]);

        // Task 3: the same for males
        await run('Lab task 3: males, salary by age', people, [
            { $match: { gender: 'Male' } },
            { $group: { _id: '$age',
                MinSalary: { $min: '$salary' }, MaxSalary: { $max: '$salary' }, AvgSalary: { $avg: '$salary' } } },
            { $sort: { _id: 1 } }
        ]);

        // Task 4: count married and unmarried females and males
        await run('Lab task 4: count by gender and marital status', people, [
            { $group: { _id: { gender: '$gender', maritalStatus: '$maritalStatus' }, Count: { $sum: 1 } } },
            { $sort: { '_id.gender': 1, '_id.maritalStatus': 1 } }
        ]);
    } catch (err) {
        console.error('Error:', err.message);
    } finally {
        await mongoose.connection.close();
    }
}
main();
