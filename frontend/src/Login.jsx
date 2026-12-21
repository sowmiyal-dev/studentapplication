import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      // Axios-la login details backend-ku anupurom
      const response = await axios.post("http://localhost:8080/auth/login", {
        username: username,
        password: password,
      });

      setIsError(false);
      setMessage(response.data);
      localStorage.setItem("loggedInUser", username);

      // success message paakka 1 second wait pannitu dashboard poguvom
      setTimeout(() => navigate("/dashboard"), 1000);
    } catch (error) {
      setIsError(true);
      if (error.response) {
        setMessage(error.response.data);
      } else {
        setMessage("Cannot connect to server");
      }
    }
  };

  return (
    <div className="container">
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">Login</button>
      </form>
      {message && <p className={isError ? "error" : "success"}>{message}</p>}
    </div>
  );
}

export default Login;
