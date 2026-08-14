function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <div className="todo-content" onClick={() => onToggle(todo.id)}>
        {/* Ternary Operator for conditional checkmark */}
        <span className="checkbox">
          {todo.completed ? '☑' : '☐'}
        </span>

        {/* Ternary Operator for conditional text styling */}
        <span
          className="todo-text"
          style={{
            textDecoration: todo.completed ? 'line-through' : 'none',
            color: todo.completed ? '#aaa' : '#333'
          }}
        >
          {todo.text}
        </span>
      </div>

      <button
        className="delete-btn"
        onClick={() => onDelete(todo.id)}
      >
        🗑
      </button>
    </div>
  );
}

export default TodoItem;
