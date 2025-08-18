import 'dotenv/config'; 
import express from 'express';
import { connectDB } from './config/database.js';
import authRoutes from "./routes/authRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";

const app = express();
const PORT = process.env.PORT;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);

const startServer = async () => {
    let retries = 0;
    while (retries < 5) { 
        try {
            await connectDB();
            console.log("Database connection successful. Starting server...");
            
            const server = app.listen(PORT, () => {
                console.log(`Server running on port ${PORT}`);
            });
            
            process.on('SIGTERM', () => {
                console.log('SIGTERM signal received: closing HTTP server.');
                server.close(() => {
                    console.log('HTTP server closed.');
                });
            });

            return; 

        } catch (err) {
            retries++;
            console.error(`Database connection failed (${retries}/5):`, err.message);
            if (retries < 5) { 
                console.log(`Retrying in 5 seconds...`); 
                await new Promise(res => setTimeout(res, 5000));
            } else {
                console.error("Maximum database connection retries reached. Exiting...");
                process.exit(1);
            }
        }
    }
};

startServer();
