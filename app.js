const express = require("express");
require("dotenv").config();
const cors = require("cors");
const connectDB = require("./db/connect");
const { default: mongoose } = require("mongoose");
const authRoutes = require("./routes/auth");

const Product = require("./models/product");
const app = express();

// Middleware

app.use(cors());
app.use(express.json());

//routes

app.use("/api/auth", authRoutes);

//Default

app.get("/", (req, res) => {
  res.status(200).json({ msg: "E-commerce API..." });
});

//Get all Product

app.get("/api/v1/products", async (req, res) => {
  try {
    const products = await Product.find();
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

//Add new product

app.post("/api/v1/products", async (req, res) => {
  try {
    const newProduct = new Product(req.body);
    await newProduct.save();
    res.status(201).json(newProduct);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

app.get("/api/v1/products/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findById(id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
app.delete("/api/v1/products/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findByIdAndDelete(id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.json({ message: "Product deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

const PORT = process.env.PORT;

const start = async () => {
  try {
    await connectDB(process.env.MONOGO_URL);
    console.log(`Database connect at url ${mongoose.connection.host}`);
    app.listen(8080, () =>
      console.log(`Server is listening on PORT ${PORT}...`)
    ); //server should strt fatr mongodb connected
  } catch (error) {
    console.log(error);
  }
};
start(); // for execute we call
