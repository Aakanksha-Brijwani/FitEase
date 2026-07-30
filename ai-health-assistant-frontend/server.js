import mongoose from "mongoose";
import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import userRoutes from "./routes/userRoutes.js";
import userProfileRoutes from "./routes/userProfileRoutes.js";
import progressRoutes from "./routes/progressRoutes.js";
import cors from "cors";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

connectDB();

app.use("/api/progress", progressRoutes);
app.use("/api/user", userRoutes);
app.use("/api/user", userProfileRoutes);

app.get("/", (req, res) => {
  res.send("API is running...");
});
app.post("/api/progress", async (req, res) => {
  console.log(" Progress data received:", req.body);

});


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(` Server running on port ${PORT}`);
});
