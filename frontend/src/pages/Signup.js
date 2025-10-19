import React, { useState } from "react";
import AuthService from "../service/AuthService"; // ✅ AuthService import

export default function Signup() {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    role: "CLIENT",
  });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      const response = await AuthService.signup(form); // ✅ API call
      console.log("Signup Success:", response.data);
      alert("Signup successful! Please login.");
      window.location.href = "/login"; // ✅ redirect to login page
    } catch (error) {
      console.error("Signup Failed:", error);
      alert("Signup failed. Please try again.");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.overlay}></div>
      <div style={styles.card}>
        <h2 style={styles.title}>✨ Client & Employee | Sign Up</h2>
        <form onSubmit={handleSignup}>
          <input
            name="username"
            placeholder="👤 Username"
            style={styles.input}
            value={form.username}
            onChange={handleChange}
          />
          <input
            name="email"
            type="email"
            placeholder="📧 Email"
            style={styles.input}
            value={form.email}
            onChange={handleChange}
          />
          <input
            name="password"
            type="password"
            placeholder="🔒 Password"
            style={styles.input}
            value={form.password}
            onChange={handleChange}
          />
          <select name="role" style={styles.input} value={form.role} onChange={handleChange}>
            <option value="CLIENT">Client</option>
            <option value="EMPLOYEE">Employee</option>
            <option value="ADMIN">Admin</option>
          </select>
          <button type="submit" style={styles.button}>
            🚀 Create Account
          </button>
        </form>
        <p style={styles.text}>
          Already registered?{" "}
          <a href="/login" style={styles.link}>
            Login
          </a>
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
    backgroundImage:
      "url('https://images.unsplash.com/photo-1508780709619-79562169bc64?auto=format&fit=crop&w=1950&q=80')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    fontFamily: "Segoe UI, sans-serif",
    position: "relative",
  },
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    background: "rgba(0, 0, 0, 0.55)",
    zIndex: 0,
  },
  card: {
    position: "relative",
    zIndex: 1,
    background: "rgba(255, 255, 255, 0.1)",
    backdropFilter: "blur(12px)",
    WebkitBackdropFilter: "blur(12px)",
    padding: "40px",
    borderRadius: "20px",
    boxShadow: "0px 8px 30px rgba(0,0,0,0.4)",
    textAlign: "center",
    width: "350px",
    color: "#fff",
  },
  title: {
    marginBottom: "25px",
    fontSize: "24px",
    fontWeight: "bold",
    letterSpacing: "1px",
    color: "#f1f1f1",
    textShadow: "0 2px 6px rgba(0,0,0,0.5)",
  },
  input: {
    width: "100%",
    padding: "12px",
    margin: "10px 0",
    borderRadius: "10px",
    border: "none",
    outline: "none",
    fontSize: "14px",
    background: "rgba(255, 255, 255, 0.85)",
    color: "#2c3e50",
  },
  button: {
    width: "100%",
    padding: "14px",
    background: "linear-gradient(45deg, #00c6ff, #0072ff)",
    color: "#fff",
    fontWeight: "bold",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    transition: "0.3s",
  },
  text: { marginTop: "15px", fontSize: "14px", color: "#eee" },
  link: { color: "#00c6ff", fontWeight: "bold", textDecoration: "none" },
};
