import express, { Request, Response } from 'express';
import dotenv from 'dotenv';
import cors from 'cors';

// Load environment variables
dotenv.config();

const app = express();
const port = process.env.PORT || 8000;

// Middleware
app.use(cors());
app.use(express.json());

// Basic route
app.get('/', (req: Request, res: Response) => {
    res.send({ message: 'VTS Backend API is running' });
});

// Start server
app.listen(port, () => {
    console.log(`Server is listening on port ${port}`);
});
