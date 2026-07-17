import { useState } from "react";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);

  const handleAddTask = () => {
    if (!inputValue.trim()) return;

    if (isEditing) {
      const updatedTodos = todos.map((todo) =>
        todo.id === editId ? { ...todo, text: inputValue } : todo,
      );

      setTodos(updatedTodos);
      setIsEditing(false);
      setEditId(null);
    } else {
      const newTodo = {
        id: Date.now(),
        text: inputValue,
      };

      setTodos([newTodo, ...todos]);
    }

    setInputValue("");
  };

  const handleDelete = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));

    // Optional: cancel editing if the edited task is deleted
    if (editId === id) {
      setIsEditing(false);
      setEditId(null);
      setInputValue("");
    }
  };

  const handleEdit = (todo) => {
    setInputValue(todo.text);
    setIsEditing(true);
    setEditId(todo.id);
  };

  return (
    <div className="app">
      <div className="container">
        <header>
          <h1>My Task</h1>
        </header>

        <div className="inputWrapper">
          <input
            type="text"
            placeholder="Enter your task"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />

          <button onClick={handleAddTask}>
            {isEditing ? "Update Task" : "Add Task"}
          </button>
        </div>

        <div className="todoList">
          {todos.map((todo) => (
            <div className="todoItem" key={todo.id}>
              <p>{todo.text}</p>

              <div className="buttons">
                <button
                  className="editTodoItem"
                  onClick={() => handleEdit(todo)}
                >
                  Edit
                </button>

                <button
                  className="deleteTodoItem"
                  onClick={() => handleDelete(todo.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
