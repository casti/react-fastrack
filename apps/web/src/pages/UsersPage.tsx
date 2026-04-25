import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Eyebrow from '../components/Eyebrow'
import PageHeading from '../components/PageHeading'
import SectionCard from '../components/SectionCard'
import StatChip from '../components/StatChip'
import SubtitleText from '../components/SubtitleText'
import UserList from '../components/UserList'
import { ApiError, apiRequest } from '../lib/apiClient'
import type { User } from '../types'

function UsersPage() {
  const navigate = useNavigate()
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const loadUsers = async () => {
      setLoading(true)
      setError(null)

      try {
        const data = await apiRequest<User[]>('/api/users')
        setUsers(data)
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

    void loadUsers()
  }, [navigate])

  const activeUsers = useMemo(
    () => users.filter((user) => user.active).length,
    [users],
  )

  return (
    <>
      <section className='hero'>
        <Eyebrow text='Users Page' />
        <PageHeading title='Team Members' />
        <SubtitleText text='Data is loaded from GET /api/users.' />
      </section>

      <section className='stats'>
        <StatChip label='Total Users' value={String(users.length)} />
        <StatChip label='Active Users' value={String(activeUsers)} />
        <StatChip label='Inactive Users' value={String(users.length - activeUsers)} />
      </section>

      <SectionCard title='User List'>
        {loading ? <p>Loading users...</p> : null}
        {error ? <p className='error'>{error}</p> : null}
        {!loading && !error ? <UserList users={users} /> : null}
      </SectionCard>
    </>
  )
}

export default UsersPage
