import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { connectDB } from "./config/database.js";
import { errorHandler } from "./middleware/errorHandler.js";
import authRoute from "./routes/authRoute.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8000;


const corsOptions = {
    origin: process.env.CLIENT_URL,
    credentials: true,
};

connectDB(); // Call the connectDB function to establish a connection to MongoDB

app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true })); 

app.get('/api/health',(req,res)=>{
    res.json({
        status: 'OK',
        message:'Server is running',
        timestamp: new Date().toISOString()
    })
})
app.use("/api/auth",authRoute); // Use the auth routes for authentication endpoints
app.use(errorHandler); // Use the error handler middleware
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});