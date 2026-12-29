// Week 11: React Context API compared with Redux
// Name: Muhammad Ilyas   ID: u2997352

import { useState } from 'react';
import { useTheme } from './context/ThemeContext.jsx';
import ThemeToggle from './components/ThemeToggle.jsx';
import PropsDrilling from './components/PropsDrilling.jsx';
import UserContextDemo from './components/UserContextDemo.jsx';
import ContextCart from './components/ContextCart.jsx';
import ReduxCart from './components/ReduxCart.jsx';
import ReduxCounter from './components/ReduxCounter.jsx';

const palette = {
  light: { background: '#ffffff', color: '#111111', border: '#bbbbbb' },
  dark: { background: '#1e1e1e', color: '#f1f1f1', border: '#666666' },
};

const tabs = [
  { id: 'props', label: '1. Props drilling' },
  { id: 'context', label: '2. Context API' },
  { id: 'redux', label: '3. Redux Toolkit' },
  { id: 'compare', label: '4. Comparison' },
];

function Comparison({ border }) {
  const cell = { border: `1px solid ${border}`, padding: '6px 10px', textAlign: 'left' };
  const rows = [
    ['Where it comes from', 'Built into React', 'Separate library (@reduxjs/toolkit, react-redux)'],
    ['Setup', 'createContext, Provider, useContext', 'configureStore, slices, Provider, useSelector, useDispatch'],
    ['Best for', 'Values that change rarely (theme, logged-in user, language)', 'Large shared state that changes often'],
    ['Updating state', 'useState or useReducer inside the provider', 'Dispatch actions to reducers in slices'],
    ['Re-rendering', 'Every component using the context re-renders when its value changes', 'useSelector re-renders a component only when the selected value changes'],
    ['Debugging tools', 'React Developer Tools', 'Redux DevTools (action history and time travel)'],
    ['Amount of code', 'Small', 'More, but very structured'],
  ];

  return (
    <div>
      <h3>Context API and Redux compared</h3>
      <table style={{ borderCollapse: 'collapse', width: '100%' }}>
        <thead>
          <tr>
            <th style={cell}>Feature</th>
            <th style={cell}>Context API</th>
            <th style={cell}>Redux Toolkit</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r[0]}>
              <td style={cell}><strong>{r[0]}</strong></td>
              <td style={cell}>{r[1]}</td>
              <td style={cell}>{r[2]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function App() {
  const { theme } = useTheme();
  const colours = palette[theme];
  const [tab, setTab] = useState('props');

  return (
    <div
      style={{
        minHeight: '100vh',
        padding: '20px',
        fontFamily: 'Arial, sans-serif',
        background: colours.background,
        color: colours.color,
      }}
    >
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h1>Week 11 - Context API vs Redux</h1>

        {/* The theme comes from the Context API and is used by this whole page */}
        <ThemeToggle />

        <div style={{ margin: '16px 0' }}>
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              style={{ marginRight: '8px', fontWeight: tab === t.id ? 'bold' : 'normal' }}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div style={{ border: `1px solid ${colours.border}`, padding: '12px 16px' }}>
          {tab === 'props' && <PropsDrilling />}
          {tab === 'context' && (
            <>
              <UserContextDemo />
              <hr />
              <ContextCart />
            </>
          )}
          {tab === 'redux' && (
            <>
              <ReduxCounter />
              <hr />
              <ReduxCart />
            </>
          )}
          {tab === 'compare' && <Comparison border={colours.border} />}
        </div>
      </div>
    </div>
  );
}

export default App;
