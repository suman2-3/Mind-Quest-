// src/pages/SignupPage.jsx
import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const SignupPage = ({ onSignup }) => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "student",
  });
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="signup-container">
      <form
        className="signup-form"
        onSubmit={async (e) => {
          e.preventDefault();
          try {
            await axios.post("http://localhost:5000/api/users/register", form);
            window.alert("Signup successfully! Now login.");
            navigate("/login");
          } catch (err) {
            window.alert("Signup failed. Please try again.");
            console.error(err);
          }
        }}
      >
        <h2>Create Account</h2>
        <input
          type="text"
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />
        {/* <input
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          required
        /> */}

        <div style={{ position: "relative", marginBottom: "16px" }}>
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            required
            style={{ width: "100%", paddingRight: "0px" }}
          />
          <span
            onClick={() => setShowPassword((prev) => !prev)}
            style={{
              position: "absolute",
              right: "10px",
              top: "36%",
              transform: "translateY(-50%)",
              cursor: "pointer",
              fontSize: "1.2em",
              userSelect: "none",
            }}
            title={showPassword ? "Hide Password" : "Show Password"}
          >
            {showPassword ? "🙈" : "👁️"}
          </span>
        </div>

        <select
          value={form.role}
          onChange={(e) => setForm({ ...form, role: e.target.value })}
        >
          <option value="student">Student</option>
          <option value="teacher">Teacher</option>
        </select>
        <button type="submit">Sign Up</button>
        <div className="signup-link">
          Already have an account? <a href="/Login">Login</a>
        </div>
      </form>
    </div>
  );
};
export default SignupPage;
