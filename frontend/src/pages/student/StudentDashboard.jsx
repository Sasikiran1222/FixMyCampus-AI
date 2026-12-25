import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
    ClipboardList,
    Clock,
    Loader,
    CheckCircle,
    PlusCircle
} from "lucide-react";

import toast from "react-hot-toast";
import api from "../../services/api";
import { useAuth } from "../../context/AuthContext";

const StudentDashboard = () => {

    const { user } = useAuth();

    const [complaints, setComplaints] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Fetch student complaints
    const fetchComplaints = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await api.get("/complaints/my");

            setComplaints(response.data.complaints);

        } catch (error) {

            setError("Failed to load complaints");
            toast.error("Failed to load complaints");

        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchComplaints();
    }, []);

    // Dashboard Statistics
    const stats = [
        {
            title: "Total Complaints",
            count: complaints.length,
            icon: ClipboardList,
            color: "text-blue-600",
            background: "bg-blue-100"
        },
        {
            title: "Pending",
            count: complaints.filter(
                (item) => item.status === "Pending"
            ).length,
            icon: Clock,
            color: "text-amber-600",
            background: "bg-amber-100"
        },
        {
            title: "In Progress",
            count: complaints.filter(
                (item) => item.status === "In Progress"
            ).length,
            icon: Loader,
            color: "text-cyan-600",
            background: "bg-cyan-100"
        },
        {
            title: "Resolved",
            count: complaints.filter(
                (item) => item.status === "Resolved"
            ).length,
            icon: CheckCircle,
            color: "text-green-600",
            background: "bg-green-100"
        }
    ];

    const statusColors = {
        Pending: "bg-amber-100 text-amber-700",
        "In Progress": "bg-blue-100 text-blue-700",
        Resolved: "bg-green-100 text-green-700"
    };

    if (loading) {
        return (
            <div className="flex justify-center py-20">
                <Loader className="animate-spin text-blue-600" size={35} />
            </div>
        );
    }

    if (error) {
        return (
            <div className="text-center py-16">
                <p className="text-red-600">{error}</p>

                <button
                    onClick={fetchComplaints}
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
            <div className="flex flex-wrap items-center justify-between gap-4">

                <div>
                    <h1 className="text-3xl font-bold text-slate-900">
                        Welcome, {user?.name}
                    </h1>

                    <p className="text-slate-500 mt-2">
                        Monitor and manage your campus complaints.
                    </p>
                </div>

                <Link
                    to="/student/submit-complaint"
                    className="flex items-center gap-2 bg-blue-600 text-white px-5 py-3 rounded-xl hover:bg-blue-700"
                >
                    <PlusCircle size={20} />
                    New Complaint
                </Link>

            </div>

            {/* Statistics Cards */}
            <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5">

                {stats.map((stat) => {

                    const Icon = stat.icon;

                    return (
                        <div
                            key={stat.title}
                            className="bg-white border border-slate-200 rounded-2xl p-5"
                        >

                            <div className={`w-fit p-3 rounded-xl ${stat.background}`}>

                                <Icon
                                    size={25}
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

            {/* Recent Complaints */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6">

                <div className="flex justify-between items-center mb-6">

                    <h2 className="text-xl font-bold">
                        Recent Complaints
                    </h2>

                    <Link
                        to="/student/complaints"
                        className="text-blue-600 text-sm font-medium hover:underline"
                    >
                        View All
                    </Link>

                </div>

                {complaints.length === 0 ? (

                    <div className="text-center py-10">

                        <ClipboardList
                            size={45}
                            className="mx-auto text-slate-300 mb-4"
                        />

                        <p className="text-slate-500">
                            No complaints submitted yet.
                        </p>

                    </div>

                ) : (

                    <div className="overflow-x-auto">

                        <table className="w-full text-left">

                            <thead className="bg-slate-50">

                                <tr className="text-slate-600 text-sm">
                                    <th className="p-4">Title</th>
                                    <th className="p-4">Category</th>
                                    <th className="p-4">Department</th>
                                    <th className="p-4">Priority</th>
                                    <th className="p-4">Status</th>
                                </tr>

                            </thead>

                            <tbody>

                                {complaints.slice(0, 5).map((complaint) => (

                                    <tr
                                        key={complaint._id}
                                        className="border-b border-slate-100"
                                    >

                                        <td className="p-4 font-medium">
                                            {complaint.title}
                                        </td>

                                        <td className="p-4 text-slate-600">
                                            {complaint.category}
                                        </td>

                                        <td className="p-4 text-slate-600">
                                            {complaint.department}
                                        </td>

                                        <td className="p-4">
                                            {complaint.priority}
                                        </td>

                                        <td className="p-4">

                                            <span className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap ${statusColors[complaint.status] || "bg-slate-100 text-slate-600"}`}>
                                                {complaint.status}
                                            </span>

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

export default StudentDashboard;