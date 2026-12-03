import mongoose from "mongoose";
import { DB_NAME } from "../constants.js";

const connectDB = async () => {
    const primaryUrl = process.env.MONGODB_URL;
    const localFallbackUrl = process.env.LOCAL_MONGODB_URL || "mongodb://127.0.0.1:27017";

    try {
        const connectionInstance = await mongoose.connect(primaryUrl, {
            dbName: DB_NAME,
            serverSelectionTimeoutMS: 5000
        });
        console.log(`MongoDB connected !! Host: ${connectionInstance.connection.host}`);
    } catch (error) {
        console.warn("Primary MongoDB connection failed:", error.message);

        if (localFallbackUrl && localFallbackUrl !== primaryUrl) {
            try {
                const fallbackInstance = await mongoose.connect(localFallbackUrl, {
                    dbName: DB_NAME,
                    serverSelectionTimeoutMS: 5000
                });
                console.log(`MongoDB connected via local fallback !! Host: ${fallbackInstance.connection.host}`);
                return;
            } catch (fallbackError) {
                console.error("Local fallback MongoDB connection failed:", fallbackError.message);
            }
        }

        console.error("Error connecting to database:", error);
        process.exit(1);
    }
};

export default connectDB;