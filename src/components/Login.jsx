// src/components/Login.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../api"; // Import fungsi login
import { Eye, EyeOff } from "lucide-react"; // Import ikon mata
import "./Login.css";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const response = await login(email, password);
      // Simpan token jika berhasil
      localStorage.setItem('token', response.token);
      navigate("/Dashboard");
    } catch (err) {
      setError('Login gagal. Periksa email dan password Anda.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="left-panel">
        <div className="logo">
          <img src="/logo login.png" alt="SIPRIMA Logo" />
        </div>
        <h1>ASSET AND RISK APPLICATION</h1>
        <p>
          SIPRIMA optimizes efficiency, transparency, and data-driven
          decision-making in government asset and risk management.
        </p>
      </div>

      <div className="right-panel">
        <h2>Welcome to SIPRIMA</h2>
        <p>Login</p>

        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label>E-mail Address</label>
            <input
              type="email"
              placeholder=""
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <div className="password-input-container">
              <input
                type={showPassword ? "text" : "password"}
                placeholder=""
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          {error && <div className="error-message">{error}</div>}

          <button type="submit" className="sign-in-btn" disabled={loading}>
            {loading ? 'Logging in...' : 'Log In'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
