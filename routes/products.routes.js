const express = require("express");
const Product = require("../practiceModels/model1");
const routes = express.Router();
const {
  getProducts,
  getProductById,
  addProduct,
  updateProduct,
  deleteProduct,
} = require("../controller/products.controller.js");

routes.get("/", getProducts);
routes.get("/:id", getProductById);
routes.post("/", addProduct);
routes.put("/:id", updateProduct);
routes.delete("/:id", deleteProduct);

module.exports = routes;
