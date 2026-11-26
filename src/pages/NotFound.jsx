import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="wrap">
      <section className="tile tile--center notfound">
        <p className="kicker">404</p>
        <h1 className="display">This page doesn’t exist.</h1>
        <Link className="btn btn--accent" to="/">
          Back to the portfolio
        </Link>
      </section>
    </div>
  );
}
