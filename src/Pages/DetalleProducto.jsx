import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import "./DetalleProducto.css";

export default function DetalleProducto() {
  const { id } = useParams();
  const [producto, setProducto] = useState(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    fetch(`http://localhost:3000/api/products/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Producto no encontrado");
        return res.json();
      })
      .then((data) => {
        setProducto(data);
        setCargando(false);
      })
      .catch((err) => {
        console.error("Error al traer el detalle:", err);
        setCargando(false);
      });
  }, [id]);

  if (cargando) {
    return <div className="loading">Cargando detalles del disco...</div>;
  }

  if (!producto) {
    return (
      <div className="error-container">
        <h2>Álbum no encontrado</h2>
        <Link to="/productos" className="btn-back">
          Volver al catálogo
        </Link>
      </div>
    );
  }

  return (
    <div className="detalle-container">
      <Link to="/productos" className="btn-back-nav">
        ← Volver al catálogo
      </Link>

      <div className="detalle-grid">
        <div className="detalle-media">
          <div className="jewel-case-large">
            <img
              src="https://images.unsplash.com/photo-1611001716885-b3402558a62b?w=500"
              alt={producto.nombre}
              className="album-cover-large"
            />
            <div className="cd-glossy-reflection"></div>
          </div>
        </div>

        {/* LADO DERECHO: Información del producto */}
        <div className="detalle-info">
          <span className="badge">Edición Física</span>
          <h1 className="album-title">{producto.nombre}</h1>

          <div className="price-tag">${producto.precio}</div>

          <div className="album-description">
            <h3>Descripción del formato</h3>
            <p>
              {producto.descripcion ||
                "Este artículo incluye la edición física estándar en caja acrílica transparente original (Jewel Case), librillo con el arte gráfico original y masterización optimizada para reproductores de alta fidelidad."}
            </p>
          </div>

          <div className="stock-info">
            <p>
              Disponibilidad:{" "}
              {producto.stock > 0 ? (
                <span className="in-stock" style={{ color: "#55ff55" }}>
                  En Stock ({producto.stock} disponibles)
                </span>
              ) : (
                <span className="out-of-stock" style={{ color: "#ff5555" }}>
                  Agotado
                </span>
              )}
            </p>
          </div>

          <button className="btn-buy-disabled" disabled>
            Añadir al carrito (Próximamente)
          </button>
        </div>
      </div>
    </div>
  );
}
