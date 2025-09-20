import TaskForm from './components/TaskForm.jsx';
import TaskList from './components/TaskList.jsx';

function App() {
  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Task Management App</h1>
      <TaskForm />
      <TaskList />
    </div>
  );
}

export default App;
