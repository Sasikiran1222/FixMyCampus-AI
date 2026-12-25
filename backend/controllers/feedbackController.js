const Feedback = require("../models/Feedback");
const Complaint = require("../models/Complaint");


// 1. Submit Feedback - Student
const submitFeedback = async (req, res) => {
    try {
        const { complaintId, rating, comment } = req.body || {};

        if (!complaintId || !Number.isInteger(rating) ||
            rating < 1 || rating > 5) {
            return res.status(400).json({
                message: "Complaint ID and rating between 1 and 5 are required"
            });
        }

        if (comment !== undefined &&
            (typeof comment !== "string" || comment.length > 1000)) {
            return res.status(400).json({
                message: "Invalid feedback comment"
            });
        }

        if (req.user.role !== "student") {
            return res.status(403).json({
                message: "Only students can submit feedback"
            });
        }

        // Check Complaint Ownership
        const complaint = await Complaint.findOne({
            _id: complaintId,
            student: req.user._id
        });

        if (!complaint) {
            return res.status(404).json({
                message: "Complaint not found"
            });
        }

        // Check Complaint Status
        if (complaint.status !== "Resolved") {
            return res.status(400).json({
                message: "Feedback is allowed only for resolved complaints"
            });
        }

        // Check Existing Feedback
        const existingFeedback = await Feedback.findOne({
            complaint: complaintId
        });

        if (existingFeedback) {
            return res.status(409).json({
                message: "Feedback already submitted"
            });
        }

        // Save Feedback
        const feedback = await Feedback.create({
            student: req.user._id,
            complaint: complaintId,
            rating,
            comment: comment || ""
        });

        res.status(201).json({
            message: "Feedback submitted successfully",
            feedback
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: "Feedback already submitted"
            });
        }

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


// 2. Get My Feedback - Student
const getMyFeedback = async (req, res) => {
    try {
        const feedback = await Feedback.find({
            student: req.user._id
        })
            .populate("complaint", "title status department")
            .sort({ createdAt: -1 });

        res.status(200).json({
            message: "Feedback fetched successfully",
            count: feedback.length,
            feedback
        });

    } catch (error) {
        res.status(500).json({
            message: "Internal server error"
        });
    }
};


// 3. Get All Feedback - Admin
const getAllFeedback = async (req, res) => {
    try {
        const feedback = await Feedback.find()
            .populate("student", "name email rollNumber department")
            .populate("complaint", "title status department")
            .sort({ createdAt: -1 });

        res.status(200).json({
            message: "All feedback fetched successfully",
            count: feedback.length,
            feedback
        });

    } catch (error) {
        res.status(500).json({
            message: "Internal server error"
        });
    }
};


module.exports = {
    submitFeedback,
    getMyFeedback,
    getAllFeedback
};