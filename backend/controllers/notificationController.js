const Notification = require("../models/Notification");


// 1. Get My Notifications
const getMyNotifications = async (req, res) => {
    try {
        const notifications = await Notification.find({
            user: req.user._id
        }).sort({ createdAt: -1 });

        const unreadCount = await Notification.countDocuments({
            user: req.user._id,
            isRead: false
        });

        res.status(200).json({
            message: "Notifications fetched successfully",
            unreadCount,
            notifications
        });

    } catch (error) {
        res.status(500).json({
            message: "Internal server error"
        });
    }
};


// 2. Mark Single Notification as Read
const markAsRead = async (req, res) => {
    try {
        const notification = await Notification.findOneAndUpdate(
            {
                _id: req.params.id,
                user: req.user._id
            },
            {
                isRead: true
            },
            {
                returnDocument: "after"
            }
        );

        if (!notification) {
            return res.status(404).json({
                message: "Notification not found"
            });
        }

        res.status(200).json({
            message: "Notification marked as read",
            notification
        });

    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({
                message: "Invalid notification ID"
            });
        }

        res.status(500).json({
            message: "Internal server error"
        });
    }
};


// 3. Mark All Notifications as Read
const markAllAsRead = async (req, res) => {
    try {
        await Notification.updateMany(
            {
                user: req.user._id,
                isRead: false
            },
            {
                isRead: true
            }
        );

        res.status(200).json({
            message: "All notifications marked as read"
        });

    } catch (error) {
        res.status(500).json({
            message: "Internal server error"
        });
    }
};


module.exports = {
    getMyNotifications,
    markAsRead,
    markAllAsRead
};