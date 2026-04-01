const express = require("express");
const app = express();
const cors = require("cors");

// ✅ ADD THIS
const mongoose = require("mongoose");

mongoose.connect("mongodb://shruthikulal04_db_user:Kulal01234@ac-m3kok2x-shard-00-00.rpgjgsq.mongodb.net:27017,ac-m3kok2x-shard-00-01.rpgjgsq.mongodb.net:27017,ac-m3kok2x-shard-00-02.rpgjgsq.mongodb.net:27017/?ssl=true&replicaSet=atlas-3c0q8i-shard-0&authSource=admin&appName=Cluster0")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

app.use(cors());
app.use(express.json());

const authRoutes = require("./routes/authRoutes");
const taskRoutes = require("./routes/taskRoutes");

app.use("/api", authRoutes);
app.use("/api/tasks", taskRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});