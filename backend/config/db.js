const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        const mongoURI = process.env.MONGO_URI;

        if (!mongoURI) {
            throw new Error("MONGO_URI is missing");
        }

        const uri = new URL(mongoURI);

        console.log("Connecting to MongoDB...");
        console.log("MongoDB Host:", uri.hostname);
        console.log("Environment:", process.env.NODE_ENV);

        const conn = await mongoose.connect(mongoURI, {
            serverSelectionTimeoutMS: 15000,
            connectTimeoutMS: 15000
        });

        console.log("MongoDB Connected Successfully");
        console.log("Database:", conn.connection.name);

    } catch (error) {
        console.error("MongoDB Connection Failed:", error.message);
        console.error("Error Type:", error.name);

        throw error;
    }
};

module.exports = connectDB;