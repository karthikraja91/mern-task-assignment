// Express server entrypoint placeholder
import express from "express";
import dotenv from "dotenv";
import taskRoutes from "./routes/task.routes.js";
import cors from "cors";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Enable CORS for all origins
app.use(cors());

// Optional: allow specific origin (recommended)
app.use(cors({
  origin: "http://localhost:5173" // Vite React app
}));

app.use("/api/tasks", taskRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
