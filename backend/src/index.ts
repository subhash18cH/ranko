import express from "express";
import dotenv from "dotenv";
import videoRoutes from "../src/routes/video.routes.js";

const app = express();
const PORT = 3000;

dotenv.config();

app.use(express.json());

app.use("/api/vid", videoRoutes);


app.listen(PORT, () => console.log(`server running on ${PORT}`));