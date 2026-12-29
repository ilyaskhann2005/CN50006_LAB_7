# Week 4: React, JSX expressions, props and functions

Name: Muhammad Ilyas | ID: u2997352

## Run (Command Prompt, inside this Week4 folder)
```
npm install
npm run dev
```
Open the link shown (usually http://localhost:5173/). Stop with Ctrl + C.

## What is in it
| File | Purpose |
|---|---|
| `src/main.jsx` | starts React in `<div id="root">` |
| `src/App.jsx` | parent component: JSX expressions, `map()` over students |
| `src/components/Greeting.jsx` | props (`name`, `course`) |
| `src/components/StudentCard.jsx` | destructured props, expressions, a function prop `onSelect` |
| `src/components/Counter.jsx` | first use of `useState` |

## Screenshots
1. Terminal with `npm run dev` running.
2. The page in the browser showing the expressions, greeting and student cards.
3. Click "Select" on a card and show the "Selected student" text change.
4. VS Code showing the folder structure.

## Creating the same project from nothing (optional)
```
npm create vite@latest my-react-app -- --template react
cd my-react-app
npm install
npm run dev
```
Then copy the `src` files from this folder.
