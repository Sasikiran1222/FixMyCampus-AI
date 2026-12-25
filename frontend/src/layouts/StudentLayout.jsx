import { useState, useEffect } from "react";

import {
    NavLink,
    Link,
    Outlet,
    useNavigate,
    useLocation
} from "react-router-dom";

import {
    GraduationCap,
    LayoutDashboard,
    PlusCircle,
    ClipboardList,
    Bell,
    Star,
    LogOut,
    Menu,
    X
} from "lucide-react";

import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";

const StudentLayout = () => {

    const { user, logout } = useAuth();

    const navigate = useNavigate();
    const location = useLocation();

    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [unreadCount, setUnreadCount] = useState(0);

    // Fetch unread notification count
    useEffect(() => {

        let active = true;

        const fetchUnreadCount = async () => {

            try {

                const response = await api.get("/notifications");

                if (active) {
                    setUnreadCount(response.data.unreadCount);
                }

            } catch (error) {

                console.error("Notification count error");

            }
        };

        fetchUnreadCount();

        // Refresh count every 30 seconds
        const interval = setInterval(fetchUnreadCount, 30000);

        return () => {
            active = false;
            clearInterval(interval);
        };

    }, [location.pathname]);

    // Sidebar menu
    const menuItems = [
        {
            name: "Dashboard",
            path: "/student/dashboard",
            icon: LayoutDashboard
        },
        {
            name: "New Complaint",
            path: "/student/submit-complaint",
            icon: PlusCircle
        },
        {
            name: "My Complaints",
            path: "/student/complaints",
            icon: ClipboardList
        },
        {
            name: "Notifications",
            path: "/student/notifications",
            icon: Bell
        },
        {
            name: "Feedback",
            path: "/student/feedback",
            icon: Star
        }
    ];

    // Logout
    const handleLogout = () => {

        logout();

        toast.success("Logged out successfully");

        navigate("/login", { replace: true });
    };

    return (
        <div className="min-h-screen bg-slate-50">

            {/* Mobile Overlay */}
            {sidebarOpen && (

                <div
                    className="fixed inset-0 bg-black/40 z-30 md:hidden"
                    onClick={() => setSidebarOpen(false)}
                />

            )}

            {/* Sidebar */}
            <aside
                className={`
                    fixed top-0 left-0 h-screen w-64
                    bg-white border-r border-slate-200
                    flex flex-col z-40
                    transition-transform duration-300
                    ${sidebarOpen
                        ? "translate-x-0"
                        : "-translate-x-full"}
                    md:translate-x-0
                `}
            >

                {/* Logo */}
                <div className="flex items-center justify-between px-5 py-6 border-b border-slate-200">

                    <Link
                        to="/student/dashboard"
                        className="flex items-center gap-2"
                    >

                        <GraduationCap
                            size={32}
                            className="text-blue-600"
                        />

                        <span className="font-bold text-lg text-slate-900">
                            FixMyCampus AI
                        </span>

                    </Link>

                    <button
                        aria-label="Close sidebar"
                        className="md:hidden"
                        onClick={() => setSidebarOpen(false)}
                    >

                        <X size={22} />

                    </button>

                </div>

                {/* Sidebar Navigation */}
                <nav className="flex-1 p-4 space-y-2 overflow-y-auto">

                    {menuItems.map((item) => {

                        const Icon = item.icon;

                        return (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                onClick={() => setSidebarOpen(false)}
                                className={({ isActive }) =>
                                    `flex items-center gap-3 px-4 py-3
                                    rounded-lg font-medium transition-colors
                                    ${
                                        isActive
                                            ? "bg-blue-50 text-blue-600"
                                            : "text-slate-600 hover:bg-slate-100"
                                    }`
                                }
                            >

                                <Icon size={21} />

                                <span className="flex-1">
                                    {item.name}
                                </span>

                                {/* Sidebar Notification Count */}
                                {item.name === "Notifications" &&
                                    unreadCount > 0 && (

                                    <span className="bg-red-600 text-white text-xs px-2 py-1 rounded-full">

                                        {unreadCount > 99
                                            ? "99+"
                                            : unreadCount}

                                    </span>

                                )}

                            </NavLink>
                        );
                    })}

                </nav>

                {/* Logout */}
                <div className="p-4 border-t border-slate-200">

                    <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 rounded-lg"
                    >

                        <LogOut size={21} />

                        Logout

                    </button>

                </div>

            </aside>

            {/* Main Section */}
            <div className="md:ml-64">

                {/* Navbar */}
                <header className="sticky top-0 bg-white border-b border-slate-200 px-4 md:px-6 py-4 flex items-center justify-between z-20">

                    <div className="flex items-center gap-3">

                        <button
                            aria-label="Open sidebar"
                            className="md:hidden text-slate-600"
                            onClick={() => setSidebarOpen(true)}
                        >

                            <Menu size={26} />

                        </button>

                        <h2 className="font-semibold text-lg">
                            Student Portal
                        </h2>

                    </div>

                    <div className="flex items-center gap-5">

                        {/* Notification Bell */}
                        <Link
                            to="/student/notifications"
                            aria-label={`Notifications, ${unreadCount} unread`}
                            className="relative text-slate-500 hover:text-blue-600"
                        >

                            <Bell size={23} />

                            {/* Unread Badge */}
                            {unreadCount > 0 && (

                                <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs min-w-5 h-5 px-1 rounded-full flex items-center justify-center">

                                    {unreadCount > 99
                                        ? "99+"
                                        : unreadCount}

                                </span>

                            )}

                        </Link>

                        {/* User Profile */}
                        <div className="flex items-center gap-3">

                            <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold">

                                {user?.name?.charAt(0).toUpperCase() || "S"}

                            </div>

                            <div className="hidden sm:block">

                                <p className="font-semibold text-sm">
                                    {user?.name}
                                </p>

                                <p className="text-xs text-slate-500">
                                    Student
                                </p>

                            </div>

                        </div>

                    </div>

                </header>

                {/* Page Content */}
                <main className="p-4 md:p-6">

                    <Outlet
                        context={{
                            setNavbarUnreadCount: setUnreadCount
                        }}
                    />

                </main>

            </div>

        </div>
    );
};

export default StudentLayout;