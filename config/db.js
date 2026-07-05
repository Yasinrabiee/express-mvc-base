const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect("mongodb:://127.0.0.1:27017/express_mvc");
    console.log("Connected...");
  } catch (err) {
    console.log("db error", err);
    process.exit(1);
  }
};

module.exports = connectDB;
