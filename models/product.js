const mongoose = require("mongoose");
const ProductSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "product name required"],
    trim: true,
  },
  price: {
    type: Number,
    required: [true, "product prize required"],
    
  },
  description: {
    type: String,
    default: "Anon",
  },
  image: {
    type: String,
    default: "no image",
  },
});

module.exports = mongoose.model("Product", ProductSchema);
