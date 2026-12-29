// Week 5: functional components, event handling and state with hooks (useState)
// Name: Muhammad Ilyas   ID: u2997352
import Counter from './components/Counter.jsx';
import ToggleBox from './components/ToggleBox.jsx';
import LiveInput from './components/LiveInput.jsx';
import StudentForm from './components/StudentForm.jsx';
import TodoList from './components/TodoList.jsx';

function App() {
  return (
    <div style={{ fontFamily: 'Arial, sans-serif', maxWidth: '800px', margin: '20px auto' }}>
      <h1>Week 5: Hooks and Events</h1>
      <Counter /><hr />
      <ToggleBox /><hr />
      <LiveInput /><hr />
      <StudentForm /><hr />
      <TodoList />
    </div>
  );
}
export default App;
