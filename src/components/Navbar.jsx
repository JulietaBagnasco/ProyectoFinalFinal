import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [carritoAbierto, setCarritoAbierto] = useState(false);
  const [itemsCarrito, setItemsCarrito] = useState([]);

  const actualizarItems = () => {
    const guardados = JSON.parse(localStorage.getItem("carrito")) || [];
    setItemsCarrito(guardados);
  };

  useEffect(() => {
    actualizarItems();
    window.addEventListener("storage_carrito", actualizarItems);
    return () => window.removeEventListener("storage_carrito", actualizarItems);
  }, []);

  const handleCerrarSesion = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/login");
  };

  const eliminarItem = (id) => {
    const filtrados = itemsCarrito.filter((item) => item.id !== id);
    localStorage.setItem("carrito", JSON.stringify(filtrados));
    actualizarItems();
  };

  const totalCantidad = itemsCarrito.reduce(
    (acc, item) => acc + item.cantidad,
    0,
  );
  const totalPrecio = itemsCarrito.reduce(
    (acc, item) => acc + item.price * item.cantidad,
    0,
  );

  return (
    <>
      <nav
        className="navbar"
        style={{
          padding: "15px 40px",
          background: "rgba(255, 255, 255, 0.7)",
          backdropFilter: "blur(10px)",
          borderBottom: "1px solid rgba(0, 0, 0, 0.05)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          position: "sticky",
          top: 0,
          zIndex: 100,
        }}
      >
        <div
          className="navbar-logo"
          style={{ display: "flex", alignItems: "center", gap: "12px" }}
        >
          <img
            src="/logo.png"
            alt="REVERB"
            className="logo-cd-flat"
            style={{ width: "48px", height: "48px" }}
          />
          <Link
            to="/"
            style={{
              textDecoration: "none",
              fontFamily: "'Syne', sans-serif",
              fontWeight: "800",
              fontSize: "1.8rem",
              color: "#000",
              letterSpacing: "-1px",
            }}
          >
            REVERB
          </Link>
        </div>

        <div
          className="navbar-links"
          style={{ display: "flex", alignItems: "center" }}
        >
          <Link
            to="/"
            style={{
              marginRight: "20px",
              textDecoration: "none",
              color: "#111",
              fontWeight: "600",
            }}
          >
            Inicio
          </Link>
          <Link
            to="/productos"
            style={{
              marginRight: "20px",
              textDecoration: "none",
              color: "#007bff",
              fontWeight: "600",
            }}
          >
            Catálogo
          </Link>

          {token ? (
            <>
              <Link
                to="/dashboard"
                style={{
                  marginRight: "20px",
                  textDecoration: "none",
                  color: "#111",
                  fontWeight: "600",
                }}
              >
                Admin
              </Link>
              <button
                onClick={handleCerrarSesion}
                style={{
                  background: "#111",
                  color: "white",
                  border: "none",
                  padding: "8px 18px",
                  borderRadius: "20px",
                  cursor: "pointer",
                  fontWeight: "600",
                }}
              >
                Salir
              </button>
            </>
          ) : (
            <Link
              to="/login"
              style={{
                marginRight: "20px",
                textDecoration: "none",
                color: "#111",
                fontWeight: "600",
              }}
            >
              Ingresar
            </Link>
          )}

          <div
            style={{
              marginLeft: "15px",
              cursor: "pointer",
              fontSize: "1.4rem",
              position: "relative",
            }}
            onClick={() => setCarritoAbierto(true)}
          >
            🛒
            {totalCantidad > 0 && (
              <span
                style={{
                  position: "absolute",
                  top: "-8px",
                  right: "-10px",
                  background: "#007bff",
                  color: "white",
                  borderRadius: "50%",
                  padding: "2px 6px",
                  fontSize: "0.7rem",
                  fontWeight: "bold",
                }}
              >
                {totalCantidad}
              </span>
            )}
          </div>
        </div>
      </nav>

      {carritoAbierto && (
        <div
          style={{
            position: "fixed",
            top: 0,
            right: 0,
            width: "350px",
            height: "100vh",
            maxHeight: "100vh",
            background: "#fff",
            boxShadow: "-5px 0 15px rgba(0,0,0,0.1)",
            zIndex: 1000,
            padding: "25px",
            display: "flex",
            flexDirection: "column",
            boxSizing: "border-box",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderBottom: "1px solid #eee",
              paddingBottom: "15px",
            }}
          >
            <h3 style={{ margin: 0, fontFamily: "'Syne', sans-serif" }}>
              Tu Carrito
            </h3>
            <button
              onClick={() => setCarritoAbierto(false)}
              style={{
                background: "none",
                border: "none",
                fontSize: "1.2rem",
                cursor: "pointer",
                fontWeight: "bold",
              }}
            >
              ✕
            </button>
          </div>

          <div style={{ flexGrow: 1, overflowY: "auto", marginTop: "15px", minHeight: "0" }}>
            {itemsCarrito.length === 0 ? (
              <p
                style={{
                  color: "#777",
                  textAlign: "center",
                  marginTop: "40px",
                }}
              >
                No tenés discos en el carrito físico.
              </p>
            ) : (
              itemsCarrito.map((item) => (
                <div
                  key={item.id}
                  style={{
                    display: "flex",
                    gap: "10px",
                    marginBottom: "15px",
                    alignItems: "center",
                    borderBottom: "1px solid #f8f9fa",
                    paddingBottom: "10px",
                  }}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    style={{
                      width: "50px",
                      height: "50px",
                      objectFit: "cover",
                      borderRadius: "4px",
                    }}
                  />
                  <div style={{ flexGrow: 1 }}>
                    <h4
                      style={{ margin: 0, fontSize: "0.9rem", color: "#111" }}
                    >
                      {item.name}
                    </h4>
                    <p style={{ margin: 0, fontSize: "0.8rem", color: "#666" }}>
                      {item.cantidad}x - ${item.price}
                    </p>
                  </div>
                  <button
                    onClick={() => eliminarItem(item.id)}
                    style={{
                      background: "none",
                      border: "none",
                      color: "#dc3545",
                      cursor: "pointer",
                      fontSize: "0.9rem",
                    }}
                  >
                    🗑️
                  </button>
                </div>
              ))
            )}
          </div>

          {itemsCarrito.length > 0 && (
            <div
              style={{
                borderTop: "1px solid #eee",
                paddingTop: "20px",
                marginTop: "10px",
                background: "#fff",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontWeight: "bold",
                  marginBottom: "15px",
                  fontSize: "1.1rem",
                }}
              >
                <span>Total:</span>
                <span>${totalPrecio}</span>
              </div>
              <button
                style={{
                  width: "100%",
                  background: "#111",
                  color: "#fff",
                  border: "none",
                  padding: "14px",
                  borderRadius: "30px",
                  fontWeight: "bold",
                  cursor: "pointer",
                  transition: "background 0.2s",
                }}
                onClick={() => alert("¡Pedido simulado con éxito!")}
              >
                Confirmar Compra Física
              </button>
            </div>
          )}
        </div>
      )}
    </>
  );
}
