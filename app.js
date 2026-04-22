require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const cookieParser = require("cookie-parser");

const { connectDB } = require("./config/connect");
const tasksRouter = require("./routes/tasks-router");
const logger = require("./middlewares/logger");
const errorHandler = require("./middlewares/error-handler");
const corsOptions = require("./config/corsOptions");

const app = express();
const port = 3000;

connectDB();

app.use(cors(corsOptions));
app.use(logger);
app.use(express.json());
app.use(cookieParser());

app.get("/hello", (req, res) => {
  res.send("Hello World!");
});

app.use("/api/v1/tasks", tasksRouter);

app.use(errorHandler);

mongoose.connection.once("open", () => {
  console.log("Connected to MongoDB");
  app.listen(port, () => {
    console.log(`server listening at http://localhost:${port}`);
  });
});

mongoose.connection.on("error", (err) => {
  console.error("MongoDB connection error:", err);
});