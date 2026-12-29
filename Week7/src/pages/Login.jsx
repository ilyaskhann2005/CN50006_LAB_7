import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

// useNavigate moves to another page from code
function Login() {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    if (username === 'admin' && password === '1234') {
      navigate('/students');
    } else {
      setError('Invalid username or password');
    }
  }

  return (
    <div>
      <h2>Login</h2>
      <p>Hint for testing: admin / 1234</p>
      <form onSubmit={handleSubmit}>
        <p><label>Username: <input value={username} onChange={(e) => setUsername(e.target.value)} /></label></p>
        <p><label>Password: <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} /></label></p>
        <button type="submit">Login</button>
      </form>
      {error && <p style={{ color: 'crimson' }}>{error}</p>}
    </div>
  );
}
export default Login;
