import { NavLink } from 'react-router-dom';

// NavLink knows which link is active and adds the class "active"
const linkStyle = ({ isActive }) => ({
  marginRight: '14px',
  fontWeight: isActive ? 'bold' : 'normal',
  textDecoration: isActive ? 'underline' : 'none',
  color: isActive ? 'crimson' : 'navy',
});

function Navbar() {
  return (
    <nav style={{ padding: '10px 0', borderBottom: '1px solid #ccc', marginBottom: '16px' }}>
      <NavLink to="/" style={linkStyle} end>Home</NavLink>
      <NavLink to="/about" style={linkStyle}>About</NavLink>
      <NavLink to="/students" style={linkStyle}>Students</NavLink>
      <NavLink to="/contact" style={linkStyle}>Contact</NavLink>
      <NavLink to="/login" style={linkStyle}>Login</NavLink>
    </nav>
  );
}

export default Navbar;
