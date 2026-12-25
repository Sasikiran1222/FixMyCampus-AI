const express = require("express");
const router = express.Router();

const {
    submitFeedback,
    getMyFeedback,
    getAllFeedback
} = require("../controllers/feedbackController");

const {
    protect,
    adminOnly
} = require("../middleware/authMiddleware");

// Student Routes
router.post("/", protect, submitFeedback);

router.get("/my", protect, getMyFeedback);

// Admin Route
router.get("/all", protect, adminOnly, getAllFeedback);

module.exports = router;