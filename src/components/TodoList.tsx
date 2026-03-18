import type { Todo } from "../dati";
import TodoDetail from "./TodoDetail";

interface Props {
  todos: Todo[];
  onComplete: (id: number, completed: boolean) => void;
  onDelete: (id: number) => void;
  onAdd: (id: number, testo: string) => void;
}

const TodoList = ({ todos, onComplete, onDelete, onAdd }: Props) => {

    if (todos.length == 0) {
        return <h5 className="text-success">La list todo è vuota</h5>
    }

  return (
    <div className="list-group">
      {todos.map((t) => (
        <TodoDetail
              key={t.id}
              todo={t}
              onComplete={onComplete}
              onDelete={onDelete} onAdd={onAdd}        />
      ))}
    </div>
  );
};

export default TodoList;
