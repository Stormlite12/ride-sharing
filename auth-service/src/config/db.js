import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

export const connectDB = async() =>{
    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log("connection established");
    }
    catch(err){
        console.log("MongoDB connection error, connection refused",err.message);
        process.exit(1);
    }
};
