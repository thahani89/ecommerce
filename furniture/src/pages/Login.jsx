import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await API.post("/accounts/login/", {
        username,
        password,
      });

      // Save tokens to localStorage
      localStorage.setItem("access", response.data.access);
      localStorage.setItem("refresh", response.data.refresh);

      console.log("✓ Login successful, tokens saved to localStorage");

      // Redirect to home or cart
      navigate("/");
    } catch (err) {
      console.error("Login failed:", err?.response?.data || err);
      setError(err?.response?.data?.detail || "Login failed. Check credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="login-page">
      <div className="login-container">
        <div className="login-card">
          <h1>Login</h1>
          {error && <div className="error-message">{error}</div>}

          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label>Username</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter your username"
                required
              />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
              />
            </div>

            <button type="submit" disabled={loading}>
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>

          <p>
            Don't have an account?{" "}
            <a href="/register">Register here</a>
          </p>
        </div>
      </div>

      <style>{`
        .login-page {
          width: 100%;
          background: #F9F9F9;
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }

        .login-container {
          max-width: 400px;
          width: 100%;
        }

        .login-card {
          background: white;
          border-radius: 12px;
          padding: 40px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        }

        .login-card h1 {
          font-family: 'Clash Display', sans-serif;
          font-size: 28px;
          color: #2A254B;
          margin-bottom: 24px;
          text-align: center;
        }

        .error-message {
          background: #fee;
          color: #c00;
          padding: 12px;
          border-radius: 6px;
          margin-bottom: 20px;
          font-size: 14px;
        }

        .form-group {
          margin-bottom: 20px;
        }

        .form-group label {
          display: block;
          margin-bottom: 8px;
          color: #2A254B;
          font-weight: 500;
          font-family: 'Satoshi', sans-serif;
        }

        .form-group input {
          width: 100%;
          padding: 12px;
          border: 1px solid #ddd;
          border-radius: 6px;
          font-family: 'Satoshi', sans-serif;
          font-size: 14px;
        }

        .form-group input:focus {
          outline: none;
          border-color: #2A254B;
        }

        button[type="submit"] {
          width: 100%;
          padding: 12px;
          background: #2A254B;
          color: white;
          border: none;
          border-radius: 6px;
          font-family: 'Satoshi', sans-serif;
          font-size: 16px;
          font-weight: 500;
          cursor: pointer;
          transition: background 0.3s;
        }

        button[type="submit"]:hover:not(:disabled) {
          background: #1a1838;
        }

        button[type="submit"]:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .login-card p {
          text-align: center;
          margin-top: 20px;
          color: #666;
          font-family: 'Satoshi', sans-serif;
        }

        .login-card a {
          color: #2A254B;
          text-decoration: none;
          font-weight: 500;
        }

        .login-card a:hover {
          text-decoration: underline;
        }
      `}</style>
    </section>
  );
}
