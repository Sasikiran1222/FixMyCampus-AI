const express = require("express");
const router = express.Router();
const upload = require("../middleware/uploadMiddleware");

const {
    createComplaint,
    getMyComplaints,
    getAllComplaints,
    updateComplaintStatus,
    assignDepartment,
    getAnalytics
} = require("../controllers/complaintController");

const {
    protect,
    adminOnly
} = require("../middleware/authMiddleware");

// Student Routes
router.post("/", protect, upload.single("image"), createComplaint);

router.get("/my", protect, getMyComplaints);

// Admin Routes
router.get("/all", protect, adminOnly, getAllComplaints);

router.patch("/:id/status", protect, adminOnly, updateComplaintStatus);

router.patch("/:id/department", protect, adminOnly, assignDepartment);

router.get("/analytics", protect, adminOnly, getAnalytics);
router.use((err, req, res, next) => {
    if (err.code === "LIMIT_FILE_SIZE") {
        return res.status(400).json({
            message: "Image size must be less than or equal to 5 MB"
        });
    }

    return res.status(400).json({
        message: err.message || "Image upload failed"
    });
});

module.exports = router;