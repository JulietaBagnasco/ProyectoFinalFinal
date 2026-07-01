import React, { useState, useEffect } from "react";
import "./Home.css";

const ALBUMES_BASE = [
  {
    name: "The Dark Side of the Moon",
    artist: "Pink Floyd",
    genre: "ROCK",
    image:
      "https://upload.wikimedia.org/wikipedia/en/3/3b/Dark_Side_of_the_Moon.png",
    desc: "Obra maestra del rock progresivo de 1973. Edición definitiva en formato físico.",
  },
  {
    name: "Discovery",
    artist: "Daft Punk",
    genre: "ELECTRONIC",
    image:
      "https://upload.wikimedia.org/wikipedia/en/a/ae/Daft_Punk_-_Discovery.jpg",
    desc: "El álbum de house francés que redefinió la estética física y electrónica en 2001.",
  },
  {
    name: "Nevermind",
    artist: "Nirvana",
    genre: "ROCK",
    image:
      "https://upload.wikimedia.org/wikipedia/en/b/b7/NirvanaNevermindalbumcover.jpg",
    desc: "El libreto e impresiones legendarias que marcaron la era dorada del CD alternativo.",
  },
  {
    name: "Abbey Road",
    artist: "The Beatles",
    genre: "ROCK",
    image:
      "https://upload.wikimedia.org/wikipedia/en/4/42/Beatles_-_Abbey_Road.jpg",
    desc: "Joyas de colección británicas. El arte tangible que ninguna plataforma de streaming puede emular.",
  },
  {
    name: "Random Access Memories",
    artist: "Daft Punk",
    genre: "ELECTRONIC",
    image:
      "https://upload.wikimedia.org/wikipedia/en/a/a7/Random_Access_Memories.jpg",
    desc: "Grabaciones analógicas de alta fidelidad para los amantes del audio real.",
  },
  {
    name: "Back to Black",
    artist: "Amy Winehouse",
    genre: "JAZZ/SOUL",
    image:
      "https://upload.wikimedia.org/wikipedia/en/1/1e/Amy_Winehouse_-_Back_to_Black.png",
    desc: "La fusión perfecta de soul moderno y jazz clásico en una obra física desgarradora.",
  },
  {
    name: "Thriller",
    artist: "Michael Jackson",
    genre: "POP",
    image:
      "https://upload.wikimedia.org/wikipedia/en/5/55/Michael_Jackson_-_Thriller.png",
    desc: "El álbum más vendido de todos los tiempos. Una pieza infaltable en cualquier estantería física.",
  },
  {
    name: "OK Computer",
    artist: "Radiohead",
    genre: "INDIE/ALT",
    image:
      "https://upload.wikimedia.org/wikipedia/en/a/a1/Radiohead.okcomputer.albumart.jpg",
    desc: "Arte conceptual y melancolía sónica del cambio de milenio compactada en alta fidelidad.",
  },
  {
    name: "A Night at the Opera",
    artist: "Queen",
    genre: "ROCK",
    image:
      "https://upload.wikimedia.org/wikipedia/en/4/4d/Queen_A_Night_At_The_Opera.png",
    desc: "Armonías vocales complejas y genialidad operística grabada con precisión física absoluta.",
  },
  {
    name: "Homogenic",
    artist: "Björk",
    genre: "ELECTRONIC",
    image:
      "https://upload.wikimedia.org/wikipedia/en/a/af/Bj%C3%B6rk_-_Homogenic_album_cover.png",
    desc: "Fusión vanguardista de ritmos electrónicos y arreglos de cuerda clásicos.",
  },
  {
    name: "Kind of Blue",
    artist: "Miles Davis",
    genre: "JAZZ/SOUL",
    image:
      "https://upload.wikimedia.org/wikipedia/en/9/9c/MilesDavisKindofBlue.jpg",
    desc: "La biblia del jazz modal. Sonido limpio, profundo y envolvente.",
  },
  {
    name: "Demon Days",
    artist: "Gorillaz",
    genre: "INDIE/ALT",
    image:
      "https://upload.wikimedia.org/wikipedia/en/d/df/Gorillaz_-_Demon_Days.png",
    desc: "Arte visual brutal en el libreto y ritmos cruzados que definieron a una generación virtual.",
  },
];

const GENERAR_100_DISCOS = () => {
  let catalogoCompleto = [];
  for (let i = 0; i < 100; i++) {
    const base = ALBUMES_BASE[i % ALBUMES_BASE.length];
    catalogoCompleto.push({
      id: i + 1,
      name: `${base.name} (Edición Vol. ${Math.floor(i / ALBUMES_BASE.length) + 1})`,
      artist: base.artist,
      genre: base.genre,
      price: 900 + (i % 7) * 90,
      image: base.image,
      description: base.desc,
    });
  }
  return catalogoCompleto;
};

const DISCOS_TOTALES = GENERAR_100_DISCOS();
const CATEGORIAS = [
  "TODOS",
  "ROCK",
  "POP",
  "ELECTRONIC",
  "JAZZ/SOUL",
  "INDIE/ALT",
];

