const express = require("express");
const connectDB = require("./config/db");
require("dotenv").config();
const app = express();

// DB connect
connectDB();

// middleware
app.use(express.json());

const postRoutes = require("./routes/Postroutes");
app.use("/api/posts", postRoutes);


// test route
app.get("/", (req, res) => {
  res.send("App is running");
});

module.exports = app;
