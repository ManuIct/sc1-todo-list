import "bootstrap/dist/css/bootstrap.min.css";
import { todos as TODOS } from "./dati";
import { useState } from "react";
import TodoList from "./components/TodoList";

const App = () => {
  const [todos, setTodos] = useState(TODOS);
  const [text, setText] = useState("");

  const onAdd = () => {
    if (text.trim() === "") return;
    const newTodo = {
    id: Date.now(),
    testo: text,
    completato: false,
  }

  setTodos([...todos, newTodo]);
  setText("");
  }

  

  const toggleCompleted = (id: number, completed: boolean) => {
    setTodos(
      todos.map((t) => (t.id == id ? { ...t, completato: completed } : t)),
    );
  };

  const deleteTodo = (id:number) => {
    setTodos(todos.filter(t => t.id != id))
  }



 

  return (
    <>
        <div className="input-group w-50 mt-3">
          <input type="text" className="form-control" value={text} onChange={(e) => setText(e.target.value)} />
          <button className="btn btn-primary ms-2" onClick={onAdd}>Aggiungi</button>
          <div className="container">
          <h3>List todo</h3>
          <TodoList todos={todos} 
          onComplete={toggleCompleted}
          onDelete={deleteTodo}
          onAdd={onAdd}
           />
        </div>
      </div>
    </>
  );
};

export default App;
