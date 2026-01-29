import { Link } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

function Dashboard() {
  const { user, logout } = useAuth();

  return (
    <div className="container">
      <h2>Dashboard</h2>
      <p>Welcome, {user.name}</p>

      <Link to="/admin">Admin Page</Link>
      <Link to="/user">User Page</Link>

      <button onClick={logout}>Logout</button>
    </div>
  );
}

export default Dashboard;
