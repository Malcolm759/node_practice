//This is a model used in the database to store the product data. It defines the structure of the product document in the database.

const mongoose = require("mongoose");
const productSchema = mongoose.Schema({
  name: {
    type: String,
    required: true,
  },

  quantity: {
    type: Number,
    required: true,
  },

  price: {
    type: Number,
    required: true,
  },

  image: {
    type: String,
    required: false,
  },

  timestamp: {
    type: Date,
    required: true,
    default: Date.now
  },
});

const Product = mongoose.model("Product", productSchema);
module.exports = Product;
