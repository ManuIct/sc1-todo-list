import React from 'react'
import type { Todo } from '../dati'

interface Props {
    todo: Todo;
    onComplete: (id: number, completed: boolean) => void;
    onDelete: (id: number) => void;
    onAdd: (id: number, testo: string) => void;
}

const TodoDetail = ({todo, onComplete, onDelete}: Props) => {
  return (
    <div className='list-group-item d-flex align-item-center'>
        <input type="checkbox" className='form-check-input me-2' checked={todo.completato}
        onChange={() => onComplete(todo.id, !todo.completato)}/>
        <label className={todo.completato ? 'form-check-label text-decoration-line-through' : "form-check-label"}>
        {todo.testo}
        </label>
        <button onClick={() => onDelete(todo.id)} className='btn btn-outline-danger ms-auto'>Elimina</button>
        </div>
  )
}

export default TodoDetail;