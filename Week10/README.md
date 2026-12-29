# Week 10: React Class Components

Name: Muhammad Ilyas | ID: u2997352

## How to run

Option A: run this folder as it is.

```powershell
cd Week10
npm install
npm run dev
```

Open the link shown in the terminal (usually `http://localhost:5173/`).

Option B: use an existing Vite React project (for example your Week 7 `my-react-app`). Copy the `src` folder from this zip over the project's `src` folder, then run `npm run dev`.

If PowerShell says "running scripts is disabled", run this once and open a new terminal:

```powershell
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
```

## What is in the project

| File | Shows |
|---|---|
| `components/Welcome.jsx` | A class component that reads `this.props` |
| `components/Counter.jsx` | `this.state`, `setState`, and two ways to bind `this` (constructor `bind` and arrow functions) |
| `components/LifecycleDemo.jsx` | `constructor`, `render`, `componentDidMount`, `componentDidUpdate`, `componentWillUnmount` with a clock and a mount/unmount button |
| `components/StudentForm.jsx` | A controlled form with an object in state |
| `components/TodoList.jsx` | An array in state (add, mark as done, delete) |
| `components/Students.jsx` | A parent and child class component, with a function passed as a prop |
| `components/ErrorBoundary.jsx` and `BuggyCounter.jsx` | An error boundary, which only class components can be |
| `App.jsx` | A class component that puts everything on one page |

## Things to try (for your screenshots)

1. Click +1, -1 and Reset on the counter.
2. Watch the lifecycle log. Click **Unmount Clock**, then **Mount Clock**, and see `componentWillUnmount` and `componentDidMount` appear.
3. Fill in the form and submit it.
4. Add three tasks, mark one as done and delete one.
5. Select a student card.
6. Click Increase on the buggy counter until it reaches 3. The error message appears instead of a blank page. Click **Try again**.

## Class components and function components

| Idea | Class component | Function component (Hooks) |
|---|---|---|
| Definition | `class A extends React.Component` | `function A(props)` |
| Output | `render()` returns JSX | The function returns JSX |
| Props | `this.props.name` | `props.name` |
| State | `this.state` and `this.setState()` | `useState` |
| Events | Must take care of `this` (bind or arrow function) | No `this` |
| After first render | `componentDidMount` | `useEffect(() => {...}, [])` |
| After each update | `componentDidUpdate` | `useEffect(() => {...})` |
| Clean up | `componentWillUnmount` | The function returned from `useEffect` |
| Error boundary | Possible | Not possible yet |

New code is usually written with function components and Hooks, but many older projects still use class components, so it is important to be able to read and write both.

## Lifecycle order

1. **Mounting:** `constructor` then `render` then `componentDidMount`
2. **Updating** (new props or `setState`): `render` then `componentDidUpdate`
3. **Unmounting:** `componentWillUnmount`

## Rules to remember

- Call `super(props)` first in a constructor.
- Never change `this.state` directly. Always use `this.setState`.
- `setState` can be asynchronous. If the new state depends on the old state, pass a function: `this.setState(prev => ({ count: prev.count + 1 }))`.
- For objects and arrays, make a new copy with `...` instead of changing the old one.
- Give every list item a unique `key`.

## Screenshots to include in the portfolio

- Terminal with `npm run dev` running
- The page with all seven sections
- The lifecycle log after mounting and unmounting
- The form after submitting
- The todo list with a task marked as done
- The error boundary message, and the page after "Try again"
- `Counter.jsx` and `LifecycleDemo.jsx` in VS Code
