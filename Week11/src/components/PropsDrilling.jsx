import { useState } from 'react';

// The problem that Context solves: "props drilling".
// Only Level3 needs the user name, but Level1 and Level2 must pass it down too.
function Level3({ user }) {
  return <p>Level 3 uses the value: <strong>{user}</strong></p>;
}

function Level2({ user }) {
  return (
    <div style={{ marginLeft: '16px' }}>
      <p>Level 2 only passes the prop down</p>
      <Level3 user={user} />
    </div>
  );
}

function Level1({ user }) {
  return (
    <div style={{ marginLeft: '16px' }}>
      <p>Level 1 only passes the prop down</p>
      <Level2 user={user} />
    </div>
  );
}

function PropsDrilling() {
  const [user, setUser] = useState('Muhammad Ilyas');

  return (
    <div>
      <h3>Props drilling (without Context)</h3>
      <input value={user} onChange={(e) => setUser(e.target.value)} />
      <Level1 user={user} />
    </div>
  );
}

export default PropsDrilling;
