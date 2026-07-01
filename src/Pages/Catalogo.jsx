import React, { useState, useEffect } from "react";
import "./Catalogo.css";

[
  {
    name: "The Dark Side of the Moon",
    artist: "Pink Floyd",
    genre: "ROCK",
    image:
      "https://upload.wikimedia.org/wikipedia/en/3/3b/Dark_Side_of_the_Moon.png",
    description:
      "Obra maestra del rock progresivo de 1973. Edición definitiva en formato físico.",
  },
  {
    name: "Discovery",
    artist: "Daft Punk",
    genre: "ELECTRONIC",
    image:
      "https://upload.wikimedia.org/wikipedia/en/a/ae/Daft_Punk_-_Discovery.jpg",
    description:
      "El álbum de house francés que redefinió la estética física y electrónica en 2001.",
  },
  {
    name: "Nevermind",
    artist: "Nirvana",
    genre: "ROCK",
    image:
      "https://upload.wikimedia.org/wikipedia/en/b/b7/NirvanaNevermindalbumcover.jpg",
    description:
      "El libreto e impresiones legendarias que marcaron la era dorada del CD alternativo.",
  },
  {
    name: "Abbey Road",
    artist: "The Beatles",
    genre: "ROCK",
    image:
      "https://upload.wikimedia.org/wikipedia/en/4/42/Beatles_-_Abbey_Road.jpg",
    description:
      "Joyas de colección británicas. El arte tangible que ninguna plataforma de streaming puede emular.",
  },
  {
    name: "Random Access Memories",
    artist: "Daft Punk",
    genre: "ELECTRONIC",
    image:
      "https://upload.wikimedia.org/wikipedia/en/a/a7/Random_Access_Memories.jpg",
    description:
      "Grabaciones analógicas de alta fidelidad para los amantes del audio real.",
  },
  {
    name: "Back to Black",
    artist: "Amy Winehouse",
    genre: "JAZZ/SOUL",
    image:
      "https://upload.wikimedia.org/wikipedia/en/1/1e/Amy_Winehouse_-_Back_to_Black.png",
    description:
      "La fusión perfecta de soul moderno y jazz clásico en una obra física desgarradora.",
  },
  {
    name: "Thriller",
    artist: "Michael Jackson",
    genre: "POP",
    image:
      "https://upload.wikimedia.org/wikipedia/en/5/55/Michael_Jackson_-_Thriller.png",
    description:
      "El álbum más vendido de todos los tiempos. Una pieza infaltable en cualquier estantería física.",
  },
  {
    name: "OK Computer",
    artist: "Radiohead",
    genre: "INDIE/ALT",
    image:
      "https://upload.wikimedia.org/wikipedia/en/a/a1/Radiohead.okcomputer.albumart.jpg",
    description:
      "Arte conceptual y melancolía sónica del cambio de milenio compactada en alta fidelidad.",
  },
  {
    name: "A Night at the Opera",
    artist: "Queen",
    genre: "ROCK",
    image:
      "https://upload.wikimedia.org/wikipedia/en/4/4d/Queen_A_Night_At_The_Opera.png",
    description:
      "Armonías vocales complejas y genialidad operística grabada con precisión física absoluta.",
  },
  {
    name: "Homogenic",
    artist: "Björk",
    genre: "ELECTRONIC",
    image:
      "https://upload.wikimedia.org/wikipedia/en/a/af/Bj%C3%B6rk_-_Homogenic_album_cover.png",
    description:
      "Fusión vanguardista de ritmos electrónicos y arreglos de cuerda clásicos.",
  },
  {
    name: "Kind of Blue",
    artist: "Miles Davis",
    genre: "JAZZ/SOUL",
    image:
      "https://upload.wikimedia.org/wikipedia/en/9/9c/MilesDavisKindofBlue.jpg",
    description:
      "La biblia del jazz modal. Sonido limpio, profundo y envolvente.",
  },
  {
    name: "Demon Days",
    artist: "Gorillaz",
    genre: "INDIE/ALT",
    image:
      "https://upload.wikimedia.org/wikipedia/en/d/df/Gorillaz_-_Demon_Days.png",
    description:
      "Arte visual brutal en el libreto y ritmos cruzados que definieron a una generación virtual.",
  },
];

const GENERAR_100_DISCOS = () => {
  let lista = [];
  for (let i = 0; i < 100; i++) {
    const plantilla = PLANTILLA_DISCOS[i % PLANTILLA_DISCOS.length];
    lista.push({
      id: i + 1,
      name: `${plantilla.name} (Edición Vol. ${Math.floor(i / PLANTILLA_DISCOS.length) + 1})`,
      artist: plantilla.artist,
      genre: plantilla.genre,
      price: 900 + (i % 7) * 90,
      image: plantilla.image,
      description: plantilla.description,
    });
  }
  return lista;
};

const DISCOS_TOTALES = GENERAR_100_DISCOS();

export default function Catalogo() {
  const [discos, setDiscos] = useState([]);
  const [itemsPorPagina] = useState(12);
  const [visibleCount, setVisibleCount] = useState(12);
  const [cargando, setCargando] = useState(false);

  useEffect(() => {
    setDiscos(DISCOS_TOTALES.slice(0, visibleCount));
  }, [visibleCount]);

  const cargarMasDiscos = () => {
    if (cargando || visibleCount >= DISCOS_TOTALES.length) return;
    setCargando(true);

    setTimeout(() => {
      setVisibleCount((prev) =>
        Math.min(prev + itemsPorPagina, DISCOS_TOTALES.length),
      );
      setCargando(false);
    }, 500);
  };

  useEffect(() => {
    const manejarScroll = () => {
      const { scrollTop, scrollHeight, clientHeight } =
        document.documentElement;
      if (scrollTop + clientHeight >= scrollHeight - 80) {
        cargarMasDiscos();
      }
    };
    window.addEventListener("scroll", manejarScroll);
    return () => window.removeEventListener("scroll", manejarScroll);
  }, [cargando, visibleCount]);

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
    <div className="catalogo-wrapper">
      <div className="catalogo-header">
        <h2>Catálogo completo</h2>
        <p>Explorá los {DISCOS_TOTALES.length} títulos disponibles en REVERB</p>
      </div>

      <div className="grid-estilo-app">
        {discos.map((disco) => (
          <div key={disco.id} className="app-card-disco">
            <div className="cd-wrapper">
              <div className="cd-hole"></div>
              <img src={disco.image} alt={disco.name} className="cd-image" />
            </div>

            <div className="info-album">
              <span className="artista-tag">
                {disco.artist} • <small>{disco.genre}</small>
              </span>
              <h3>{disco.name}</h3>
              <p className="desc-corta">{disco.description}</p>
              <div className="footer-card">
                <span className="precio-tag">${disco.price}</span>
                <button
                  onClick={() => agregarAlCarrito(disco)}
                  className="btn-comprar"
                >
                  + Agregar
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {cargando && (
        <div className="spinner-container">
          <div className="loading-spinner"></div>
          <p>Leyendo discos ópticos...</p>
        </div>
      )}
    </div>
  );
}
