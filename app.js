const express = require("express");

const app = express();

app.set("view engine", "ejs");

// Routes Connection
app.use("/", require("./routes/web"));

app.listen(3000, () => {
  console.log("Server is running...");
});
