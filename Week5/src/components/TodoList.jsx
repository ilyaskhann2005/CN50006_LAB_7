import { useState } from 'react';

// State holds an array. Make a new array instead of changing the old one.
function TodoList() {
  const [text, setText] = useState('');
  const [todos, setTodos] = useState([]);

  const addTodo = () => {
    if (text.trim() === '') return;
    setTodos([...todos, { id: Date.now(), text: text.trim(), done: false }]);
    setText('');
  };
  const toggleTodo = (id) =>
    setTodos(todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  const deleteTodo = (id) => setTodos(todos.filter((t) => t.id !== id));

  const doneCount = todos.filter((t) => t.done).length;

  return (
    <div>
      <h3>5. Todo list (array in state)</h3>
      <input value={text} onChange={(e) => setText(e.target.value)} placeholder="New task" />{' '}
      <button onClick={addTodo}>Add</button>
      <ul>
        {todos.map((t) => (
          <li key={t.id}>
            <span
              onClick={() => toggleTodo(t.id)}
              style={{ cursor: 'pointer', textDecoration: t.done ? 'line-through' : 'none' }}
            >
              {t.text}
            </span>{' '}
            <button onClick={() => deleteTodo(t.id)}>Delete</button>
          </li>
        ))}
      </ul>
      <p>Total: {todos.length} | Done: {doneCount}</p>
    </div>
  );
}
export default TodoList;
