import express from "express";
import { getYTVideos } from "../controllers/video.controller.js";

const router = express.Router();

router.get("/", getYTVideos)

export default router;