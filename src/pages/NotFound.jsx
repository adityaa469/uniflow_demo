import { Link } from "react-router-dom";
export default function NotFound() {
  return <main className="not-found"><span className="eyebrow">404 ERROR</span><h1>Page not found</h1><p>The page you're looking for doesn't exist or may have moved.</p><Link className="button button-primary" to="/">Return to homepage</Link></main>;
}