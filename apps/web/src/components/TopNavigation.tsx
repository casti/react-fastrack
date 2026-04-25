import { NavLink } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'

function TopNavigation() {
  const { isAuthenticated, logout } = useAuth()

  return (
    <header className='top-nav'>
      <div className='top-nav-inner'>
        <p className='brand'>React Fast Track</p>
        <nav className='menu' aria-label='Main navigation'>
          <NavLink
            to='/'
            end
            className={({ isActive }) => (isActive ? 'menu-link menu-link-active' : 'menu-link')}
          >
            Home
          </NavLink>
          {isAuthenticated ? (
            <>
              <NavLink
                to='/users'
                className={({ isActive }) =>
                  isActive ? 'menu-link menu-link-active' : 'menu-link'
                }
              >
                Users
              </NavLink>
              <NavLink
                to='/todos'
                className={({ isActive }) =>
                  isActive ? 'menu-link menu-link-active' : 'menu-link'
                }
              >
                Todos
              </NavLink>
            </>
          ) : null}
          {!isAuthenticated ? (
            <NavLink
              to='/login'
              className={({ isActive }) =>
                isActive ? 'menu-link menu-link-active' : 'menu-link'
              }
            >
              Login
            </NavLink>
          ) : (
            <button type='button' className='menu-logout' onClick={logout}>
              Logout
            </button>
          )}
        </nav>
      </div>
    </header>
  )
}

export default TopNavigation
