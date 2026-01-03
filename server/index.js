import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import { connectDB } from "./db/connect.js";
import authRoutes from "./auth/auth.routes.js";
import userRoutes from "./users/user.routes.js";
import historyRoutes from "./history/history.routes.js";
import applicationRoutes from "./applications/application.routes.js";
import resumeRoutes from "./resume/resume.routes.js";
import optimizeRoutes from "./ai/optimize.routes.js";
import jobMatchRoutes from "./ai/jobMatch.routes.js";
import resumePdfRoutes from "./resume/resumePdf.routes.js";



const app = express();
const PORT = process.env.PORT || 5000;
console.log("OPENAI KEY LOADED:", !!process.env.OPENAI_API_KEY);

// middlewares
app.use(cors());
app.use(express.json());

// connect db
connectDB();

// routes
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/history", historyRoutes);
app.use("/api", applicationRoutes);
app.use("/api/resume", resumeRoutes);
app.use("/api", optimizeRoutes);
app.use("/api", jobMatchRoutes);
app.use("/api", resumePdfRoutes);




// test route
app.get("/", (req, res) => {
  res.send("CareerLift Backend Running");
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
