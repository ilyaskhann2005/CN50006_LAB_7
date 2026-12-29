// Week 10: Class components
// Name: Muhammad Ilyas   ID: u2997352

import React from 'react';
import Welcome from './components/Welcome.jsx';
import Counter from './components/Counter.jsx';
import LifecycleDemo from './components/LifecycleDemo.jsx';
import StudentForm from './components/StudentForm.jsx';
import TodoList from './components/TodoList.jsx';
import Students from './components/Students.jsx';
import ErrorBoundary from './components/ErrorBoundary.jsx';
import BuggyCounter from './components/BuggyCounter.jsx';

const sectionStyle = {
  border: '1px solid #bbb',
  borderRadius: '6px',
  padding: '12px 16px',
  margin: '16px 0',
};

// App itself is a class component too.
class App extends React.Component {
  render() {
    return (
      <div style={{ maxWidth: '760px', margin: '0 auto', padding: '20px', fontFamily: 'Arial, sans-serif' }}>
        <h1>Week 10 - React Class Components</h1>

        <section style={sectionStyle}>
          <h2>1. Class component with props</h2>
          <Welcome name="Muhammad Ilyas" course="MERN" />
        </section>

        <section style={sectionStyle}>
          <h2>2. State and events (this binding)</h2>
          <Counter />
        </section>

        <section style={sectionStyle}>
          <h2>3. Lifecycle methods</h2>
          <LifecycleDemo />
        </section>

        <section style={sectionStyle}>
          <h2>4. Controlled form</h2>
          <StudentForm />
        </section>

        <section style={sectionStyle}>
          <h2>5. Todo list (array state)</h2>
          <TodoList />
        </section>

        <section style={sectionStyle}>
          <h2>6. Parent and child components</h2>
          <Students />
        </section>

        <section style={sectionStyle}>
          <h2>7. Error boundary (only class components can do this)</h2>
          <ErrorBoundary>
            <BuggyCounter />
          </ErrorBoundary>
        </section>
      </div>
    );
  }
}

export default App;
