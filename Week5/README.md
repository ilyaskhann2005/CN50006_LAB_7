# Week 5: Functional components, event handling and hooks (useState)

Name: Muhammad Ilyas | ID: u2997352

## Run (Command Prompt, inside this Week5 folder)
```
npm install
npm run dev
```
Open http://localhost:5173/

## Components
| Component | State | Event |
|---|---|---|
| Counter | number | onClick |
| ToggleBox | true/false | onClick |
| LiveInput | string | onChange |
| StudentForm | object | onChange, onSubmit |
| TodoList | array | onClick, add, toggle, delete |

## Things to do for screenshots
Click +1 / -1 / Reset, toggle the message, type in the live input, submit the form, add three tasks, mark one done and delete one. Take one screenshot of the whole page with data in it.

## Rules to mention in your report
Never change state directly (use the setter), copy objects and arrays with `...`, use `e.preventDefault()` in `onSubmit`, give list items a unique `key`.
