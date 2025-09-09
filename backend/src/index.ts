import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import videoRoutes from "../src/routes/video.routes.js";
dotenv.config();

const app = express();
app.use(express.json());

app.use(
  cors({
    origin: "http://localhost:3000",
    allowedHeaders: ["Content-Type"],
  })
);
const PORT = 5000;

app.use("/api/vid", videoRoutes);


app.listen(PORT, () => console.log(`server running on ${PORT}`));