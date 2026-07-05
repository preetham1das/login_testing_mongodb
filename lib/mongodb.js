import mongoose from "mongoose";

const connectDB = async () => {
    try {
        if (mongoose.connection.readyState >= 1) {
            return;
        }

        const uri = process.env.MONGO_URI ? process.env.MONGO_URI.trim().replace(/;$/, "") : "";
        if (!uri) {
            throw new Error("MONGO_URI is missing from environment variables");
        }

        await mongoose.connect(uri);

        console.log("MongoDB Connected Successfully");
        console.log("Database Name:", mongoose.connection.name);
    } catch (error) {
        console.error("MongoDB Connection Error:", error);
    }
};

export default connectDB;