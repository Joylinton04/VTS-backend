import express, { Request, Response } from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import uploadRouter from './routes/upload';

// Load environment variables
dotenv.config();

const app = express();
const port = process.env.PORT || 8000;

// Middleware
app.use(cors({
    origin: "http://localhost:3000",
    credentials: true,
}));
app.use(express.json());
app.use('/api/upload', uploadRouter);


app.get('/', (req: Request, res: Response) => {
    res.send({ message: 'VTS Backend API is running' });
});

// Start server
app.listen(port, () => {
    console.log(`Server is listening on port ${port}`);
});
