import users from '../data/users.js';
import UserCard from '../components/UserCard.jsx';

function Users() {
  return (
    <section>
      <h1>Users</h1>
      <p className="lead">{users.length} people. Select a name to see their profile.</p>
      <ul className="user-list">
        {users.map((user) => (
          <UserCard key={user.id} user={user} />
        ))}
      </ul>
    </section>
  );
}

export default Users;
