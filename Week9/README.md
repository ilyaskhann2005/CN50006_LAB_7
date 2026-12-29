# Week 9: Express REST API with MongoDB

Name: Muhammad Ilyas | ID: u2997352

## Files

| File | Purpose |
|---|---|
| `index.js` | The Express application and all REST routes |
| `Week4Lab.js` | The MongoDB CRUD functions (Mongoose) used by the routes |
| `Students.json` | Simple JSON data source for Exercise 3 |
| `StudentInfo.html` | Student form that posts to `/submit-data` |
| `PersonForm.html` | Employee form that posts to `/insertOne` |

## How to run

1. Make sure MongoDB is running (`Get-Service MongoDB` shows Running), or have an Atlas connection string.
2. In the VS Code terminal, inside the `Week9` folder:

```powershell
npm install
node index.js
```

You should see `Server is running on port 5000` and `Connected to MongoDB`.

To use Atlas instead of the local database (the database name at the end is `Employee`):

```powershell
$env:MONGO_URI = "mongodb+srv://<user>:<password>@<cluster>.mongodb.net/Employee"
node index.js
```

Use your own user name and password. Do not upload them to GitHub. The connection string is read at the top of `index.js` (`MONGO_URI`).

After changing any file, press **Ctrl + C** in the terminal and run `node index.js` again.

## URLs to test in the browser

| URL | What it shows |
|---|---|
| `http://localhost:5000/` | Hello message |
| `http://localhost:5000/about` | About message |
| `http://localhost:5000/users/33/books/123` | The two URL parameters as JSON |
| `http://localhost:5000/user/33/books/123` | "Cannot GET" (the route is `/users`, not `/user`) |
| `http://localhost:5000/GetStudents` | All students from `Students.json` |
| `http://localhost:5000/GetStudent/1` (also 2, 3) | One student |
| `http://localhost:5000/GetStudent/4` | 404 "Student Not Found" |
| `http://localhost:5000/studentinfo` | Student form (submit it to see the JSON result) |
| `http://localhost:5000/Showform` | Employee form (submit it to insert a person) |
| `http://localhost:5000/persons` | All persons in MongoDB |
| `http://localhost:5000/findFemalesOver30` | Females aged 30 or above (add `?age=40` to change) |
| `http://localhost:5000/countDocuments` | Total number of records |

## Testing the other API routes in PowerShell

Open a second terminal and run these while the server is running:

```powershell
# POST /insertMany  (insert several persons)
Invoke-RestMethod -Uri http://localhost:5000/insertMany -Method POST -ContentType "application/json" -Body '[{"name":"Simon","age":42,"gender":"Male","salary":3456},{"name":"Neesha","age":53,"gender":"Female","salary":1000},{"name":"Mary","age":27,"gender":"Female","salary":5402}]'

# GET /findFemalesOver30
Invoke-RestMethod -Uri http://localhost:5000/findFemalesOver30

# GET /countDocuments
Invoke-RestMethod -Uri http://localhost:5000/countDocuments

# PUT /updateManyPersons  (set the salary of all females)
Invoke-RestMethod -Uri http://localhost:5000/updateManyPersons -Method PUT -ContentType "application/json" -Body '{"gender":"Female","salary":5555}'

# DELETE /deleteManyPersons  (delete everyone aged 45 or above)
Invoke-RestMethod -Uri "http://localhost:5000/deleteManyPersons?minAge=45" -Method DELETE
```

## Evidence for the portfolio

- Screenshots of the REST APIs running (terminal showing the server and "Connected to MongoDB")
- Screenshots of the output in the browser or PowerShell for each route
- Screenshots of the matching records in MongoDB Compass (database `Employee`, collection `personCollection`)
- A link to your GitHub repository with this code (do not include your database password)

## Reflection draft (about 190 words)

Please change this so that it matches your own experience before you submit it.

In this lab I learned how Express.js is used to build a REST API. I created routes with `app.get`, `app.post`, `app.put` and `app.delete`, and I used `req.params` to read values from the URL, such as the student number in `/GetStudent/1`. I also read a JSON file with the `fs` module and sent results to the browser with `res.json()`.

I connected the routes to MongoDB by importing the functions from `Week4Lab.js`. Each route calls one function. For example, the `/persons` route calls `findAll()` and sends the records back as JSON. The HTML form posts its data to `/insertOne`, where `req.body` is passed to the `insertOne` function.

The main challenge was making sure that MongoDB was running and that the connection string was correct. When the connection failed, I checked the MongoDB service and the Atlas network access list. I also had to remember to restart the server after every change.

To create the `findFemalesOver30` API, I imported the function, made a GET route, read the optional age from `req.query`, called the function with `await` inside `try` and `catch`, and returned the result with `res.json()`.