export default function Home() {
  const [discosVisibles, setDiscosVisibles] = useState([]);
  const [categoriaActual, setCategoriaActual] = useState("TODOS");
  const [limite, setLimite] = useState(12);
  const [cargando, setCargando] = useState(false);

  const discosFiltrados =
    categoriaActual === "TODOS"
      ? DISCOS_TOTALES
      : DISCOS_TOTALES.filter((disco) => disco.genre === categoriaActual);

  useEffect(() => {
    setLimite(12);
    setDiscosVisibles(discosFiltrados.slice(0, 12));
  }, [categoriaActual]);

  useEffect(() => {
    const manejarScroll = () => {
      const { scrollTop, scrollHeight, clientHeight } =
        document.documentElement;
      if (
        scrollTop + clientHeight >= scrollHeight - 100 &&
        discosVisibles.length < discosFiltrados.length &&
        !cargando
      ) {
        setCargando(true);
        setTimeout(() => {
          const nuevoLimite = limite + 12;
          setDiscosVisibles(discosFiltrados.slice(0, nuevoLimite));
          setLimite(nuevoLimite);
          setCargando(false);
        }, 500);
      }
    };
    window.addEventListener("scroll", manejarScroll);
    return () => window.removeEventListener("scroll", manejarScroll);
  }, [discosVisibles, limite, categoriaActual, cargando]);

  const agregarAlCarrito = (disco) => {
    const carritoActual = JSON.parse(localStorage.getItem("carrito")) || [];
    const existe = carritoActual.find((item) => item.id === disco.id);
    if (existe) {
      existe.cantidad += 1;
    } else {
      carritoActual.push({ ...disco, cantidad: 1 });
    }
    localStorage.setItem("carrito", JSON.stringify(carritoActual));
    window.dispatchEvent(new Event("storage_carrito"));
  };

  return (
    <div className="home-container">
      <header className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">RECORDANDO LO FÍSICO</h1>
          <p className="hero-subtitle">
            Diseñado exclusivamente para quienes se niegan a dejar morir la
            música tangible. Para los que eligen sentir el arte en sus manos,
            abrir un libreto y sentir la experiencia de tener un CD.
          </p>
          <a href="#catalogo" className="btn-primary">
            Explorar catálogo
          </a>
        </div>
      </header>

      <div className="brand-info" id="catalogo">
        <h2 className="section-title">Catálogo Completo</h2>
        <p className="brand-description">Filtrá por tus géneros preferidos.</p>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "12px",
            marginBottom: "40px",
            flexWrap: "wrap",
          }}
        >
          {CATEGORIAS.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoriaActual(cat)}
              style={{
                background:
                  categoriaActual === cat ? "#111" : "rgba(255, 255, 255, 0.7)",
                color: categoriaActual === cat ? "#fff" : "#111",
                border: "1px solid rgba(0, 0, 0, 0.1)",
                padding: "8px 22px",
                borderRadius: "30px",
                cursor: "pointer",
                fontWeight: "600",
                fontSize: "0.85rem",
                transition: "all 0.2s ease",
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <main className="features-grid">
        {discosVisibles.map((disco) => (
          <div key={disco.id} className="feature-card">
            <div className="cd-wrapper">
              <div className="cd-hole"></div>
              <img src={disco.image} alt={disco.name} className="cd-image" />
            </div>

            <span
              style={{
                fontSize: "0.75rem",
                color: "#007bff",
                fontWeight: "700",
                letterSpacing: "1px",
                textTransform: "uppercase",
                display: "block",
                marginTop: "15px",
              }}
            >
              {disco.genre}
            </span>
            <h3
              style={{
                margin: "5px 0",
                fontSize: "1.1rem",
                fontWeight: "700",
                color: "#111",
                lineHeight: "1.3",
              }}
            >
              {disco.name}
            </h3>
            <p
              style={{
                margin: "0 0 10px 0",
                fontSize: "0.9rem",
                color: "#555",
                fontWeight: "500",
              }}
            >
              {disco.artist}
            </p>
            <p
              style={{
                fontSize: "0.8rem",
                color: "#777",
                minHeight: "36px",
                lineHeight: "1.4",
                marginBottom: "15px",
              }}
            >
              {disco.description}
            </p>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginTop: "auto",
              }}
            >
              <span
                style={{ fontSize: "1.2rem", fontWeight: "700", color: "#111" }}
              >
                ${disco.price}
              </span>
              <button
                onClick={() => agregarAlCarrito(disco)}
                style={{
                  background: "#111",
                  color: "#fff",
                  border: "none",
                  padding: "6px 14px",
                  borderRadius: "20px",
                  cursor: "pointer",
                  fontWeight: "600",
                  fontSize: "0.8rem",
                }}
              >
                + Agregar
              </button>
            </div>
          </div>
        ))}
      </main>

      {cargando && (
        <div
          style={{
            textAlign: "center",
            margin: "40px 0",
            color: "#666",
            fontWeight: "600",
          }}
        >
          Trayendo más reliquias...
        </div>
      )}
    </div>
  );
}
