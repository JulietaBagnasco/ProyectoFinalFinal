const express = require("express");
const router = express.Router();
const {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} = require("../controllers/productController");
const verifyToken = require("../middleware/authMiddleware");

//  RUTAS PÚBLICAS: Cualquiera puede ver los discos en la tienda
router.get("/", getProducts);
router.get("/:id", getProductById);

// 🔒 RUTAS PROTEGIDAS: Solo el Admin logueado con token puede modificar
router.post("/", verifyToken, createProduct);
router.put("/:id", verifyToken, updateProduct);
router.delete("/:id", verifyToken, deleteProduct);

module.exports = router;
