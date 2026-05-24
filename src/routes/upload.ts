import express from "express";
import { uploadVideo, uploadPing, abortUpload } from "../controllers/upload.controller";

const uploadRouter = express.Router();

uploadRouter.post("/init", uploadVideo);

uploadRouter.post("/ping", uploadPing);

uploadRouter.post("/abort", abortUpload);

export default uploadRouter;