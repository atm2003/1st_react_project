import { useState } from 'react';
import './App.css';
import Header from './components/Header';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import EmptyState from './components/EmptyState';

function App() {
  const [todos, setTodos] = useState([
    { id: 1, text: 'Learn React basics', completed: false },
    { id: 2, text: 'Build a Todo App', completed: false },
    { id: 3, text: 'Master Props and State', completed: true }
  ]);

  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(),
      text: text,
      completed: false
    };
    setTodos([...todos, newTodo]);
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  return (
    <div className="app-container">
      <Header title="Todo List" subtitle="Stay organized, stay productive" />
      <TodoForm onAdd={addTodo} />

      {/* && Operator: conditionally show EmptyState when no todos */}
      {todos.length === 0 && <EmptyState message="No todos yet. Add your first task above!" />}

      <TodoList
        todos={todos}
        onToggle={toggleTodo}
        onDelete={deleteTodo}
      />

      {/* Another && Operator: show footer only when todos exist */}
      {todos.length > 0 && (
        <p className="footer-text">
          {todos.filter((t) => !t.completed).length} task(s) remaining
        </p>
      )}
    </div>
  );
}

export default App;
