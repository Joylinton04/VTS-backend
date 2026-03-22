import express from "express";
import { uploadVideo, uploadPing } from "../controllers/upload.controller";

const uploadRouter = express.Router();

uploadRouter.post("/init", uploadVideo);

uploadRouter.post("/ping", uploadPing);

export default uploadRouter;