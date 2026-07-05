const express = require("express");
// const connect = require("mongoose");
const connectDB = require("./config/db");

const app = express();

connectDB();

app.set("view engine", "ejs");

// Routes Connection
app.use("/", require("./routes/web"));

app.listen(3000, () => {
  console.log("Server is running...");
});
