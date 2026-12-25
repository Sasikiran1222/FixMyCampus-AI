const Notification = require("../models/Notification");

const createNotification = async (
    userId,
    complaintId,
    title,
    message
) => {
    try {
        const notification = await Notification.create({
            user: userId,
            complaint: complaintId,
            title,
            message
        });

        return notification;

    } catch (error) {
        console.error("Notification Error:", error.message);
        return null;
    }
};

module.exports = createNotification;