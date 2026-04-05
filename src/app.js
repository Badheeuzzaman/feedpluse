// src/app.js
const express = require("express");
const cors = require("cors");
const feedbackRoutes = require("./routes/feedback.routes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/feedback", feedbackRoutes);

module.exports = app;
app.use("/api/auth", require("./routes/auth.routes"));