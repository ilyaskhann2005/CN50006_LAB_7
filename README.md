<<<<<<< HEAD
# CN5006 Web and Mobile Application Development: Labs 1 to 11

**Name:** Muhammad Ilyas  **Student ID:** u2997352

Each week has its own folder (`Week1` ... `Week11`). Each folder has its own `README.md` with the exact steps and screenshots to take.
The code follows the teacher's lab manuals. Weeks 4 to 7 (React) and 10 to 11 are built from the lecture topics, because no PDF manual was provided for them.

| Folder | Topic | Needs MongoDB? |
|---|---|---|
| Week1 | First JavaScript program in VS Code, calculator | No |
| Week2 | MongoDB Compass CRUD and aggregation (Peoples.csv) | Yes |
| Week3 | Part A: functions, modules, `os`. Part B: Express basics | No |
| Week4 | React, JSX, props | No |
| Week5 | Hooks (`useState`) and events | No |
| Week6 | Controlled forms | No |
| Week7 | React Router and forms (SPA) | No |
| Week8 | Mongoose CRUD in Node.js | Yes |
| Week9 | Express REST API with MongoDB | Yes |
| Week10 | React class components | No |
| Week11 | Context API vs Redux, React Native (Expo) | No |

---
## A. One-time setup on a NEW laptop (Windows)

1. **Install** (accept the defaults):
   - Node.js LTS: https://nodejs.org
   - Visual Studio Code: https://code.visualstudio.com
   - Git: https://git-scm.com/downloads
   - MongoDB Community Server **and MongoDB Compass**: https://www.mongodb.com/try/download/community
     (in the installer keep "Install MongoDB as a Service" ticked and also tick Compass)
2. **Close every terminal and VS Code, then open a new Command Prompt** (cmd). Check:
```
node -v
npm -v
git --version
```
   Each must print a version number. If `node` is "not recognised", restart the laptop once.
3. **If PowerShell says "running scripts is disabled"** (only if you use PowerShell), run once:
```
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
```
   The manuals say to use **Command Prompt**, so prefer cmd.
4. **Check MongoDB is running** (needed for Weeks 2, 8 and 9). Open Compass and connect to `mongodb://localhost:27017`.
   If it cannot connect, start the service from an **Administrator** Command Prompt:
```
net start MongoDB
```
   If `mongosh` or `mongod` is "not recognised", add the MongoDB `bin` folder to Path
   (for example `C:\Program Files\MongoDB\Server\8.0\bin`; check the real version number in that folder), then open a new terminal.
5. **Unzip** `CN5006_All_Labs_1_to_11.zip` to a simple folder, for example `C:\CN5006_Labs`.
   Do not unzip it inside OneDrive or a folder with spaces in the path.
6. Open the folder in VS Code (File > Open Folder), then open a terminal (Terminal > New Terminal; choose Command Prompt from the drop-down).

## MongoDB Atlas instead of local MongoDB (optional)
Create your own cluster and database user, allow your IP (or `0.0.0.0/0` for lab use) under Network Access, then in the **same terminal** before running the week:
```
set MONGO_URI=mongodb+srv://YOUR_USER:YOUR_PASSWORD@YOURCLUSTER.mongodb.net/Week8
```
(use `/PeopleDB` for Week2 and `/Employee` for Week9). Never write your password inside the code or upload it to GitHub.
The code reads `MONGO_URI` and falls back to the local database when it is not set.

---
## B. Run every week (copy and paste, from the unzipped folder)

All commands are for Command Prompt. `cd` first into the week folder. Stop any running server with **Ctrl + C**.

### Week 1
```
cd C:\CN5006_Labs\Week1
node -v
node index.js
node calculator.js
npm install
node positive_negative_zero.js
```

### Week 2 (Compass first, see Week2\README.md)
```
cd C:\CN5006_Labs\Week2
npm install
node importCsv.js        (only if you did NOT import Peoples.csv in Compass)
node aggregations.js
```

### Week 3
```
cd C:\CN5006_Labs\Week3\Part_A_JS_Modules
node Employeeinfo.js
node index.js
node Exercise4.js
node PortfolioTask.js

cd C:\CN5006_Labs\Week3\Part_B_Express_Basics
npm install
node index.js
```
Part B: open http://localhost:5000 and the URLs listed in its README.

### Weeks 4, 5, 6, 7, 10, 11 (React with Vite: same commands)
```
cd C:\CN5006_Labs\Week4
npm install
npm run dev
```
Open the link it prints (http://localhost:5173/). Press Ctrl + C to stop. Repeat with `Week5`, `Week6`, `Week7`, `Week10`, `Week11`.
(The first `npm install` in each folder takes a minute. Do **not** copy a `node_modules` folder from another laptop.)

### Week 8
```
cd C:\CN5006_Labs\Week8
npm install
node index.js
```
Then open Compass: database `Week8`, collection `personCollection`.

### Week 9
```
cd C:\CN5006_Labs\Week9
npm install
node index.js
```
Open http://localhost:5000/Showform, /persons, /countDocuments and so on (see Week9\README.md).

### Week 11 mobile app (optional)
See `Week11\README.md`, Part B (Expo Go on your Android phone).

---
## C. Put everything on GitHub (new repository)

Repository to use: https://github.com/ilyaskhann2005/CN50006_LAB_7

**1. Remove the OLD local repository from VS Code / your laptop (this only deletes local files and the Git link, not GitHub):**
Close VS Code, then in Command Prompt:
```
rmdir /s /q C:\path\to\old-project-folder
```
(or, if you want to keep the old files but stop using Git in that folder: `cd` into it and run `rmdir /s /q .git`).
Deleting the old repository on the GitHub website is a separate step you do yourself: GitHub > the old repository > Settings > scroll to the bottom > Delete this repository.

**2. Set your Git name and email (once per laptop):**
```
git config --global user.name "Muhammad Ilyas"
git config --global user.email "YOUR_GITHUB_EMAIL"
```

**3. Clone the new repository and copy the weeks into it:**
```
cd C:\
git clone https://github.com/ilyaskhann2005/CN50006_LAB_7.git
```
Copy the folders `Week1` to `Week11` and this `README.md` into `C:\CN50006_LAB_7` (File Explorer copy and paste).
(The `.gitignore` file in the zip stops `node_modules` from being uploaded.)

**4. Upload:**
```
cd C:\CN50006_LAB_7
git add .
git commit -m "CN5006 labs week 1 to 11"
git push origin main
```
GitHub asks you to sign in in a browser the first time. If the branch is called `master`, use `git push origin master`.
Check the repository page in the browser: you must see the 11 folders and **no** password or connection string anywhere in the files.
Put the link in your portfolio.

---
## D. Portfolio reminders (from the manuals)
- Portfolio is due in **Week 11** on Moodle. Show your lab tutor each finished lab.
- Screenshots must show the **code, the terminal output and the system date/time**. Marks are given only with evidence of execution.
- Week 3 file name format: `LabGroup_StudentID_LabtutorName.pdf`.
- Write the reflections in your own words (see each week's README).
=======
# CN50006_LAB_7
>>>>>>> 07c21580c411ee65676d81be9e92bc543b9cab6d
