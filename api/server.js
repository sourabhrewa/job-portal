const express = require("express");
const cors = require("cors");
require("dotenv").config();
const authRoutes = require("./routes/authRoutes");
const app = express();
const jobRoutes = require("./routes/jobRoutes");
const applicationRoutes = require("./routes/applicationRoutes");
const path = require("path");
const interviewRoutes = require("./routes/interviewRoutes");

//middleware
app.use(cors());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/jobs", jobRoutes);
app.use("/api/applications", applicationRoutes);
app.use("/uploads", express.static("uploads"));
app.use("/api/interviews", interviewRoutes);

app.use((req, res) => {
  res.status(404).json({
    message: "Route not found",
  });
});



//database connect
const connectDB = require("./db");
connectDB();

app.get("/", (req, res) => {
  res.send("Job Portal API Running");
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});