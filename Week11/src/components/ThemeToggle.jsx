import { useTheme } from '../context/ThemeContext.jsx';

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button onClick={toggleTheme}>
      Theme: {theme} (click to switch)
    </button>
  );
}

export default ThemeToggle;
