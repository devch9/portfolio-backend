const express = require("express");
const path = require("path");
const app = express();

require("dotenv").config();

// middleware
app.use(express.json());

// ✔ Import router correctly
const mailRoute = require("./send_mail");

// ✔ Use router correctly
app.use("/api", mailRoute);

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log("Server running on port", PORT));
