import { useState } from "react";
import { User, Lock, Eye, EyeOff, LogIn, Shield } from "lucide-react";
import api, { setAuthToken } from "../services/api";
import { useNavigate } from "react-router-dom";
import "../styles/login.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const login = async (e) => {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      setError("Email dan password harus diisi");
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      const res = await api.post("/auth/login", {
        email,
        password,
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      setAuthToken(res.data.token);

      // Redirect based on role
      const userRole = res.data.user.role;
      if (userRole === "admin") {
        navigate("/admin");
      } else if (userRole === "pemilikkos") {
        navigate("/pemilik");
      } else if (userRole === "penyewa") {
        navigate("/penyewa");
      } else {
        navigate("/admin");
      }
    } catch (err) {
      console.error("Login error:", err);
      setError(
        err.response?.data?.message ||
        "Login gagal. Periksa email dan password Anda."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <div className="login-icon">
            <Shield size={40} />
          </div>
          <h2 className="login-title">Admin Login</h2>
          <p className="login-subtitle">Masuk ke dashboard RentEase</p>
        </div>

        <form onSubmit={login} className="login-form">
          {error && <div className="error-message">{error}</div>}

          <div className="form-group">
            <label className="form-label">
              <User size={16} />
              Email
            </label>
            <div style={{ position: "relative" }}>
              <User className="input-icon" size={20} />
              <input
                type="email"
                className="form-input"
                placeholder="admin@rentase.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isLoading}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">
              <Lock size={16} />
              Password
            </label>
            <div className="password-wrapper">
              <Lock className="input-icon" size={20} />
              <input
                type={showPassword ? "text" : "password"}
                className="form-input"
                placeholder="Masukkan password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={isLoading}
                required
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                tabIndex={-1}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          <button type="submit" className="login-button" disabled={isLoading}>
            {isLoading ? (
              <>
                <div className="spinner"></div>
                Memproses...
              </>
            ) : (
              <>
                <LogIn size={20} />
                Masuk
              </>
            )}
          </button>
        </form>

        <div className="login-footer">
          <p>© 2025 RentEase. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
}