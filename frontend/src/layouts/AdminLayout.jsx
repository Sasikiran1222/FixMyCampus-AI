import { useState } from "react";

import {
    NavLink,
    Link,
    Outlet,
    useNavigate
} from "react-router-dom";

import {
    GraduationCap,
    LayoutDashboard,
    ClipboardList,
    Users,
    ChartColumn,
    Star,
    ShieldCheck,
    LogOut,
    Menu,
    X
} from "lucide-react";

import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";

const AdminLayout = () => {

    const { user, logout } = useAuth();

    const navigate = useNavigate();

    const [sidebarOpen, setSidebarOpen] = useState(false);

    // Admin sidebar menu
    const menuItems = [
        {
            name: "Dashboard",
            path: "/admin/dashboard",
            icon: LayoutDashboard
        },
        {
            name: "Manage Complaints",
            path: "/admin/complaints",
            icon: ClipboardList
        },
        {
            name: "Manage Students",
            path: "/admin/students",
            icon: Users
        },
        {
            name: "Analytics",
            path: "/admin/analytics",
            icon: ChartColumn
        },
        {
            name: "Student Feedback",
            path: "/admin/feedback",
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
        <div className="min-h-screen bg-slate-100">

            {/* Mobile Overlay */}
            {sidebarOpen && (

                <div
                    className="fixed inset-0 bg-black/50 z-30 md:hidden"
                    onClick={() => setSidebarOpen(false)}
                />

            )}

            {/* Admin Sidebar */}
            <aside
                className={`
                    fixed top-0 left-0 h-screen w-64
                    bg-slate-900 text-white
                    flex flex-col z-40
                    transition-transform duration-300
                    ${sidebarOpen
                        ? "translate-x-0"
                        : "-translate-x-full"}
                    md:translate-x-0
                `}
            >

                {/* Logo */}
                <div className="p-5 border-b border-slate-700">

                    <div className="flex items-center justify-between">

                        <Link
                            to="/admin/dashboard"
                            className="flex items-center gap-2"
                        >

                            <GraduationCap
                                size={32}
                                className="text-blue-400"
                            />

                            <span className="font-bold text-lg">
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

                    <div className="flex items-center gap-2 text-slate-400 text-xs mt-4">

                        <ShieldCheck size={16} />

                        ADMIN PORTAL

                    </div>

                </div>

                {/* Navigation */}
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
                                            ? "bg-blue-600 text-white"
                                            : "text-slate-300 hover:bg-slate-800"
                                    }`
                                }
                            >

                                <Icon size={21} />

                                {item.name}

                            </NavLink>

                        );

                    })}

                </nav>

                {/* Logout */}
                <div className="p-4 border-t border-slate-700">

                    <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-400 hover:bg-slate-800"
                    >

                        <LogOut size={21} />

                        Logout

                    </button>

                </div>

            </aside>

            {/* Main Content */}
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

                        <h2 className="text-lg font-semibold text-slate-900">
                            Admin Portal
                        </h2>

                    </div>

                    {/* Admin Profile */}
                    <div className="flex items-center gap-3">

                        <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold">

                            {user?.name?.charAt(0).toUpperCase() || "A"}

                        </div>

                        <div className="hidden sm:block">

                            <p className="font-semibold text-sm">
                                {user?.name}
                            </p>

                            <p className="text-xs text-slate-500">
                                Administrator
                            </p>

                        </div>

                    </div>

                </header>

                {/* Page Content */}
                <main className="p-4 md:p-6">

                    <Outlet />

                </main>

            </div>

        </div>
    );
};

export default AdminLayout;