const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const applicantRoutes = require("./routes/applicantRoutes");

const userRoutes = require("./routes/userRoutes");

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

app.use("/api/applicants", applicantRoutes);
app.use("/api/users", userRoutes);
app.get("/", (req, res) => {
  res.send("HireTrack Backend is Running...");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});