import mongoose from "mongoose";

const connectDB = async () => {
    try {
        if (!process.env.MONGODB_URI){
            throw new  Error("Error in connect db function")
            return;
        }
        await mongoose.connect(process.env.MONGODB_URI)
        console.log("Database Connected Successfully")
    } catch (error) {
        console.log("Error in Database connection" , error)
    }
}

export default connectDB;