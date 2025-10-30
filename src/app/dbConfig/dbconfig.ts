import mongoose from "mongoose";
import dotenv from "dotenv"

export async function connect() {
    dotenv.config()
    const MONGO_URI = process.env.MONGODB_URI;
    
    if (!MONGO_URI) {
        throw new Error("MONGO_URI is not defined in environment variables.");
    }

    try {

        await mongoose.connect(MONGO_URI);
        console.log("MongoDB URL :",MONGO_URI);
        
        const connection = mongoose.connection;

            connection.on("connected",()=>{
                console.log("MongoDB Connected Successfully!!!");
            })
            connection.on("error",(err)=>{
                console.log("MongoDB Connection Error, Please Check Your Connection : ",err);
                process.exit();
            })
            connection.on('disconnected', () => {
                console.log("MongoDB disconnected");
            })

        
    } catch (error) {
        console.log("Error connecting to MongoDB : ",error);
        
    }

}
