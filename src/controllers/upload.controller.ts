import { prisma } from "../utils/prisma";
import { Request, Response } from "express";
import { randomUUID } from "crypto";
import { CreatePresignedUrl } from "../service/CreatePresignedUrl"

interface UploadParams {
    fileName: string;
    fileType: string
}

interface uploadPingParams {
    videoId: string;
}

export const uploadVideo = async (req: Request, res: Response) => {
    try {
        
        const { fileName, fileType } = req.body as UploadParams;
        const s3FileName = 'raw/' + randomUUID() + "_" + fileName;
        const s3PresignedUrl = await CreatePresignedUrl(s3FileName, fileType);

        const videoData = await prisma.video.create({
            data: {
                title: fileName,
                original_filename: fileName,
                s3_key: s3FileName,
                status: "UPLOADING",
            },
        });

        res.json({
            message: "Video uploaded successfully",
            videoId: videoData.id,
            url: s3PresignedUrl,
        })

    } catch (error) {
        console.error("Error uploading video:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
};

export const uploadPing = async (req: Request, res: Response) => {
    const { videoId } = req.body as uploadPingParams;
    if (!videoId) return res.status(400).json({ message: "Video ID is required" });

    try {
        const videoData = await prisma.video.update({
            where: {
                id: videoId,
            },
            data: {
                status: "UPLOADED"
            },
        });
        if (!videoData) return res.status(404).json({ message: "Video not found" });
        res.json({
            message: "Video uploaded successfully",
        })

    } catch (err) {
        console.error("Error uploading video:", err);
        return res.status(500).json({ message: "Internal server error" });
    }
}

export const abortUpload = async (req: Request, res: Response) => {
    const { videoId } = req.body as { videoId: string };
    if (!videoId) return res.status(400).json({ message: "Video ID is required" });

    try {
        await prisma.video.delete({
            where: {
                id: videoId,
            },
        });
        res.json({
            message: "Video upload aborted successfully",
        })
    } catch (err) {
        console.error("Error aborting video upload:", err);
        return res.status(500).json({ message: "Internal server error" });
    }
}