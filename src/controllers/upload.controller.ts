import { Request, Response } from "express";
import { prisma } from "../utils/prisma";
import { s3 } from "../utils/s3";
import { randomUUID } from "crypto";

export const uploadVideo = async (req: Request, res: Response) => {
    try {
        const file = req.file;
        if (!file) {
            return res.status(400).json({ message: "No file uploaded" });
        }

        const fileKey = `${randomUUID()}-${file.originalname}`;
        await s3.putObject({
            Bucket: process.env.AWS_BUCKET_NAME!,
            Key: fileKey,
            Body: file.buffer,
            ContentType: file.mimetype,
        }).promise();

        const video = await prisma.video.create({
            data: {
                title: file.originalname,
                original_filename: file.originalname,
                s3_key: fileKey,
            },
        });

        return res.status(201).json(video);
    } catch (error) {
        console.error("Error uploading video:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
};