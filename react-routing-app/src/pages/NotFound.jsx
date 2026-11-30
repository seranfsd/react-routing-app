import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <section>
      <h1>Page not found</h1>
      <p>The address you entered does not match any page.</p>
      <div className="actions">
        <Link to="/" className="btn">
          Go to Home
        </Link>
      </div>
    </section>
  );
}

export default NotFound;
