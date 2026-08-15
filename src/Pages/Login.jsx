import React, { useState } from "react";
import "./Login.css";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState({
    email: "",
    password: "",
  });

  const navigation=useNavigate()

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const passwordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

  const handleSubmit = (e) => {
    e.preventDefault();

    const newError = {
      email: "",
      password: "",
    };

    let isValid = true;

    if (!emailRegex.test(email)) {
      newError.email = "Please enter a valid email";
      isValid = false;
    }

    if (!passwordRegex.test(password)) {
      newError.password = "Invalid Password";
      isValid = false;
    }

    setError(newError);

    if (isValid) {
      localStorage.setItem("isAuthenticated", "true");
      navigation("/dashboard")
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">

        <h1 className="login-title">
          Employee Management System
        </h1>

        <h2 className="login-heading">
          Login
        </h2>

        <form className="login-form" onSubmit={handleSubmit}>

          {/* Email */}
          <div className="form-group">
            <label className="form-label" htmlFor="email">
              Email
            </label>

            <input
              className={`form-input ${error.email ? "input-error" : ""}`}
              type="email"
              placeholder="Enter Email ID"
              value={email}
              id="email"
              onChange={(e) => {
                setEmail(e.target.value);
                setError((prev) => ({
                  ...prev,
                  email: "",
                }));
              }}
            />

            {error.email && (
              <p className="error-message">
                {error.email}
              </p>
            )}
          </div>

          {/* Password */}
          <div className="form-group">
            <label className="form-label" htmlFor="password">
              Password
            </label>

            <input
              className={`form-input ${
                error.password ? "input-error" : ""
              }`}
              type="password"
              placeholder="Enter Password"
              value={password}
              id="password"
              onChange={(e) => {
                setPassword(e.target.value);
                setError((prev) => ({
                  ...prev,
                  password: "",
                }));
              }}
            />

            {error.password && (
              <p className="error-message">
                {error.password}
              </p>
            )}
          </div>

          <button className="login-button" type="submit">
            Login
          </button>

        </form>
      </div>
    </div>
  );
}

export default Login;