import React from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div style={styles.container}>
      <h1>Welcome</h1>
      <button style={styles.button} onClick={() => navigate("/login")}>
        Login
      </button>
      <button style={styles.button} onClick={() => navigate("/register")}>
        Register
      </button>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    marginTop: "100px",
  },
  button: {
    margin: "10px",
    padding: "10px 20px",
    cursor: "pointer",
    fontSize: "16px",
  },
};
