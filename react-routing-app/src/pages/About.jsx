import { Link } from 'react-router-dom';

function About() {
  return (
    <section>
      <h1>About this app</h1>
      <p className="lead">
        This project is a practice build for client-side routing in React.
      </p>
      <ul className="plain-list">
        <li>Four routes: Home, About, Users and a user detail page.</li>
        <li>Parameterized route <code>/users/:id</code> read with <code>useParams</code>.</li>
        <li>A persistent navigation bar that highlights the active route.</li>
        <li>Mock user data kept in a single file, ready to swap for an API.</li>
      </ul>
      <div className="actions">
        <Link to="/" className="btn">
          Back to Home
        </Link>
      </div>
    </section>
  );
}

export default About;
