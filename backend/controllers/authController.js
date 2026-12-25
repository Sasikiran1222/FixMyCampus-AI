const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const registerUser = async (req, res) => {
    try {
        const { name, email, password, rollNumber, department } = req.body || {};

        if (![name, email, password, rollNumber, department].every(
            value => typeof value === "string" && value.trim()
        )) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        if (password.length < 8 || Buffer.byteLength(password) > 72) {
            return res.status(400).json({
                message: "Password must have at least 8 characters and at most 72 bytes"
            });
        }

        const existingUser = await User.findOne({
            $or: [
                { email: email.trim().toLowerCase() },
                { rollNumber: rollNumber.trim().toUpperCase() }
            ]
        });

        if (existingUser) {
            return res.status(409).json({
                message: "Email or roll number already registered"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 12);

        await User.create({
            name,
            email,
            password: hashedPassword,
            rollNumber,
            department,
            role: "student"
        });

        res.status(201).json({
            message: "Student registered successfully"
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: "Email or roll number already registered"
            });
        }

        res.status(500).json({
            message: "Internal server error"
        });
    }
};
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body || {};

        if (
            typeof email !== "string" ||
            typeof password !== "string" ||
            !email.trim() ||
            !password
        ) {
            return res.status(400).json({
                message: "Email and password are required"
            });
        }

        const user = await User.findOne({
            email: email.trim().toLowerCase()
        }).select("+password");

        if (!user) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const token = jwt.sign(
            {
                id: user._id,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: process.env.JWT_EXPIRES_IN || "1d"
            }
        );

        res.status(200).json({
            message: "Login successful",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                department: user.department
            }
        });

    } catch (error) {
        res.status(500).json({
            message: "Internal server error"
        });
    }
};
const getProfile = async (req, res) => {
    res.status(200).json({
        message: "Profile fetched successfully",
        user: req.user
    });
};

module.exports = { registerUser, loginUser, getProfile };