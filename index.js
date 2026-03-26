import express from "express";
import dotenv from "dotenv";
import connectDb from "./config/data.js";
import authRoutes from "./routes/auth.route.js";
import cors from "cors";
import todoRoutes from "./routes/todo.route.js";

dotenv.config();
const PORT = process.env.PORT;

const app = express();
app.use(cors());

app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/todo", todoRoutes);
app.listen(PORT, () => {
  connectDb();
  console.log(`Server connected at http://localhost:${PORT}`);
});
