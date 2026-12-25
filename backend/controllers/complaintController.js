const Complaint = require("../models/Complaint");
const analyzeComplaint = require("../services/aiService");
const assignDepartmentByCategory = require("../services/departmentService");
const uploadImage = require("../services/imageService");
const sendEmail = require("../services/emailService");
const createNotification = require("../services/notificationService");


// 1. Create Complaint
const createComplaint = async (req, res) => {
    try {
        const { title, description, location } = req.body || {};

        if (![title, description, location].every(
            value => typeof value === "string" && value.trim()
        )) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        if (req.user.role !== "student") {
            return res.status(403).json({
                message: "Only students can submit complaints"
            });
        }

        // Gemini AI Analysis
        const aiResult = await analyzeComplaint(
            title,
            description
        );

        // Automatic Department Assignment
        const department = assignDepartmentByCategory(
            aiResult.category
        );

        // Cloudinary Image Upload
        let imageUrl = "";

        if (req.file) {
            imageUrl = await uploadImage(req.file.buffer);
        }

        // Save Complaint
        const complaint = await Complaint.create({
            student: req.user._id,
            title,
            description,
            location,
            category: aiResult.category,
            priority: aiResult.priority,
            aiSummary: aiResult.aiSummary,
            department: department,
            image: imageUrl
        });

        // Create In-App Notification
        await createNotification(
            req.user._id,
            complaint._id,
            "Complaint Submitted",
            `Your complaint "${complaint.title}" has been submitted successfully.`
        );

        // Complaint Confirmation Email
        await sendEmail(
            req.user.email,
            "FixMyCampus AI - Complaint Submitted",
            `Hello ${req.user.name},

Your complaint has been submitted successfully.

Complaint ID: ${complaint._id}
Title: ${complaint.title}
Category: ${complaint.category}
Priority: ${complaint.priority}
Department: ${complaint.department}
Status: ${complaint.status}

Thank you,
FixMyCampus AI Team`
        );

        res.status(201).json({
            message: "Complaint submitted successfully",
            complaint
        });

    } catch (error) {
        console.error("Complaint error:", error.message);

        res.status(500).json({
            message: "Internal server error"
        });
    }
};


// 2. Get My Complaints
const getMyComplaints = async (req, res) => {
    try {
        const complaints = await Complaint.find({
            student: req.user._id
        }).sort({ createdAt: -1 });

        res.status(200).json({
            message: "Complaints fetched successfully",
            count: complaints.length,
            complaints
        });

    } catch (error) {
        res.status(500).json({
            message: "Internal server error"
        });
    }
};


// 3. Get All Complaints - Admin
const getAllComplaints = async (req, res) => {
    try {
        const complaints = await Complaint.find()
            .populate("student", "name email rollNumber department")
            .sort({ createdAt: -1 });

        res.status(200).json({
            message: "All complaints fetched successfully",
            count: complaints.length,
            complaints
        });

    } catch (error) {
        res.status(500).json({
            message: "Internal server error"
        });
    }
};


// 4. Update Complaint Status - Admin
const updateComplaintStatus = async (req, res) => {
    try {
        const { status } = req.body || {};

        const validStatuses = [
            "Pending",
            "In Progress",
            "Resolved"
        ];

        if (!validStatuses.includes(status)) {
            return res.status(400).json({
                message: "Invalid complaint status"
            });
        }

        const complaint = await Complaint.findById(req.params.id)
            .populate("student", "name email");

        if (!complaint) {
            return res.status(404).json({
                message: "Complaint not found"
            });
        }

        // Store Previous Status
        const oldStatus = complaint.status;

        // Update Status
        complaint.status = status;

        await complaint.save();

        // Send Notifications When Status Changes
        if (oldStatus !== status && complaint.student) {

            // Create In-App Notification
            await createNotification(
                complaint.student._id,
                complaint._id,
                "Complaint Status Updated",
                `Your complaint "${complaint.title}" status changed from ${oldStatus} to ${status}.`
            );

            // Send Status Update Email
            await sendEmail(
                complaint.student.email,
                "FixMyCampus AI - Complaint Status Updated",
                `Hello ${complaint.student.name},

Your complaint status has been updated.

Complaint ID: ${complaint._id}
Title: ${complaint.title}
Department: ${complaint.department}
Previous Status: ${oldStatus}
Current Status: ${complaint.status}

Thank you,
FixMyCampus AI Team`
            );
        }

        res.status(200).json({
            message: "Complaint status updated successfully",
            complaint
        });

    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({
                message: "Invalid complaint ID"
            });
        }

        res.status(500).json({
            message: "Internal server error"
        });
    }
};


// 5. Assign Department - Admin
const assignDepartment = async (req, res) => {
    try {
        const { department } = req.body || {};

        const validDepartments = [
            "Electrical",
            "IT Support",
            "Plumbing",
            "Housekeeping",
            "Maintenance",
            "Hostel Management"
        ];

        if (!validDepartments.includes(department)) {
            return res.status(400).json({
                message: "Invalid department"
            });
        }

        const complaint = await Complaint.findById(req.params.id);

        if (!complaint) {
            return res.status(404).json({
                message: "Complaint not found"
            });
        }

        complaint.department = department;

        await complaint.save();

        res.status(200).json({
            message: "Department assigned successfully",
            complaint
        });

    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({
                message: "Invalid complaint ID"
            });
        }

        res.status(500).json({
            message: "Internal server error"
        });
    }
};


// 6. Admin Analytics
const getAnalytics = async (req, res) => {
    try {
        const total = await Complaint.countDocuments();

        const pending = await Complaint.countDocuments({
            status: "Pending"
        });

        const inProgress = await Complaint.countDocuments({
            status: "In Progress"
        });

        const resolved = await Complaint.countDocuments({
            status: "Resolved"
        });

        res.status(200).json({
            total,
            pending,
            inProgress,
            resolved
        });

    } catch (error) {
        res.status(500).json({
            message: "Internal server error"
        });
    }
};


// Export All Controllers
module.exports = {
    createComplaint,
    getMyComplaints,
    getAllComplaints,
    updateComplaintStatus,
    assignDepartment,
    getAnalytics
};