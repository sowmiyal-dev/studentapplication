import { Navigate, useNavigate, Link } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();
  const user = localStorage.getItem("loggedInUser");

  // login pannaama direct-a /dashboard pona login page-ku anuppu
  if (!user) {
    return <Navigate to="/" />;
  }

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    navigate("/");
  };

  return (
    <div className="container">
      <h2>Dashboard</h2>
      <p>Welcome, {user}!</p>
      <p>
        <Link to="/register">Register a new student</Link>
      </p>
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}

export default Dashboard;
