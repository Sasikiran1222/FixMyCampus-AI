const User = require("../models/User");

// Get All Registered Students
const getAllStudents = async (req, res) => {
    try {
        const students = await User.find({
            role: "student"
        })
            .select("name email rollNumber department role createdAt")
            .sort({ createdAt: -1 });

        res.status(200).json({
            message: "Students fetched successfully",
            count: students.length,
            students
        });

    } catch (error) {
        console.error("Student fetch error:", error.message);

        res.status(500).json({
            message: "Internal server error"
        });
    }
};

module.exports = { getAllStudents };