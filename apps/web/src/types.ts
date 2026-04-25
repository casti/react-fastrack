export type User = {
  id: number
  name: string
  email: string
  role: string
  avatar: string
  joinedAt: string
  location: string
  active: boolean
}

export type Todo = {
  id: number
  userId: number
  title: string
  completed: boolean
  priority: 'low' | 'medium' | 'high'
  dueDate: string
  status: 'completed' | 'pending'
  assignee: {
    id: number
    name: string
    avatar: string
  } | null
}
