import { useUser } from '../context/UserContext.jsx';

// The same tree as PropsDrilling, but with Context.
// Level1 and Level2 pass nothing. Level3 reads the value directly.
function Level3() {
  const { user } = useUser();
  return <p>Level 3 reads the value from Context: <strong>{user}</strong></p>;
}

function Level2() {
  return (
    <div style={{ marginLeft: '16px' }}>
      <p>Level 2 has no props</p>
      <Level3 />
    </div>
  );
}

function Level1() {
  return (
    <div style={{ marginLeft: '16px' }}>
      <p>Level 1 has no props</p>
      <Level2 />
    </div>
  );
}

function UserContextDemo() {
  const { user, setUser } = useUser();

  return (
    <div>
      <h3>Same tree using Context</h3>
      <input value={user} onChange={(e) => setUser(e.target.value)} />
      <Level1 />
    </div>
  );
}

export default UserContextDemo;
