import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Eyebrow from '../components/Eyebrow'
import PageHeading from '../components/PageHeading'
import SectionCard from '../components/SectionCard'
import StatChip from '../components/StatChip'
import SubtitleText from '../components/SubtitleText'
import TodoList from '../components/TodoList'
import { ApiError, apiRequest } from '../lib/apiClient'
import type { Todo } from '../types'

function TodosPage() {
  const navigate = useNavigate()
  const [todos, setTodos] = useState<Todo[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const loadTodos = async () => {
      setLoading(true)
      setError(null)

      try {
        const data = await apiRequest<Todo[]>('/api/todos')
        setTodos(data)
      } catch (loadError) {
        if (loadError instanceof ApiError && loadError.status === 401) {
          navigate('/login', { replace: true })
          return
        }

        setError(loadError instanceof Error ? loadError.message : 'Unexpected error')
      } finally {
        setLoading(false)
      }
    }

    void loadTodos()
  }, [navigate])

  const completedCount = useMemo(
    () => todos.filter((todo) => todo.completed).length,
    [todos],
  )

  const handleToggleTodo = async (todoId: number) => {
    try {
      const updatedTodo = await apiRequest<Todo>(`/api/todos/${todoId}/toggle`, {
        method: 'PATCH',
      })
      setTodos((current) =>
        current.map((todo) => (todo.id === updatedTodo.id ? updatedTodo : todo)),
      )
    } catch (toggleError) {
      if (toggleError instanceof ApiError && toggleError.status === 401) {
        navigate('/login', { replace: true })
        return
      }

      setError(toggleError instanceof Error ? toggleError.message : 'Unexpected error')
    }
  }

  return (
    <>
      <section className='hero'>
        <Eyebrow text='Todos Page' />
        <PageHeading title='Task Board' />
        <SubtitleText text='Data is loaded from GET /api/todos and updated via PATCH toggle.' />
      </section>

      <section className='stats'>
        <StatChip label='Total Todos' value={String(todos.length)} />
        <StatChip label='Completed' value={String(completedCount)} />
        <StatChip label='Pending' value={String(todos.length - completedCount)} />
      </section>

      <SectionCard title='Todo List'>
        {loading ? <p>Loading todos...</p> : null}
        {error ? <p className='error'>{error}</p> : null}
        {!loading && !error ? <TodoList todos={todos} onToggle={handleToggleTodo} /> : null}
      </SectionCard>
    </>
  )
}

export default TodosPage
