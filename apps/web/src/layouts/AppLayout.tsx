import { Outlet } from 'react-router-dom'
import TopNavigation from '../components/TopNavigation'

function AppLayout() {
  return (
    <div className='app-shell'>
      <TopNavigation />
      <main className='page'>
        <Outlet />
      </main>
    </div>
  )
}

export default AppLayout
