import type { User } from '../types'

type UserListProps = {
  users: User[]
}

function UserList({ users }: UserListProps) {
  return (
    <ul className='item-list'>
      {users.map((user) => (
        <li key={user.id} className='list-item'>
          <img className='avatar' src={user.avatar} alt={user.name} />
          <div>
            <p className='item-title'>{user.name}</p>
            <p className='item-meta'>
              {user.role} • {user.location}
            </p>
          </div>
          <span className={user.active ? 'pill pill-on' : 'pill pill-off'}>
            {user.active ? 'Active' : 'Inactive'}
          </span>
        </li>
      ))}
    </ul>
  )
}

export default UserList
