const express = require("express");
const mongoose = require("mongoose");

const cors = require("cors");
const path = require("path");

require("dotenv").config();

const app = express();
// app.use(express.json());
app.use(cors());
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Methods", "GET,POST,PUT,DELETE");
  res.header("Access-Control-Allow-Headers", "Content-Type, Authorization");
  next();
});
app.use(express.json({ limit: "20mb" }));
app.use(express.urlencoded({ limit: "20mb", extended: true }));

mongoose
  .connect(process.env.MONGO_URI, {})
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((err) => {
    console.log("failed connection to MongoDB");
  });

app.get("/", (req, res) => {
  res.json("api runing");
});
// app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use("/api/about", require("./routes/aboutRouts"));
app.use("/api/projects", require("./routes/projectRoutes"));
app.use("/api/skills", require("./routes/skillsRoutes"));
app.use("/api/contact", require("./routes/contactRoutes"));
app.use("/api/others", require("./routes/othersRoutes"));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.listen(process.env.PORT, () => {
  console.log(`Server is running on port ${process.env.PORT}`);
});
