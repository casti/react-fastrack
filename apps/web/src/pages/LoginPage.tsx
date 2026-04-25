import { useState, type FormEvent } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'
import Eyebrow from '../components/Eyebrow'
import PageHeading from '../components/PageHeading'
import SectionCard from '../components/SectionCard'
import SubtitleText from '../components/SubtitleText'

function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const fromPath = (location.state as { from?: string } | null)?.from ?? '/users'

  const [email, setEmail] = useState('student@example.com')
  const [password, setPassword] = useState('react123')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setLoading(true)
    setError(null)

    try {
      await login(email, password)
      navigate(fromPath, { replace: true })
    } catch (loginError) {
      setError(loginError instanceof Error ? loginError.message : 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <section className='hero'>
        <Eyebrow text='Authentication' />
        <PageHeading title='Login' />
        <SubtitleText text='Home is public. Users and Todos require login.' />
      </section>

      <SectionCard title='Sign in'>
        <form className='auth-form' onSubmit={handleSubmit}>
          <label className='field'>
            <span>Email</span>
            <input
              type='email'
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </label>

          <label className='field'>
            <span>Password</span>
            <input
              type='password'
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </label>

          {error ? <p className='error'>{error}</p> : null}

          <button type='submit' className='primary-btn' disabled={loading}>
            {loading ? 'Signing in...' : 'Sign in'}
          </button>
        </form>
        <p className='hint'>Demo credentials: student@example.com / react123</p>
      </SectionCard>
    </>
  )
}

export default LoginPage
