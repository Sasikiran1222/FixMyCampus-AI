const express = require("express");
const router = express.Router();

const {
    getMyNotifications,
    markAsRead,
    markAllAsRead
} = require("../controllers/notificationController");

const { protect } = require("../middleware/authMiddleware");

// Get My Notifications
router.get("/", protect, getMyNotifications);

// Mark All Notifications as Read
router.patch("/read-all", protect, markAllAsRead);

// Mark Single Notification as Read
router.patch("/:id/read", protect, markAsRead);

module.exports = router;