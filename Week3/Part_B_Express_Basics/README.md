# Week 3 Part B: Express basics

Name: Muhammad Ilyas | ID: u2997352

```
npm install
node index.js
```
You should see `Server is running on port 5000`. Then open these in Chrome (stop the server with Ctrl + C):

| URL | What you should see |
|---|---|
| http://localhost:5000 | Hello! This is my first Express application. |
| http://localhost:5000/about | This is a basic Express application |
| http://localhost:5000/users/33/books/123 | `{"userId":"33","bookId":"123"}` |
| http://localhost:5000/users/334/books/143 | the new numbers are shown |
| http://localhost:5000/user/33/books/123 | **Cannot GET** (the path is `user`, not `users`, so no route matches) |
| http://localhost:5000/GetStudents | JSON with all three students |
| http://localhost:5000/GetStudent/1, /2, /3 | one student each |
| http://localhost:5000/GetStudent/4 | 404 "Student Not Found" (no Student4 in the file) |
| http://localhost:5000/studentinfo | the enrolment form; submit it to see the JSON answer |

Report what you observed for each URL in your portfolio and explain why.
