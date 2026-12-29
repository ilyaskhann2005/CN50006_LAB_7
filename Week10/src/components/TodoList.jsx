import React from 'react';

// Array state in a class component: always create a new array, never change the old one.
class TodoList extends React.Component {
  state = { text: '', todos: [] };

  handleChange = (e) => {
    this.setState({ text: e.target.value });
  };

  addTodo = () => {
    const text = this.state.text.trim();
    if (text === '') return;
    this.setState((prev) => ({
      todos: [...prev.todos, { id: Date.now(), text, done: false }],
      text: '',
    }));
  };

  toggleTodo = (id) => {
    this.setState((prev) => ({
      todos: prev.todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
    }));
  };

  deleteTodo = (id) => {
    this.setState((prev) => ({ todos: prev.todos.filter((t) => t.id !== id) }));
  };

  render() {
    const { text, todos } = this.state;
    const doneCount = todos.filter((t) => t.done).length;

    return (
      <div>
        <input value={text} onChange={this.handleChange} placeholder="New task" />{' '}
        <button onClick={this.addTodo}>Add</button>

        <ul>
          {todos.map((t) => (
            <li key={t.id}>
              <span
                onClick={() => this.toggleTodo(t.id)}
                style={{ textDecoration: t.done ? 'line-through' : 'none', cursor: 'pointer' }}
              >
                {t.text}
              </span>{' '}
              <button onClick={() => this.deleteTodo(t.id)}>Delete</button>
            </li>
          ))}
        </ul>

        <p>Total: {todos.length}, Done: {doneCount}</p>
      </div>
    );
  }
}

export default TodoList;
