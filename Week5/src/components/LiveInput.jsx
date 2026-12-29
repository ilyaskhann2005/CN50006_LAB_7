import { useState } from 'react';

// A controlled input: the value comes from state, onChange updates the state.
function LiveInput() {
  const [name, setName] = useState('');
  return (
    <div>
      <h3>3. Live input</h3>
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Type your name" />
      <p>Hello, {name || 'stranger'}! ({name.length} characters)</p>
    </div>
  );
}
export default LiveInput;
