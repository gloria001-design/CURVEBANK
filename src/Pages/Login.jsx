import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../style/Auth.css";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    // Simulate a small delay for better UX
    setTimeout(() => {
      try {
        // 1. Get users from LocalStorage
        const users = JSON.parse(localStorage.getItem("users") || "[]");

        // 2. Check if the user has signed up (Existence Check)
        const foundUser = users.find((u) => u.email === email);

        if (!foundUser) {
          setError("No account found with this email. Please sign up.");
          setLoading(false);
          return;
        }

        // 3. Check if password matches
        if (foundUser.password !== password) {
          setError("Incorrect password. Please try again.");
          setLoading(false);
          return;
        }

        // 4. Success! Save the 'current user' to session
        localStorage.setItem("currentUser", JSON.stringify(foundUser));
        navigate("/dashboard");
      } catch (err) {
        setError("An error occurred. Please try again.");
      } finally {
        setLoading(false);
      }
    }, 800);
  };

  return (
    <div className="auth-page-wrapper">
      <div className="auth-container">
        <h2>Welcome Back</h2>
        <p className="auth-subtitle">Please enter your details to login</p>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleLogin}>
          <div className="form-group">
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              required
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="form-group">
            <input
              type="password"
              placeholder="Password"
              value={password}
              required
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button type="submit" disabled={loading}>
            {loading ? "Verifying..." : "Login"}
          </button>
        </form>

        <div className="auth-footer">
          <p>
            Don't have an account? <Link to="/signup">Sign Up</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
