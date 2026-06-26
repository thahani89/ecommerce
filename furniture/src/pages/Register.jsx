import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";

export default function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setLoading(true);

    try {
      await API.post("/accounts/register/", {
        username,
        email,
        password,
      });

      console.log("✓ Registration successful, redirecting to login...");
      alert("Registration successful! Please log in.");
      navigate("/login");
    } catch (err) {
      console.error("Registration failed:", err?.response?.data || err);
      const errorMsg = err?.response?.data?.username?.[0] || 
                       err?.response?.data?.email?.[0] ||
                       "Registration failed";
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="register-page">
      <div className="register-container">
        <div className="register-card">
          <h1>Create Account</h1>
          {error && <div className="error-message">{error}</div>}

          <form onSubmit={handleRegister}>
            <div className="form-group">
              <label>Username</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Choose a username"
                required
              />
            </div>

            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Create a password"
                required
              />
            </div>

            <div className="form-group">
              <label>Confirm Password</label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm your password"
                required
              />
            </div>

            <button type="submit" disabled={loading}>
              {loading ? "Creating account..." : "Register"}
            </button>
          </form>

          <p>
            Already have an account? <a href="/login">Login here</a>
          </p>
        </div>
      </div>

      <style>{`
        .register-page {
          width: 100%;
          background: #F9F9F9;
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }

        .register-container {
          max-width: 400px;
          width: 100%;
        }

        .register-card {
          background: white;
          border-radius: 12px;
          padding: 40px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        }

        .register-card h1 {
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

        .register-card p {
          text-align: center;
          margin-top: 20px;
          color: #666;
          font-family: 'Satoshi', sans-serif;
        }

        .register-card a {
          color: #2A254B;
          text-decoration: none;
          font-weight: 500;
        }

        .register-card a:hover {
          text-decoration: underline;
        }
      `}</style>
    </section>
  );
}
