require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("../models/User");
const connectDB = require("../config/db");

const resetAdmin = async () => {
    try {
        const email = process.env.ADMIN_EMAIL;
        const password = process.env.ADMIN_PASSWORD;

        if (!email || !password || password.length < 12 ||
            Buffer.byteLength(password) > 72) {
            throw new Error("Check email and password");
        }

        await connectDB();

        const admin = await User.findOne({
            email,
            role: "admin"
        });

        if (!admin) {
            console.log("Admin not found");
            return;
        }

        admin.password = await bcrypt.hash(password, 12);

        await admin.save();

        console.log("Admin password reset successfully");

    } catch (error) {
        console.log("Error:", error.message);
    } finally {
        await mongoose.disconnect();
    }
};

resetAdmin();