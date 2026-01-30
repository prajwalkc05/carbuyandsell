import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import backgroundImage from "../assets/login-bg.jpg";
import "../Login.css";

function LoginRegister() {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setIsSuccess(false);

    const endpoint = isLogin
      ? "http://localhost:8080/api/auth/login"
      : "http://localhost:8080/api/auth/register";

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      if (response.ok) {
        if (isLogin) {
          const text = await response.text();
          if (text === "SUCCESS") {
            setMessage("Login successful! Redirecting...");
            setIsSuccess(true);
            setTimeout(() => navigate("/dashboard"), 1500);
          } else {
            setMessage("Login failed. Check credentials.");
          }
        } else {
          setMessage("Registration successful! You can now log in.");
          setIsSuccess(true);
          setIsLogin(true);
        }

        setUsername("");
        setPassword("");
      } else {
        setMessage(
          isLogin
            ? "Login failed. Check credentials."
            : "Registration failed. Username may already exist."
        );
      }
    } catch (error) {
      setMessage("An error occurred. Please try again.");
    }
  };

  return (
    <div
      className="login-page"
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div className="login-card">
        <h2>{isLogin ? "🚗 Login" : "📝 Register"}</h2>

        <form onSubmit={handleSubmit}>
          <input
            className="animated-input"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Username"
            required
          />

          <div className="password-field">
            <input
              type={showPassword ? "text" : "password"}
              className="animated-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              required
            />
            <button
              type="button"
              className="toggle-password"
              onClick={() => setShowPassword(!showPassword)}
              title="Show/Hide Password"
            >
              {showPassword ? "🙈" : "👁️"}
            </button>
          </div>

          <button className="animated-btn" type="submit">
            {isLogin ? "Login" : "Register"}
          </button>
        </form>

        {message && (
          <div className={`animated-message ${isSuccess ? "success" : "error"}`}>
            {message}
          </div>
        )}

        {/* Toggle link */}
        <p className="toggle-register">
          {isLogin ? (
            <>
              Don't have an account?{" "}
              <span onClick={() => setIsLogin(false)}>Register</span>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <span onClick={() => setIsLogin(true)}>Login</span>
            </>
          )}
        </p>
      </div>
    </div>
  );
}

export default LoginRegister;