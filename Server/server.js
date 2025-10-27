import express from "express";
import cors from "cors";
import "dotenv/config";
import cookieParser from "cookie-parser";
import connectDB from "./common/util.js";
import userRouters from "./Routers/userRouters.js";
import TaskRoutes from "./Routers/TaskRoutes.js";

const port = process.env.PORT || 3000;

connectDB();

const app = express();

const allowedOrigins = ["http://localhost:5173", "http://localhost:5174"];

app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true,
  })
);

app.use("/api/auth", userRouters);
app.use("/api/tasks", TaskRoutes);

app.get("/", (req, res) => {
  res.send("API is working ✅");
});

app.listen(port, () => {
  console.log(` Server running on http://localhost:${port}`);
});
