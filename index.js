const express = require("express");
const mongoose = require("mongoose");
//The require function is used to import product model and dependencies in your express.js backend application. It allows you to use the functionality provided by the product model and the express and mongoose libraries in your code.
const Product = require("./practiceModels/model1");
const app = express();
const productRoutes = require("./routes/products.routes.js");

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});

//middleware to parse incoming request bodies in JSON format and URL-encoded format. It allows the server to handle requests with JSON payloads and form data.

app.use(express.json());
app.use(express.urlencoded({ extended: false }));


//routes

app.use("/products", productRoutes);


app.get("/", (req, res) => {
  res.send("Hello, World!");
});


//Using mongoose to connect to a MongoDB database. The connection string includes the username, password, and database name. The .then() method is used to handle successful connection, while the .catch() method handles any errors that may occur during the connection process.
mongoose
  .connect(
    "mongodb+srv://Malcolm_x:EKENE2002@cluster0.fxv6szs.mongodb.net/node-practice?retryWrites=true&w=majority",
  )
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((err) => {
    console.error("Error connecting to MongoDB:", err);
  });
