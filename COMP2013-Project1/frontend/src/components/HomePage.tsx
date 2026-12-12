import { Link } from "react-router-dom";
export default function HomePage() {
  return (
    <div>
      <h1>Welcome to the Home Page</h1>
      <br />
      <Link to="/login">Login</Link>
      <br />
      <Link to="/register">Not a user? Click here to sign up!</Link>
    </div>
  );
}
