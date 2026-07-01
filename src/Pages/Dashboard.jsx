import { useState, useEffect } from "react";

function Dashboard() {
  const [products, setProducts] = useState([]);
  const [nombre, setNombre] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [precio, setPrecio] = useState("");
  const [stock, setStock] = useState("");
  const [editId, setEditId] = useState(null);
  const token = localStorage.getItem("token");

  const fetchProducts = async () => {
    const res = await fetch("http://localhost:3000/api/products", {
      headers: { authorization: token },
    });
    const data = await res.json();
    setProducts(data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleSubmit = async () => {
    const url = editId
      ? `http://localhost:3000/api/products/${editId}`
      : "http://localhost:3000/api/products";
    const method = editId ? "PUT" : "POST";
    await fetch(url, {
      method,
      headers: { "Content-Type": "application/json", authorization: token },
      body: JSON.stringify({
        nombre,
        descripcion,
        precio: parseFloat(precio),
        stock: parseInt(stock),
      }),
    });
    setNombre("");
    setDescripcion("");
    setPrecio("");
    setStock("");
    setEditId(null);
    fetchProducts();
  };

  const handleEdit = (product) => {
    setEditId(product.id);
    setNombre(product.nombre);
    setDescripcion(product.descripcion);
    setPrecio(product.precio);
    setStock(product.stock);
  };

  const handleDelete = async (id) => {
    await fetch(`http://localhost:3000/api/products/${id}`, {
      method: "DELETE",
      headers: { authorization: token },
    });
    fetchProducts();
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  return (
    <div style={{ padding: "20px" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h2>Dashboard de Productos</h2>
        <button onClick={handleLogout}>Cerrar sesión</button>
      </div>

      <div
        style={{
          border: "1px solid #ccc",
          padding: "20px",
          marginBottom: "20px",
        }}
      >
        <h3>{editId ? "Editar producto" : "Agregar producto"}</h3>
        <input
          placeholder="Nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          style={{ display: "block", width: "100%", marginBottom: "10px" }}
        />
        <input
          placeholder="Descripción"
          value={descripcion}
          onChange={(e) => setDescripcion(e.target.value)}
          style={{ display: "block", width: "100%", marginBottom: "10px" }}
        />
        <input
          placeholder="Precio"
          type="number"
          value={precio}
          onChange={(e) => setPrecio(e.target.value)}
          style={{ display: "block", width: "100%", marginBottom: "10px" }}
        />
        <input
          placeholder="Stock"
          type="number"
          value={stock}
          onChange={(e) => setStock(e.target.value)}
          style={{ display: "block", width: "100%", marginBottom: "10px" }}
        />
        <button onClick={handleSubmit}>
          {editId ? "Guardar cambios" : "Agregar"}
        </button>
        {editId && (
          <button
            onClick={() => {
              setEditId(null);
              setNombre("");
              setDescripcion("");
              setPrecio("");
              setStock("");
            }}
            style={{ marginLeft: "10px" }}
          >
            Cancelar
          </button>
        )}
      </div>

      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>Nombre</th>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>
              Descripción
            </th>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>Precio</th>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>Stock</th>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>
              Acciones
            </th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id}>
              <td style={{ border: "1px solid #ccc", padding: "8px" }}>
                {p.nombre}
              </td>
              <td style={{ border: "1px solid #ccc", padding: "8px" }}>
                {p.descripcion}
              </td>
              <td style={{ border: "1px solid #ccc", padding: "8px" }}>
                ${p.precio}
              </td>
              <td style={{ border: "1px solid #ccc", padding: "8px" }}>
                {p.stock}
              </td>
              <td style={{ border: "1px solid #ccc", padding: "8px" }}>
                <button onClick={() => handleEdit(p)}>Editar</button>
                <button
                  onClick={() => handleDelete(p.id)}
                  style={{ marginLeft: "10px", color: "red" }}
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Dashboard;
