# Week 2: MongoDB with Compass (CRUD and Aggregation)

Name: Muhammad Ilyas | ID: u2997352

## Important
`Peoples.csv` in this folder is a **sample file** (250 people, same columns as the teacher's file:
firstName, lastName, gender, age, email, education, salary, maritalStatus).
If your teacher's `Peoples.csv` is available on Moodle, **use that one** for your screenshots (replace this file or import the Moodle file in Compass).

## Part 1: Compass (manual steps, take screenshots)
1. Start MongoDB (see the top-level README). Open **MongoDB Compass** > **Add new connection**.
   Hostname `localhost`, Port `27017` (or URI `mongodb://localhost:27017`) > **Save & Connect**.
2. **Create database**: database name `PeopleDB`, collection name `people`.
3. Open `people` > **ADD DATA** > **Import JSON or CSV file** > choose `Peoples.csv`.
   Make sure `age` and `salary` are type **Int32/Number**. Note the number of documents.
4. **Documents tab**: look at the List, JSON and Table views. Do not change `_id`.
5. **Insert** a document: ADD DATA > Insert document > add fields (+) from 2 to 9 > Insert.
6. **Update** a document: hover, click the pencil icon, double-click a value, change it, press Enter, click Update.
7. **Delete** a document: hover, click the trash can icon, click Delete.
8. **Aggregations tab**: paste the stages from `compass_stages.md`. Take screenshots of each result.
9. Optional: use the "Export to language" button (->) and choose Node.

## Part 2: The same work in Node.js (optional extra evidence)
Command Prompt, inside the `Week2` folder:
```
npm install
node importCsv.js      (ONLY if you did not import the CSV in Compass)
node aggregations.js
```
`aggregations.js` runs the tutorial queries and the four lab tasks and prints a table for each.

For MongoDB Atlas, set the connection string first (Command Prompt):
```
set MONGO_URI=mongodb+srv://USER:PASSWORD@YOURCLUSTER.mongodb.net/PeopleDB
```

## Lab tasks (from the manual)
1. Education = Master: avg, min, max age and avg, min, max salary, grouped by marital status.
2. Min, max, average salary of each age group of females.
3. The same for males.
4. Count married and unmarried females and males.

## Reflection
Write about 150 words: what a collection, document and field are, what `$match` and `$group` do, a problem you had and how you solved it.
