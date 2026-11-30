import { useParams, useNavigate, Link } from 'react-router-dom';
import users from '../data/users.js';

function UserDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const user = users.find((u) => u.id === Number(id));

  if (!user) {
    return (
      <section>
        <h1>User not found</h1>
        <p>No user exists with the id "{id}".</p>
        <div className="actions">
          <Link to="/users" className="btn">
            Back to Users
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section>
      <div className="profile-head">
        <span className="avatar avatar--lg" aria-hidden="true">
          {user.name.charAt(0)}
        </span>
        <div>
          <h1>{user.name}</h1>
          <p className="muted">{user.role}</p>
        </div>
      </div>

      <dl className="details">
        <dt>User ID</dt>
        <dd>{user.id}</dd>
        <dt>Email</dt>
        <dd>{user.email}</dd>
        <dt>Phone</dt>
        <dd>{user.phone}</dd>
        <dt>City</dt>
        <dd>{user.city}</dd>
      </dl>

      <div className="actions">
        <button type="button" className="btn" onClick={() => navigate('/users')}>
          Go Back
        </button>
      </div>
    </section>
  );
}

export default UserDetail;
