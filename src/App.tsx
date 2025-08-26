import "./App.css";
import { useEffect, useState } from "react";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";

function App() {
  const [isCompleteScreen, setIsCompleteScreen] = useState(false);
  const [allTodos, setTodos] = useState<
    { title: string; description: string }[]
  >([]);
  const [newTitle, setNewTitle] = useState("");
  const [newDescription, setNewDescription] = useState("");
  const [completedTodos, setCompletedTodos] = useState<
    { title: string; description: string; completedOn: string }[]
  >([]);

  const handleAddTodo = () => {
    if (!newTitle || !newDescription) {
      alert("Please enter both title and description!");
      return;
    }

    const newTodoItem = {
      title: newTitle,
      description: newDescription,
    };

    const updatedTodoArr = [...allTodos, newTodoItem];

    setTodos(updatedTodoArr);
    localStorage.setItem("todolist", JSON.stringify(updatedTodoArr));

    setNewTitle("");
    setNewDescription("");
  };

  const handleDeleteTodo = (index: number) => {
    const reduceTodo = [...allTodos];
    reduceTodo.splice(index, 1);
    localStorage.setItem("todolist", JSON.stringify(reduceTodo));
    setTodos(reduceTodo);
  };

  const handleComplete = (index: number) => {
    const now = new Date();
    const dd = String(now.getDate()).padStart(2, "0");
    const mm = String(now.getMonth() + 1).padStart(2, "0");
    const yyyy = now.getFullYear();
    const h = String(now.getHours()).padStart(2, "0");
    const m = String(now.getMinutes()).padStart(2, "0");
    const s = String(now.getSeconds()).padStart(2, "0");
    const completedOn = `${dd}-${mm}-${yyyy} at ${h}:${m}:${s}`;

    const filteredItem = {
      ...allTodos[index],
      completedOn,
    };

    const updatedCompletedArr = [...completedTodos, filteredItem];
    setCompletedTodos(updatedCompletedArr);
    handleDeleteTodo(index);
    localStorage.setItem("completedTodos", JSON.stringify(updatedCompletedArr));
  };

  const handleDeleteCompletedTodo = (index: number) => {
    const reduceTodo = [...completedTodos];
    reduceTodo.splice(index, 1);
    localStorage.setItem("completedTodos", JSON.stringify(reduceTodo));
    setCompletedTodos(reduceTodo);
  };

  useEffect(() => {
    const savedTodo = JSON.parse(localStorage.getItem("todolist") || "null");
    const savedCompletedTodo = JSON.parse(
      localStorage.getItem("completedTodos") || "null"
    );
    if (savedTodo) {
      setTodos(savedTodo);
    }
    if (savedCompletedTodo) {
      setCompletedTodos(savedCompletedTodo);
    }
  }, []);

  return (
    <div className="App">
      <h1>My Todos</h1>
      <div className="todo-wrapper">
        <TodoInput
          newTitle={newTitle}
          newDescription={newDescription}
          setNewTitle={setNewTitle}
          setNewDescription={setNewDescription}
          handleAddTodo={handleAddTodo}
        />

        <div className="btn-area">
          <button
            className={`secondatyBtn ${!isCompleteScreen && "active"}`}
            onClick={() => setIsCompleteScreen(false)}
          >
            Todo
          </button>
          <button
            className={`secondatyBtn ${isCompleteScreen && "active"}`}
            onClick={() => setIsCompleteScreen(true)}
          >
            Completed
          </button>
        </div>

        {!isCompleteScreen ? (
          <TodoList
            todos={allTodos}
            onDelete={handleDeleteTodo}
            onComplete={handleComplete}
          />
        ) : (
          <TodoList
            todos={completedTodos}
            onDelete={handleDeleteCompletedTodo}
            isCompleted={true}
          />
        )}
      </div>
    </div>
  );
}

export default App;
