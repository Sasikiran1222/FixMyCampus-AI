import { useState, useEffect } from "react";
import {
    Search,
    ClipboardList,
    MapPin,
    Calendar,
    Sparkles,
    CheckCircle,
    Circle,
    RefreshCw,
    Loader
} from "lucide-react";

import api from "../../services/api";

const MyComplaints = () => {

    const [complaints, setComplaints] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [filter, setFilter] = useState("All");
    const [search, setSearch] = useState("");

    const statuses = [
        "All",
        "Pending",
        "In Progress",
        "Resolved"
    ];

    const stages = [
        "Pending",
        "In Progress",
        "Resolved"
    ];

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

    // Fetch student complaints
    const fetchComplaints = async () => {

        try {
            setLoading(true);
            setError("");

            const response = await api.get("/complaints/my");

            setComplaints(response.data.complaints);

        } catch (error) {

            setError("Failed to load complaints");

        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchComplaints();
    }, []);

    // Filter and search complaints
    const filteredComplaints = complaints.filter((complaint) => {

        const matchesStatus =
            filter === "All" || complaint.status === filter;

        const searchText = search.toLowerCase();

        const matchesSearch =
            complaint.title.toLowerCase().includes(searchText) ||
            complaint.description.toLowerCase().includes(searchText);

        return matchesStatus && matchesSearch;
    });

    return (
        <div className="space-y-6">

            {/* Heading */}
            <div className="flex flex-wrap justify-between items-center gap-4">

                <div>
                    <h1 className="text-3xl font-bold text-slate-900">
                        My Complaints
                    </h1>

                    <p className="text-slate-500 mt-2">
                        Track the progress of your reported issues.
                    </p>
                </div>

                <button
                    onClick={fetchComplaints}
                    disabled={loading}
                    className="flex items-center gap-2 bg-white border border-slate-300 rounded-lg px-4 py-2 hover:bg-slate-100 disabled:opacity-60"
                >
                    <RefreshCw size={18} />
                    Refresh
                </button>

            </div>

            {/* Search and Filters */}
            <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-4">

                <div className="relative">

                    <Search
                        size={20}
                        className="absolute left-3 top-3.5 text-slate-400"
                    />

                    <input
                        type="text"
                        placeholder="Search complaints..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full border border-slate-300 rounded-lg pl-11 pr-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                    />

                </div>

                <div className="flex flex-wrap gap-2">

                    {statuses.map((status) => (

                        <button
                            key={status}
                            onClick={() => setFilter(status)}
                            className={`px-4 py-2 rounded-lg text-sm font-medium ${
                                filter === status
                                    ? "bg-blue-600 text-white"
                                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                            }`}
                        >
                            {status}
                        </button>

                    ))}

                </div>

            </div>

            {/* Loading */}
            {loading && (
                <div className="flex justify-center py-16">

                    <Loader
                        size={35}
                        className="animate-spin text-blue-600"
                    />

                </div>
            )}

            {/* Error */}
            {!loading && error && (
                <div className="text-center py-10">

                    <p className="text-red-600">
                        {error}
                    </p>

                    <button
                        onClick={fetchComplaints}
                        className="mt-4 text-blue-600 font-semibold"
                    >
                        Try Again
                    </button>

                </div>
            )}

            {/* Empty Complaints */}
            {!loading && !error && filteredComplaints.length === 0 && (

                <div className="text-center bg-white rounded-xl border p-12">

                    <ClipboardList
                        size={45}
                        className="mx-auto text-slate-300 mb-4"
                    />

                    <p className="text-slate-500">
                        No complaints found.
                    </p>

                </div>

            )}

            {/* Complaint Cards */}
            {!loading && !error && filteredComplaints.map((complaint) => (

                <div
                    key={complaint._id}
                    className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5"
                >

                    {/* Complaint Title and Status */}
                    <div className="flex flex-wrap justify-between items-center gap-3">

                        <h2 className="text-xl font-bold">
                            {complaint.title}
                        </h2>

                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${statusColors[complaint.status] || "bg-slate-100"}`}>
                            {complaint.status}
                        </span>

                    </div>

                    <p className="text-slate-600">
                        {complaint.description}
                    </p>

                    {/* Location and Date */}
                    <div className="flex flex-wrap gap-5 text-sm text-slate-500">

                        <div className="flex items-center gap-2">
                            <MapPin size={17} />
                            {complaint.location}
                        </div>

                        <div className="flex items-center gap-2">

                            <Calendar size={17} />

                            {new Date(
                                complaint.createdAt
                            ).toLocaleDateString("en-IN")}

                        </div>

                    </div>

                    {/* Category, Department and Priority */}
                    <div className="grid sm:grid-cols-3 gap-4">

                        <div className="bg-slate-50 p-3 rounded-lg">

                            <p className="text-xs text-slate-500">
                                Category
                            </p>

                            <p className="font-medium mt-1">
                                {complaint.category}
                            </p>

                        </div>

                        <div className="bg-slate-50 p-3 rounded-lg">

                            <p className="text-xs text-slate-500">
                                Department
                            </p>

                            <p className="font-medium mt-1">
                                {complaint.department}
                            </p>

                        </div>

                        <div className="bg-slate-50 p-3 rounded-lg">

                            <p className="text-xs text-slate-500 mb-2">
                                Priority
                            </p>

                            <span className={`px-3 py-1 rounded-full text-xs ${priorityColors[complaint.priority] || "bg-slate-100"}`}>
                                {complaint.priority}
                            </span>

                        </div>

                    </div>

                    {/* AI Summary */}
                    {complaint.aiSummary && (

                        <div className="bg-blue-50 rounded-lg p-4">

                            <div className="flex items-center gap-2 text-blue-600 font-semibold mb-2">

                                <Sparkles size={18} />

                                AI Summary

                            </div>

                            <p className="text-sm text-slate-600">
                                {complaint.aiSummary}
                            </p>

                        </div>

                    )}

                    {/* Complaint Image */}
                    {complaint.image && (

                        <img
                            src={complaint.image}
                            alt="Complaint evidence"
                            loading="lazy"
                            className="w-full max-w-xs max-h-52 object-cover rounded-lg"
                        />

                    )}

                    {/* Status Tracking */}
                    <div className="border-t border-slate-200 pt-5">

                        <h3 className="font-semibold mb-4">
                            Complaint Progress
                        </h3>

                        <div className="flex justify-between items-start gap-2">

                            {stages.map((stage, index) => {

                                const completed =
                                    index <= stages.indexOf(complaint.status);

                                return (
                                    <div
                                        key={stage}
                                        className="flex flex-col items-center flex-1 gap-2"
                                    >

                                        {completed ? (

                                            <CheckCircle
                                                size={25}
                                                className="text-green-600"
                                            />

                                        ) : (

                                            <Circle
                                                size={25}
                                                className="text-slate-300"
                                            />

                                        )}

                                        <span className={`text-xs sm:text-sm font-medium ${
                                            completed
                                                ? "text-green-600"
                                                : "text-slate-400"
                                        }`}>
                                            {stage}
                                        </span>

                                    </div>
                                );
                            })}

                        </div>

                    </div>

                </div>

            ))}

        </div>
    );
};

export default MyComplaints;