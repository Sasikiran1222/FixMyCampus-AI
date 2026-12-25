import { useState, useEffect, useCallback } from "react";
import { useOutletContext } from "react-router-dom";

import {
    Bell,
    CheckCheck,
    CheckCircle,
    ClipboardList,
    Loader,
    RefreshCw
} from "lucide-react";

import toast from "react-hot-toast";
import api from "../../services/api";

const Notifications = () => {

    const { setNavbarUnreadCount } = useOutletContext();

    const [notifications, setNotifications] = useState([]);
    const [unreadCount, setUnreadCount] = useState(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [filter, setFilter] = useState("All");

    // Fetch notifications
    const fetchNotifications = useCallback(async () => {

        try {

            setLoading(true);
            setError("");

            const response = await api.get("/notifications");

            setNotifications(response.data.notifications);
            setUnreadCount(response.data.unreadCount);

            // Update navbar notification badge
            setNavbarUnreadCount(response.data.unreadCount);

        } catch (error) {

            setError("Failed to load notifications");

        } finally {

            setLoading(false);

        }

    }, [setNavbarUnreadCount]);

    useEffect(() => {

        fetchNotifications();

    }, [fetchNotifications]);

    // Mark single notification as read
    const markAsRead = async (id) => {

        try {

            await api.patch(`/notifications/${id}/read`);

            await fetchNotifications();

        } catch (error) {

            toast.error("Failed to update notification");

        }
    };

    // Mark all notifications as read
    const markAllAsRead = async () => {

        try {

            await api.patch("/notifications/read-all");

            toast.success("All notifications marked as read");

            await fetchNotifications();

        } catch (error) {

            toast.error("Failed to update notifications");

        }
    };

    // Filter notifications
    const filteredNotifications = notifications.filter((item) => {

        if (filter === "Unread") {
            return !item.isRead;
        }

        if (filter === "Read") {
            return item.isRead;
        }

        return true;

    });

    return (
        <div className="max-w-5xl mx-auto space-y-6">

            {/* Heading */}
            <div className="flex flex-wrap justify-between items-center gap-4">

                <div>

                    <div className="flex items-center gap-3">

                        <h1 className="text-3xl font-bold text-slate-900">
                            Notifications
                        </h1>

                        {unreadCount > 0 && (

                            <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">

                                {unreadCount} Unread

                            </span>

                        )}

                    </div>

                    <p className="text-slate-500 mt-2">
                        Stay updated on your campus complaints.
                    </p>

                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-2">

                    <button
                        onClick={fetchNotifications}
                        disabled={loading}
                        className="flex items-center gap-2 bg-white border border-slate-300 px-4 py-2 rounded-lg hover:bg-slate-100 disabled:opacity-60"
                    >

                        <RefreshCw size={18} />

                        Refresh

                    </button>

                    <button
                        onClick={markAllAsRead}
                        disabled={unreadCount === 0 || loading}
                        className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"
                    >

                        <CheckCheck size={18} />

                        Mark all as read

                    </button>

                </div>

            </div>

            {/* Notification Filters */}
            <div className="flex gap-3">

                {["All", "Unread", "Read"].map((item) => (

                    <button
                        key={item}
                        onClick={() => setFilter(item)}
                        className={`px-4 py-2 rounded-lg text-sm font-medium ${
                            filter === item
                                ? "bg-blue-600 text-white"
                                : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-100"
                        }`}
                    >

                        {item}

                    </button>

                ))}

            </div>

            {/* Loading Spinner */}
            {loading && (

                <div className="flex justify-center py-16">

                    <Loader
                        size={35}
                        className="animate-spin text-blue-600"
                    />

                </div>

            )}

            {/* Error Message */}
            {!loading && error && (

                <div className="text-center py-10">

                    <p className="text-red-600">
                        {error}
                    </p>

                    <button
                        onClick={fetchNotifications}
                        className="text-blue-600 mt-4 font-medium"
                    >

                        Try Again

                    </button>

                </div>

            )}

            {/* Empty State */}
            {!loading &&
                !error &&
                filteredNotifications.length === 0 && (

                    <div className="bg-white border rounded-xl p-12 text-center">

                        <Bell
                            size={45}
                            className="mx-auto text-slate-300 mb-4"
                        />

                        <p className="text-slate-500">
                            No notifications found.
                        </p>

                    </div>

                )}

            {/* Notification List */}
            {!loading &&
                !error &&
                filteredNotifications.map((item) => (

                    <div
                        key={item._id}
                        className={`border border-slate-200 rounded-xl p-5 flex items-start gap-4 ${
                            item.isRead
                                ? "bg-white"
                                : "bg-blue-50"
                        }`}
                    >

                        {/* Notification Icon */}
                        <div className="bg-white p-3 rounded-full text-blue-600">

                            {item.title === "Complaint Submitted"
                                ? <ClipboardList size={23} />
                                : <Bell size={23} />
                            }

                        </div>

                        {/* Content */}
                        <div className="flex-1">

                            <h3 className="font-semibold text-slate-900">

                                {item.title}

                            </h3>

                            <p className="text-sm text-slate-600 mt-1">

                                {item.message}

                            </p>

                            <p className="text-xs text-slate-400 mt-3">

                                {new Date(item.createdAt)
                                    .toLocaleString("en-IN")}

                            </p>

                            {!item.isRead && (

                                <button
                                    onClick={() => markAsRead(item._id)}
                                    className="text-blue-600 text-sm font-medium mt-3 hover:underline"
                                >

                                    Mark as read

                                </button>

                            )}

                        </div>

                        {/* Read Indicator */}
                        {item.isRead ? (

                            <CheckCircle
                                size={20}
                                className="text-green-600 shrink-0"
                            />

                        ) : (

                            <span className="w-3 h-3 bg-blue-600 rounded-full mt-2 shrink-0" />

                        )}

                    </div>

                ))}

        </div>
    );
};

export default Notifications;