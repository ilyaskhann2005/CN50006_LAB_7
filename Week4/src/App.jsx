// Week 4: React, JSX expressions, props and functions
// Name: Muhammad Ilyas   ID: u2997352
import { useState } from 'react';
import Greeting from './components/Greeting.jsx';
import StudentCard from './components/StudentCard.jsx';
import Counter from './components/Counter.jsx';

const students = [
  { id: 'u2997352', name: 'Muhammad Ilyas', age: 21 },
  { id: 'u1000001', name: 'Sara Khan', age: 19 },
  { id: 'u1000002', name: 'Ali Raza', age: 17 },
];

function App() {
  const [selected, setSelected] = useState('nobody');

  const handleSelect = (name) => setSelected(name);

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', maxWidth: '700px', margin: '20px auto' }}>
      <h1>Week 4: React, JSX and Props</h1>

      <h3>JavaScript expressions in JSX</h3>
      <p>2 + 3 = {2 + 3}</p>
      <p>Today is {new Date().toLocaleDateString()}</p>

      <Greeting name="Muhammad Ilyas" course="CN5006 Web and Mobile Application Development" />

      <h3>Students (props and map)</h3>
      <p>Selected student: <strong>{selected}</strong></p>
      {students.map((s) => (
        <StudentCard key={s.id} name={s.name} id={s.id} age={s.age} onSelect={handleSelect} />
      ))}

      <Counter />
    </div>
  );
}

export default App;
