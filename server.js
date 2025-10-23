import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import demoRoutes from "./routes/demoRoutes.js";
import enrollRoutes from "./routes/enrollRoutes.js";

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB connection (run only once)
if (!mongoose.connection.readyState) {
  mongoose
    .connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    })
    .then(() => console.log("✅ MongoDB connected successfully"))
    .catch((err) => console.error("❌ MongoDB connection error:", err));
}

// Routes
app.get("/", (req, res) => {
  res.send("🚀 Cyberoaks backend running successfully on Vercel!");
});

app.use("/api/demo", demoRoutes);
app.use("/api/enroll", enrollRoutes);

// ❌ DO NOT use app.listen()
// ✅ Instead export the app as default for Vercel
export default app;
