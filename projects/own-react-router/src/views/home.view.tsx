import { Link } from "../lib/components/link";

export default function HomePage() {
  return (
    <div>
      <h1>Home Page</h1>
      <p>Welcome to the home page of our application.</p>
      {/* <button onClick={() => { navigate("/about"); }}>
        Go to About Page
      </button> */}
      <Link to="/about">Go to About Page</Link>
    </div>
  );
}