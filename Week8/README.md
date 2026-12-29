# Week 8: MongoDB CRUD with Mongoose

Name: Muhammad Ilyas | ID: u2997352

## How to run

1. Make sure MongoDB is running (`Get-Service MongoDB` shows Running) or you have an Atlas connection string.
2. In the VS Code terminal, inside the `Week8` folder:

```powershell
npm install
node index.js
```

To use Atlas instead of the local database:

```powershell
$env:MONGO_URI = "mongodb+srv://<user>:<password>@<cluster>.mongodb.net/Week8"
node index.js
```

Put your own user name and password in the string. Do not share it or upload it to GitHub.

## What the program does

The database is `Week8` and the collection is `personCollection`.

| Task | Function | Mongoose method |
|---|---|---|
| 1 | `insertOne()` | `new Person({...}).save()` |
| 2 | `insertMany()` | `Person.insertMany([...])` |
| 3 | `findAll()` | `Person.find({}).sort().select().limit()` |
| 4 | `findFemalesOver30()` | `Person.find({ gender, age: { $gte } })` |
| 5 | `countDocuments()` | `Person.countDocuments()` |
| 6 | `deleteManyPersons()` | `Person.deleteMany({ age: { $gte: 45 } })` |
| 7 | `updateManyPersons()` | `Person.updateMany({ gender: 'Female' }, { salary: 5555 })` |
| Portfolio | `addCities()`, `insertWithCity()`, `findByCity()` | `updateMany`, `insertMany`, `find({ city })` |

Every time you run the program it inserts new records, so the counts go up each run.

## Following the lab step by step

The lab asks you to add one function at a time. To do that, keep only one `await` line in `main()` at first, run `node index.js`, check the result, then add the next line.

## Screenshots for the portfolio

- The Person schema with the `city` field
- The code that sets or inserts the city values
- The `findByCity` code
- Terminal output showing the query results
- MongoDB Compass (or Atlas) showing the `personCollection` records with `city` filled in
- Compass showing the `Week8` database and `personCollection` collection

## Explanations to include in the portfolio

- **`save()`**: stores one new document in the collection.
- **`insertMany()`**: stores an array of documents in one operation.
- **`find()`**: returns documents that match a filter; `sort`, `select` and `limit` shape the result.
- **`countDocuments()`**: returns how many documents match (all, if no filter).
- **`deleteMany()`**: removes every document that matches the filter.
- **`updateMany()`**: changes every document that matches the filter.
- **`async` / `await`**: wait for each database operation to finish before the next line runs.
- **`try` / `catch` / `finally`**: handle errors safely, and always close the connection at the end.
