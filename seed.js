const sequelize = require("./config/database");
const Product = require("./models/Product");

const discosDePrueba = [
  {
    nombre: "Discovery",
    precio: 25.99,
    descripcion:
      "El album electronico definitivo de Daft Punk (2001). Incluye 'One More Time'.",
    stock: 10,
  },
  {
    nombre: "Kid A",
    precio: 29.99,
    descripcion: "La obra maestra experimental de Radiohead (2000).",
    stock: 5,
  },
  {
    nombre: "Thriller",
    precio: 19.99,
    descripcion:
      "El album mas vendido de todos los tiempos de Michael Jackson (1982).",
    stock: 15,
  },
  {
    nombre: "Motomami",
    precio: 22.5,
    descripcion: "El aclamado y disruptivo album de Rosalia (2022).",
    stock: 8,
  },
];

async function sembrarDatos() {
  try {
    await sequelize.sync();
    await Product.bulkCreate(discosDePrueba);
    console.log("¡Éxito! Los 4 discos se guardaron en tu tabla real.");
    process.exit(0);
  } catch (error) {
    console.error("Error al cargar los discos:", error);
    process.exit(1);
  }
}

sembrarDatos();
