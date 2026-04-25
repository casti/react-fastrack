import type { Todo } from '../types'

type TodoListProps = {
  todos: Todo[]
  onToggle: (todoId: number) => void
}

function TodoList({ todos, onToggle }: TodoListProps) {
  return (
    <ul className='item-list'>
      {todos.map((todo) => (
        <li key={todo.id} className='list-item'>
          <div>
            <p className='item-title'>{todo.title}</p>
            <p className='item-meta'>
              {todo.assignee?.name ?? 'Unassigned'} • Priority: {todo.priority} • Due:{' '}
              {todo.dueDate}
            </p>
          </div>
          <div className='todo-actions'>
            <span className={todo.completed ? 'pill pill-on' : 'pill pill-off'}>
              {todo.status}
            </span>
            <button
              type='button'
              className='small-btn'
              onClick={() => onToggle(todo.id)}
            >
              Toggle
            </button>
          </div>
        </li>
      ))}
    </ul>
  )
}

export default TodoList
