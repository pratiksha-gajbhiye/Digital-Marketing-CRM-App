import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // 👈 yeh import add karo
import AuthService from "../service/AuthService";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("CLIENT"); // 👈 default role
  const navigate = useNavigate(); // 👈 navigate hook

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const data = await AuthService.login({ email, password });

      alert(`✅ Login Successful! Role: ${data.role}`);

      // role ke hisaab se navigate
      if (data.role === "ADMIN") {
        navigate("/admin-dashboard");
      } else if (data.role === "EMPLOYEE") {
        navigate("/employee-dashboard");
      } else {
        navigate("/client-dashboard");
      }
    } catch (err) {
      alert(`❌ Login Failed: ${err}`);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.overlay}></div>
      <div style={styles.card}>
        <h2 style={styles.title}>🔑 Client & Employee | Login</h2>
        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="📧 Email"
            style={styles.input}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="🔒 Password"
            style={styles.input}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <select style={styles.input} value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="CLIENT">Client</option>
            <option value="EMPLOYEE">Employee</option>
            <option value="ADMIN">Admin</option>
          </select>
          <button type="submit" style={styles.button}>
            🚀 Login
          </button>
        </form>
        <p style={styles.text}>
          Don’t have an account?{" "}
          <a href="/signup" style={styles.link}>
            Sign Up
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
      "url('https://images.unsplash.com/photo-1522199710521-72d69614c702?auto=format&fit=crop&w=1950&q=80')",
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
    background: "linear-gradient(45deg, #ff758c, #ff7eb3)",
    color: "#fff",
    fontWeight: "bold",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    transition: "0.3s",
  },
  text: { marginTop: "15px", fontSize: "14px", color: "#eee" },
  link: { color: "#ff7eb3", fontWeight: "bold", textDecoration: "none" },
};
