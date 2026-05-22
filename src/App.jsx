import { useState } from "react";

const initialTodos = [
  {
    id: "1",
    text: "Complete online JavaScript course",
    completed: true,
  },
  {
    id: "2",
    text: "Jog around the park 3x",
    completed: false,
  },
  {
    id: "3",
    text: "10 minutes meditation",
    completed: false,
  },
  {
    id: "4",
    text: "Read for 1 hour",
    completed: false,
  },
  {
    id: "5",
    text: "Pick up groceries",
    completed: false,
  },
  {
    id: "6",
    text: "Complete Todo App on Frontend Mentor",
    completed: false,
  },
];

function App() {
  const [theme, setTheme] = useState("dark");
  const [inputValue, setInputValue] = useState("");
  const [filter, setFilter] = useState("all");
  const [todos, setTodos] = useState(initialTodos);

  const addTodo = (e) => {
    e.preventDefault();

    const trimmedValue = inputValue.trim();
    if (!trimmedValue) return;

    const newTodo = {
      id: Date.now().toString(),
      text: trimmedValue,
      completed: false,
    };

    setTodos((prevTodos) => [newTodo, ...prevTodos]);
    setInputValue("");
  };

  const toggleTodo = (id) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
  };

  const clearCompleted = () => {
    setTodos((prevTodos) => prevTodos.filter((todo) => !todo.completed));
  };

  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  const itemsLeft = todos.filter((todo) => !todo.completed).length;

  const renderFilters = () => (
    <>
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
    </>
  );

  return (
    <div className={`todo-app ${theme}`}>
      <main className="todo-shell">
        <header className="todo-header">
          <h1 className="todo-title">TODO</h1>

          <button
            type="button"
            className="theme-toggle"
            onClick={() =>
              setTheme((prevTheme) =>
                prevTheme === "dark" ? "light" : "dark"
              )
            }
            aria-label={
              theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
          >
            <img
              src={
                theme === "dark"
                  ? "/images/icon-sun.svg"
                  : "/images/icon-moon.svg"
              }
              alt=""
              aria-hidden="true"
            />
          </button>
        </header>

        <form className="todo-create" onSubmit={addTodo}>
          <span className="circle circle-static" aria-hidden="true"></span>

          <input
            type="text"
            className="todo-input"
            placeholder="Create a new todo..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />
        </form>

        <section className="todo-board">
          <ul className="todo-list">
            {filteredTodos.length > 0 ? (
              filteredTodos.map((todo) => (
                <li className="todo-item" key={todo.id}>
                  <button
                    type="button"
                    className={`circle check-btn ${
                      todo.completed ? "completed" : ""
                    }`}
                    onClick={() => toggleTodo(todo.id)}
                    aria-label={
                      todo.completed
                        ? "Mark todo as incomplete"
                        : "Mark todo as complete"
                    }
                  >
                    {todo.completed && (
                      <img
                        src="/images/icon-check.svg"
                        alt=""
                        aria-hidden="true"
                      />
                    )}
                  </button>

                  <p className={`todo-text ${todo.completed ? "completed" : ""}`}>
                    {todo.text}
                  </p>

                  <button
                    type="button"
                    className="delete-btn"
                    onClick={() => deleteTodo(todo.id)}
                    aria-label="Delete todo"
                  >
                    <img
                      src="/images/icon-cross.svg"
                      alt=""
                      aria-hidden="true"
                    />
                  </button>
                </li>
              ))
            ) : (
              <li className="empty-state">No todos found</li>
            )}
          </ul>

          <div className="todo-footer">
            <p className="items-left">{itemsLeft} items left</p>

            <div className="filters filters-desktop">{renderFilters()}</div>

            <button
              type="button"
              className="clear-btn"
              onClick={clearCompleted}
            >
              Clear Completed
            </button>
          </div>
        </section>

        <div className="filters-mobile-wrapper">
          <div className="filters filters-mobile">{renderFilters()}</div>
        </div>

        <p className="drag-note">Drag and drop to reorder list</p>
      </main>
    </div>
  );
}

export default App;