import { Link } from 'react-router-dom';

function UserCard({ user }) {
  return (
    <li className="user-card">
      <span className="avatar" aria-hidden="true">
        {user.name.charAt(0)}
      </span>
      <div className="user-card__info">
        <Link to={`/users/${user.id}`} className="user-card__name">
          {user.name}
        </Link>
        <span className="muted">{user.email}</span>
      </div>
    </li>
  );
}

export default UserCard;
