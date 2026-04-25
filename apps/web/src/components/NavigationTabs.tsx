type TabKey = 'users' | 'todos'

type NavigationTabsProps = {
  activeTab: TabKey
  onTabChange: (tab: TabKey) => void
}

function NavigationTabs({ activeTab, onTabChange }: NavigationTabsProps) {
  return (
    <nav className='tabs' aria-label='Data navigation'>
      <button
        type='button'
        className={activeTab === 'users' ? 'tab tab-active' : 'tab'}
        onClick={() => onTabChange('users')}
      >
        User List
      </button>
      <button
        type='button'
        className={activeTab === 'todos' ? 'tab tab-active' : 'tab'}
        onClick={() => onTabChange('todos')}
      >
        Todo List
      </button>
    </nav>
  )
}

export default NavigationTabs
