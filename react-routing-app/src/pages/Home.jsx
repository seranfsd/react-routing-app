import { Link } from 'react-router-dom';

function Home() {
  return (
    <section>
      <h1>Welcome to the Routing Demo</h1>
      <p className="lead">
        A small multi-page React app that shows how React Router handles
        navigation, active links and URL parameters.
      </p>
      <p>
        Browse the user directory, open any profile from its own URL, and use
        the navigation bar to move between pages without a full reload.
      </p>
      <div className="actions">
        <Link to="/users" className="btn btn--primary">
          View users
        </Link>
        <Link to="/about" className="btn">
          About this app
        </Link>
      </div>
    </section>
  );
}

export default Home;
