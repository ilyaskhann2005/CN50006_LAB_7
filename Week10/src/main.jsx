import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';

// StrictMode is left out on purpose in this lab. In development it runs
// componentDidMount and componentWillUnmount twice, which would make the
// lifecycle messages on the screen confusing.
createRoot(document.getElementById('root')).render(<App />);
