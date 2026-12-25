import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

import {
    ClipboardList,
    Clock,
    Loader,
    CheckCircle,
    RefreshCw,
    TrendingUp,
    ArrowRight
} from "lucide-react";

import api from "../../services/api";
import { useAuth } from "../../context/AuthContext";

const AdminDashboard = () => {

    const { user } = useAuth();

    const [analytics, setAnalytics] = useState({
        total: 0,
        pending: 0,
        inProgress: 0,
        resolved: 0
    });

    const [complaints, setComplaints] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Fetch dashboard data
    const fetchDashboardData = async () => {

        try {

            setLoading(true);
            setError("");

            const [analyticsResponse, complaintsResponse] =
                await Promise.all([
                    api.get("/complaints/analytics"),
                    api.get("/complaints/all")
                ]);

            setAnalytics(analyticsResponse.data);

            setComplaints(
                complaintsResponse.data.complaints
            );

        } catch (error) {

            setError(
                error.response?.data?.message ||
                "Failed to load dashboard data"
            );

        } finally {

            setLoading(false);

        }
    };

    useEffect(() => {

        fetchDashboardData();

    }, []);

    // Statistics cards
    const stats = [
        {
            title: "Total Complaints",
            count: analytics.total,
            icon: ClipboardList,
            color: "text-blue-600",
            background: "bg-blue-100"
        },
        {
            title: "Pending",
            count: analytics.pending,
            icon: Clock,
            color: "text-amber-600",
            background: "bg-amber-100"
        },
        {
            title: "In Progress",
            count: analytics.inProgress,
            icon: Loader,
            color: "text-cyan-600",
            background: "bg-cyan-100"
        },
        {
            title: "Resolved",
            count: analytics.resolved,
            icon: CheckCircle,
            color: "text-green-600",
            background: "bg-green-100"
        }
    ];

    // Calculate resolution percentage
    const resolutionRate =
        analytics.total > 0
            ? ((analytics.resolved / analytics.total) * 100).toFixed(1)
            : 0;

    const statusColors = {
        Pending: "bg-amber-100 text-amber-700",
        "In Progress": "bg-blue-100 text-blue-700",
        Resolved: "bg-green-100 text-green-700"
    };

    const priorityColors = {
        Low: "bg-green-100 text-green-700",
        Medium: "bg-amber-100 text-amber-700",
        High: "bg-red-100 text-red-700"
    };

    // Loading
    if (loading) {

        return (
            <div className="flex justify-center py-20">

                <Loader
                    size={35}
                    className="animate-spin text-blue-600"
                />

            </div>
        );
    }

    // Error
    if (error) {

        return (
            <div className="text-center py-16">

                <p className="text-red-600">
                    {error}
                </p>

                <button
                    onClick={fetchDashboardData}
                    className="mt-4 bg-blue-600 text-white px-5 py-2 rounded-lg"
                >
                    Try Again
                </button>

            </div>
        );
    }

    return (
        <div className="space-y-8">

            {/* Welcome Section */}
            <div className="flex flex-wrap justify-between items-center gap-4">

                <div>

                    <h1 className="text-3xl font-bold text-slate-900">
                        Welcome, {user?.name}
                    </h1>

                    <p className="text-slate-500 mt-2">
                        Monitor campus complaints and resolution performance.
                    </p>

                </div>

                <button
                    onClick={fetchDashboardData}
                    className="flex items-center gap-2 bg-white border border-slate-300 px-4 py-2 rounded-lg hover:bg-slate-50"
                >

                    <RefreshCw size={18} />

                    Refresh Dashboard

                </button>

            </div>

            {/* Statistics Cards */}
            <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5">

                {stats.map((stat) => {

                    const Icon = stat.icon;

                    return (
                        <div
                            key={stat.title}
                            className="bg-white border border-slate-200 rounded-2xl p-6"
                        >

                            <div className={`w-fit p-3 rounded-xl ${stat.background}`}>

                                <Icon
                                    size={26}
                                    className={stat.color}
                                />

                            </div>

                            <p className="text-slate-500 mt-4">
                                {stat.title}
                            </p>

                            <h2 className={`text-3xl font-bold mt-2 ${stat.color}`}>
                                {stat.count}
                            </h2>

                        </div>
                    );
                })}

            </div>

            {/* Resolution Rate */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6">

                <div className="flex items-center gap-3">

                    <TrendingUp
                        size={26}
                        className="text-green-600"
                    />

                    <h2 className="text-xl font-bold">
                        Complaint Resolution Rate
                    </h2>

                </div>

                <h3 className="text-4xl font-bold text-green-600 mt-5">

                    {resolutionRate}%

                </h3>

                {/* Progress Bar */}
                <div className="w-full bg-slate-200 h-3 rounded-full mt-4 overflow-hidden">

                    <div
                        className="bg-green-500 h-3 rounded-full transition-all duration-500"
                        style={{
                            width: `${resolutionRate}%`
                        }}
                    />

                </div>

                <p className="text-sm text-slate-500 mt-3">

                    {analytics.resolved} out of {analytics.total}
                    {" "}complaints resolved

                </p>

            </div>

            {/* Recent Complaints */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6">

                <div className="flex flex-wrap justify-between items-center gap-3 mb-6">

                    <h2 className="text-xl font-bold">
                        Recent Complaints
                    </h2>

                    <Link
                        to="/admin/complaints"
                        className="flex items-center gap-2 text-blue-600 font-medium text-sm hover:underline"
                    >

                        View All Complaints

                        <ArrowRight size={18} />

                    </Link>

                </div>

                {complaints.length === 0 ? (

                    <div className="text-center py-10">

                        <ClipboardList
                            size={45}
                            className="mx-auto text-slate-300 mb-4"
                        />

                        <p className="text-slate-500">
                            No complaints available.
                        </p>

                    </div>

                ) : (

                    <div className="overflow-x-auto">

                        <table className="w-full text-left">

                            <thead className="bg-slate-50">

                                <tr className="text-sm text-slate-600">

                                    <th className="p-4">Complaint</th>

                                    <th className="p-4">Student</th>

                                    <th className="p-4">Department</th>

                                    <th className="p-4">Priority</th>

                                    <th className="p-4">Status</th>

                                    <th className="p-4">Date</th>

                                </tr>

                            </thead>

                            <tbody>

                                {complaints.slice(0, 5).map((complaint) => (

                                    <tr
                                        key={complaint._id}
                                        className="border-b border-slate-100 hover:bg-slate-50"
                                    >

                                        <td className="p-4 font-medium">

                                            {complaint.title}

                                        </td>

                                        <td className="p-4">

                                            <p className="font-medium">

                                                {complaint.student?.name || "Unknown"}

                                            </p>

                                            <p className="text-xs text-slate-500">

                                                {complaint.student?.rollNumber}

                                            </p>

                                        </td>

                                        <td className="p-4 text-slate-600">

                                            {complaint.department}

                                        </td>

                                        <td className="p-4">

                                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${priorityColors[complaint.priority] || "bg-slate-100"}`}>

                                                {complaint.priority}

                                            </span>

                                        </td>

                                        <td className="p-4">

                                            <span className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap ${statusColors[complaint.status] || "bg-slate-100"}`}>

                                                {complaint.status}

                                            </span>

                                        </td>

                                        <td className="p-4 text-sm text-slate-500">

                                            {new Date(
                                                complaint.createdAt
                                            ).toLocaleDateString("en-IN")}

                                        </td>

                                    </tr>

                                ))}

                            </tbody>

                        </table>

                    </div>

                )}

            </div>

        </div>
    );
};

export default AdminDashboard;  