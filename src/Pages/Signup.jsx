import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../style/Auth.css";

const Signup = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  // Helper functions to generate unique IDs
  const generateAccountNumber = () =>
    Math.floor(1000000000 + Math.random() * 9000000000).toString();
  const generateUserId = () =>
    "USER-" + Math.floor(10000 + Math.random() * 90000);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (form.password !== form.confirmPassword) {
      return setError("Passwords do not match");
    }

    if (form.password.length < 6) {
      return setError("Password must be at least 6 characters");
    }

    setLoading(true);

    setTimeout(() => {
      try {
        const existingUsers = JSON.parse(localStorage.getItem("users") || "[]");
        const userExists = existingUsers.find((u) => u.email === form.email);

        if (userExists) {
          setError("An account with this email already exists");
          setLoading(false);
          return;
        }

        // ASSIGNING ACCOUNT NUMBER AND USER ID HERE
        const newUser = {
          name: form.name,
          email: form.email,
          password: form.password,
          accountNumber: generateAccountNumber(), // Auto-assigned
          userId: generateUserId(), // Auto-assigned
          balance: 100000, // Initial balance
          transactions: [],
          createdAt: new Date().toISOString(),
        };

        const updatedUsers = [...existingUsers, newUser];
        localStorage.setItem("users", JSON.stringify(updatedUsers));

        alert(
          `Account created! Your Account Number is: ${newUser.accountNumber}`,
        );
        navigate("/login");
      } catch (err) {
        setError("Failed to save account. Please try again.");
      } finally {
        setLoading(false);
      }
    }, 800);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <div className="auth-page-wrapper">
      <div className="auth-container">
        <h2>Create Account</h2>
        <p className="auth-subtitle">Join our banking platform today</p>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <input
              name="name"
              placeholder="Full Name"
              value={form.name}
              required
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <input
              name="email"
              type="email"
              placeholder="Email Address"
              value={form.email}
              required
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <input
              name="password"
              type="password"
              placeholder="Password"
              value={form.password}
              required
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <input
              name="confirmPassword"
              type="password"
              placeholder="Confirm Password"
              value={form.confirmPassword}
              required
              onChange={handleChange}
            />
          </div>

          <button type="submit" disabled={loading}>
            {loading ? "Creating Account..." : "Sign Up"}
          </button>
        </form>

        <div className="auth-footer">
          <p>
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
