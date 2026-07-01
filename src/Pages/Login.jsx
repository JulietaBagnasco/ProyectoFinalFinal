import React, { useState } from "react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    if (email === "admin@reverb.com" && password === "admin123") {
      localStorage.setItem("token", "token-falso-de-desarrollo-reverb-123");
      localStorage.setItem("role", "admin");
      window.location.href = "/dashboard";
      return;
    }

    try {
      const response = await fetch("http://localhost:3000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (data.token) {
        localStorage.setItem("token", data.token);
        window.location.href = "/dashboard";
      } else {
        setError(data.message || "Credenciales incorrectas");
      }
    } catch (err) {
      setError("Error al conectar con el servidor backend");
    }
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "80vh",
        padding: "20px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "420px",
          background: "rgba(255, 255, 255, 0.85)",
          backdropFilter: "blur(10px)",
          padding: "40px 30px",
          borderRadius: "16px",
          border: "1px solid rgba(0, 0, 0, 0.05)",
          boxShadow: "0 10px 30px rgba(0, 0, 0, 0.03)",
          textAlign: "center",
        }}
      >
        {}
        <h2
          style={{
            fontFamily: "'Syne', sans-serif",
            fontWeight: "800",
            fontSize: "2rem",
            margin: "0 0 10px 0",
            letterSpacing: "-1px",
            color: "#000",
          }}
        >
          ACCESO ADMINISTRADOR
        </h2>

        <p
          style={{
            fontSize: "0.9rem",
            color: "#666",
            marginBottom: "30px",
            fontWeight: "500",
          }}
        >
          Ingresá a la plataforma de administrador.
        </p>

        {error && (
          <div
            style={{
              background: "#fdf2f2",
              color: "#dc3545",
              padding: "10px",
              borderRadius: "8px",
              fontSize: "0.85rem",
              marginBottom: "20px",
              fontWeight: "600",
              border: "1px solid #fde8e8",
            }}
          >
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} style={{ textAlign: "left" }}>
          <div style={{ marginBottom: "20px" }}>
            <label
              style={{
                display: "block",
                fontSize: "0.85rem",
                fontWeight: "600",
                color: "#333",
                marginBottom: "6px",
                textTransform: "uppercase",
                letterSpacing: "0.5px",
              }}
            >
              Correo Electrónico
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ejemplo@reverb.com"
              required
              style={{
                display: "block",
                width: "100%",
                padding: "12px 16px",
                borderRadius: "8px",
                border: "1px solid #e2e8f0",
                background: "#fff",
                fontSize: "0.95rem",
                outline: "none",
                fontFamily: "inherit",
                boxSizing: "border-box",
              }}
            />
          </div>

          <div style={{ marginBottom: "30px" }}>
            <label
              style={{
                display: "block",
                fontSize: "0.85rem",
                fontWeight: "600",
                color: "#333",
                marginBottom: "6px",
                textTransform: "uppercase",
                letterSpacing: "0.5px",
              }}
            >
              Contraseña
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              style={{
                display: "block",
                width: "100%",
                padding: "12px 16px",
                borderRadius: "8px",
                border: "1px solid #e2e8f0",
                background: "#fff",
                fontSize: "0.95rem",
                outline: "none",
                fontFamily: "inherit",
                boxSizing: "border-box",
              }}
            />
          </div>

          <button
            type="submit"
            style={{
              width: "100%",
              padding: "14px",
              background: "#111",
              color: "#fff",
              border: "none",
              borderRadius: "30px",
              fontWeight: "600",
              fontSize: "0.95rem",
              cursor: "pointer",
              transition: "background 0.2s ease",
              letterSpacing: "0.5px",
            }}
            onMouseOver={(e) => (e.target.style.background = "#222")}
            onMouseOut={(e) => (e.target.style.background = "#111")}
          >
            Iniciar Sesión
          </button>
        </form>
      </div>
    </div>
  );
}
