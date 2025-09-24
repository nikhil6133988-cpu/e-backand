const mongoose = require("mongoose");

function connectDB() {
  return mongoose.connect(process.env.MONOGO_URL);
}

module.exports = connectDB;
