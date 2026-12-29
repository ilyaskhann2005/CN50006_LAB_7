# Week 11: Advanced React Topics: Context API vs Redux, React Mobile, Management Tools

Name: Muhammad Ilyas | ID: u2997352

## Part A: Web project (Context API compared with Redux Toolkit)

### How to run

```powershell
cd Week11
npm install
npm run dev
```

Open the link shown in the terminal (usually `http://localhost:5173/`).

If you copy the `src` folder into an existing Vite React project instead, also run:

```powershell
npm install @reduxjs/toolkit react-redux
```

If PowerShell says "running scripts is disabled", run this once and open a new terminal:

```powershell
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
```

### What is in the page

| Tab | Shows |
|---|---|
| 1. Props drilling | A value passed through three levels of components that do not need it |
| 2. Context API | The same tree with `useContext`, and a shopping cart built with Context and `useReducer` |
| 3. Redux Toolkit | A counter and the same shopping cart built with a Redux store, slices, `useSelector` and `useDispatch` |
| 4. Comparison | A table comparing the two |

The **Theme** button at the top uses the Context API, and the whole page changes between light and dark.

### Files

| File | Purpose |
|---|---|
| `src/main.jsx` | Wraps the app in the Redux `Provider` and the Context providers |
| `src/context/ThemeContext.jsx`, `UserContext.jsx` | Context with `createContext`, a provider and a custom hook |
| `src/context/CartContext.jsx` | Context combined with `useReducer` |
| `src/redux/counterSlice.js`, `cartSlice.js`, `store.js` | Redux Toolkit slices and the store |
| `src/components/*` | The demo components |

### Things to try (for screenshots)

1. Tab 1: type a new name and see it reach Level 3.
2. Tab 2: type a name, add products to the Context cart, remove one, clear the cart.
3. Click the Theme button and see the page change.
4. Tab 3: use the counter buttons and add products to the Redux cart.
5. Tab 4: the comparison table.
6. Optional: install **Redux DevTools** in Chrome, open the browser developer tools, and look at the actions on the Redux tab.

### Context API and Redux compared

| Feature | Context API | Redux (Redux Toolkit) |
|---|---|---|
| Source | Built into React | Extra libraries |
| Setup | `createContext`, a Provider and `useContext` | `configureStore`, slices, a Provider, `useSelector`, `useDispatch` |
| Best for | Values that rarely change (theme, user, language) | Large shared state that changes often |
| Updating state | `useState` or `useReducer` in the provider | Dispatching actions to reducers |
| Re-rendering | All components using the context re-render when its value changes | `useSelector` re-renders only when the selected value changes |
| Debugging | React Developer Tools | Redux DevTools with action history and time travel |
| Code size | Small | More code, but a clear structure |

In short: use Context for simple, global values, and use Redux when many parts of a big application share state that changes a lot.

## Part B: React mobile (Android) with React Native and Expo

The folder `mobile-expo` contains an `App.js` with a counter, a task list and a Context value. React Native uses the same ideas as React (components, props, state, Context), but its building blocks are `View`, `Text`, `Button`, `TextInput` and `FlatList` instead of HTML tags.

### How to run

1. Install Node.js (you already have it). On your Android phone install **Expo Go** from the Play Store.
2. In a new folder, in the terminal:

```powershell
npx create-expo-app@latest MobileApp
cd MobileApp
```

3. Replace the generated `App.js` with the `mobile-expo/App.js` from this zip. (If the template has an `app` folder with a different structure, create `App.js` in the project root and make sure `package.json` has `"main": "App.js"`, or follow the template's instructions for the entry file.)
4. Start the project:

```powershell
npx expo start
```

5. Scan the QR code with Expo Go on your phone (the phone and laptop must be on the same WiFi), or press `a` to open an Android emulator if Android Studio is installed.

I have not run the mobile example here, so if the Expo template shows an error, send me the message and I will fix it.

## Part C: React management tools

| Tool | What it is used for |
|---|---|
| **Node.js and npm** | Run JavaScript, install and manage packages |
| **Vite** | Create and run React projects quickly (replaces the older Create React App) |
| **Visual Studio Code** | Code editor |
| **Git and GitHub** | Version control and sharing code |
| **React Developer Tools** (browser extension) | Inspect components, props and state |
| **Redux DevTools** (browser extension) | See every Redux action and the state after it |
| **Expo and Expo Go** | Build and test React Native mobile apps |
| **ESLint and Prettier** | Find mistakes and format code consistently |

## Screenshots to include in the portfolio

- Terminal with `npm run dev` running
- Each of the four tabs
- The page in dark theme
- `ThemeContext.jsx` and `cartSlice.js` in VS Code
- Redux DevTools showing actions (optional)
- The mobile app on your phone or an emulator (optional)
