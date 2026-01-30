import React, { useState } from "react";
import "../App.css";

function Register() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setIsSuccess(false);

    try {
      const response = await fetch("http://localhost:8080/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      if (response.ok) {
        setMessage("Registration successful! You can now log in.");
        setIsSuccess(true);
        setUsername("");
        setPassword("");
      } else {
        setMessage("Registration failed. Username may already exist.");
        setIsSuccess(false);
      }
    } catch (error) {
      setMessage("An error occurred. Please try again.");
      setIsSuccess(false);
    }
  };

  return (
    <div className="animated-card" style={{maxWidth: 400}}>
      <h2 style={{textAlign: "center"}}>📝 Register</h2>
      <form onSubmit={handleSubmit}>
        <input
          className="animated-input"
          value={username}
          onChange={e => setUsername(e.target.value)}
          placeholder="Username"
          required
        />
        <input
          className="animated-input"
          type="password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          placeholder="Password"
          required
        />
        <button className="animated-btn" type="submit">Register</button>
      </form>
      {message && (
        <div className={`animated-message ${isSuccess ? "success" : "error"}`}>
          {message}
        </div>
      )}
    </div>
  );
}

export default Register;