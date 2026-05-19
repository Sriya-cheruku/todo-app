import { useState } from "react";

function App() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");
  const [filter, setFilter] = useState("all");
  const [darkMode, setDarkMode] = useState(false);

  const addTodo = (e) => {
    if (e.key === "Enter" && input.trim() !== "") {
      setTodos([...todos, { id: Date.now(), text: input, completed: false }]);
      setInput("");
    }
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

  const clearCompleted = () => {
    setTodos(todos.filter((todo) => !todo.completed));
  };

  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  const itemsLeft = todos.filter((todo) => !todo.completed).length;

  return (
    <main className={`page ${darkMode ? "dark" : ""}`}>
      <div className="background"></div>

      <div className="container">
        <div className="header">
          <h1>TODO</h1>
          <button type="button" className="theme-toggle" onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? "☀️" : "🌙"}
          </button>
        </div>

        <div className="input-bar">
          <span className="circle"></span>
          <input
            type="text"
            placeholder="Create a new todo..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={addTodo}
          />
        </div>

        <div className="todo-list">
          {filteredTodos.length === 0 ? (
            <p className="empty-text">No todos yet. Add one above!</p>
          ) : (
            filteredTodos.map((todo) => (
              <div key={todo.id} className={`todo-item ${todo.completed ? "completed" : ""}`}>
                <span
                  className="circle"
                  onClick={() => toggleTodo(todo.id)}
                >
                  {todo.completed && "✓"}
                </span>
                <span onClick={() => toggleTodo(todo.id)}>{todo.text}</span>
                <button type="button" className="delete-btn" onClick={() => deleteTodo(todo.id)}>
                  ✕
                </button>
              </div>
            ))
          )}
        </div>

        <div className="footer-bar">
          <span className="items-left">{itemsLeft} items left</span>
          <div className="filters">
            <button
              type="button"
              className={`filter-btn ${filter === "all" ? "active" : ""}`}
              onClick={() => setFilter("all")}
            >
              All
            </button>
            <button
              type="button"
              className={`filter-btn ${filter === "active" ? "active" : ""}`}
              onClick={() => setFilter("active")}
            >
              Active
            </button>
            <button
              type="button"
              className={`filter-btn ${filter === "completed" ? "active" : ""}`}
              onClick={() => setFilter("completed")}
            >
              Completed
            </button>
          </div>
          <button type="button" className="clear-btn" onClick={clearCompleted}>
            Clear Completed
          </button>
        </div>
      </div>
    </main>
  );
}

export default App;