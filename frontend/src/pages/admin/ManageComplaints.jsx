import { useState, useEffect } from "react";

import {
    Search,
    ClipboardList,
    MapPin,
    Calendar,
    User,
    RefreshCw,
    Loader,
    Sparkles,
    Image as ImageIcon,
    X
} from "lucide-react";

import toast from "react-hot-toast";
import api from "../../services/api";

const ManageComplaints = () => {

    const [complaints, setComplaints] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [priorityFilter, setPriorityFilter] = useState("All");

    const [updatingId, setUpdatingId] = useState(null);
    const [selectedImage, setSelectedImage] = useState(null);

    const departments = [
        "Electrical",
        "IT Support",
        "Plumbing",
        "Housekeeping",
        "Maintenance",
        "Hostel Management"
    ];

    const statuses = [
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

    // Fetch all complaints
    const fetchComplaints = async () => {

        try {

            setLoading(true);
            setError("");

            const response = await api.get("/complaints/all");

            setComplaints(response.data.complaints || []);

        } catch (error) {

            setError(
                error.response?.data?.message ||
                "Failed to load complaints"
            );

        } finally {

            setLoading(false);

        }
    };

    useEffect(() => {

        fetchComplaints();

    }, []);

    // Update complaint status
    const updateStatus = async (id, status) => {

        try {

            setUpdatingId(id);

            await api.patch(`/complaints/${id}/status`, {
                status
            });

            setComplaints((previous) =>
                previous.map((complaint) =>
                    complaint._id === id
                        ? { ...complaint, status }
                        : complaint
                )
            );

            toast.success("Complaint status updated");

        } catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Failed to update status"
            );

        } finally {

            setUpdatingId(null);

        }
    };

    // Assign department
    const assignDepartment = async (id, department) => {

        if (!department) return;

        try {

            setUpdatingId(id);

            await api.patch(`/complaints/${id}/department`, {
                department
            });

            setComplaints((previous) =>
                previous.map((complaint) =>
                    complaint._id === id
                        ? { ...complaint, department }
                        : complaint
                )
            );

            toast.success("Department assigned successfully");

        } catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Failed to assign department"
            );

        } finally {

            setUpdatingId(null);

        }
    };

    // Search and filter complaints
    const filteredComplaints = complaints.filter((complaint) => {

        const searchText = search.toLowerCase().trim();

        const matchesSearch = [
            complaint.title,
            complaint.description,
            complaint.location,
            complaint.category,
            complaint.department,
            complaint.student?.name,
            complaint.student?.rollNumber
        ].some((value) =>
            String(value || "")
                .toLowerCase()
                .includes(searchText)
        );

        const matchesStatus =
            statusFilter === "All" ||
            complaint.status === statusFilter;

        const matchesPriority =
            priorityFilter === "All" ||
            complaint.priority === priorityFilter;

        return (
            matchesSearch &&
            matchesStatus &&
            matchesPriority
        );
    });

    return (
        <div className="space-y-6">

            {/* Heading */}
            <div className="flex flex-wrap items-center justify-between gap-4">

                <div>

                    <h1 className="text-3xl font-bold text-slate-900">
                        Manage Complaints
                    </h1>

                    <p className="text-slate-500 mt-2">
                        View, assign and resolve student complaints.
                    </p>

                </div>

                <button
                    onClick={fetchComplaints}
                    disabled={loading || updatingId !== null}
                    className="flex items-center gap-2 bg-white border border-slate-300 px-4 py-2 rounded-lg hover:bg-slate-50 disabled:opacity-50"
                >

                    <RefreshCw size={18} />

                    Refresh

                </button>

            </div>

            {/* Search and Filters */}
            <div className="bg-white border border-slate-200 rounded-xl p-5">

                <div className="grid md:grid-cols-3 gap-4">

                    {/* Search */}
                    <div className="relative">

                        <Search
                            size={20}
                            className="absolute left-3 top-3 text-slate-400"
                        />

                        <input
                            type="text"
                            aria-label="Search complaints"
                            placeholder="Search complaints..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full border border-slate-300 rounded-lg pl-10 pr-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                        />

                    </div>

                    {/* Status Filter */}
                    <select
                        aria-label="Filter by status"
                        value={statusFilter}
                        onChange={(e) =>
                            setStatusFilter(e.target.value)
                        }
                        className="border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                    >

                        <option value="All">All Status</option>

                        {statuses.map((status) => (

                            <option key={status} value={status}>
                                {status}
                            </option>

                        ))}

                    </select>

                    {/* Priority Filter */}
                    <select
                        aria-label="Filter by priority"
                        value={priorityFilter}
                        onChange={(e) =>
                            setPriorityFilter(e.target.value)
                        }
                        className="border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                    >

                        <option value="All">All Priorities</option>
                        <option value="Low">Low</option>
                        <option value="Medium">Medium</option>
                        <option value="High">High</option>

                    </select>

                </div>

                <p className="text-sm text-slate-500 mt-4">

                    Showing {filteredComplaints.length} of{" "}
                    {complaints.length} complaints

                </p>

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

                <div className="text-center py-12">

                    <p className="text-red-600">{error}</p>

                    <button
                        onClick={fetchComplaints}
                        className="mt-4 text-blue-600 font-semibold"
                    >
                        Try Again
                    </button>

                </div>

            )}

            {/* Empty State */}
            {!loading &&
                !error &&
                filteredComplaints.length === 0 && (

                    <div className="bg-white border rounded-xl p-12 text-center">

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
            {!loading && !error && (

                <div className="grid xl:grid-cols-2 gap-5">

                    {filteredComplaints.map((complaint) => (

                        <div
                            key={complaint._id}
                            className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5"
                        >

                            {/* Complaint Title */}
                            <div className="flex flex-wrap justify-between items-start gap-3">

                                <h2 className="text-xl font-bold text-slate-900">

                                    {complaint.title}

                                </h2>

                                <div className="flex flex-wrap gap-2">

                                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${priorityColors[complaint.priority] || "bg-slate-100"}`}>

                                        {complaint.priority}

                                    </span>

                                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[complaint.status] || "bg-slate-100"}`}>

                                        {complaint.status}

                                    </span>

                                </div>

                            </div>

                            {/* Description */}
                            <p className="text-slate-600 text-sm whitespace-pre-wrap">

                                {complaint.description}

                            </p>

                            {/* Student Details */}
                            <div className="bg-slate-50 rounded-xl p-4 space-y-2">

                                <div className="flex items-center gap-2 font-semibold">

                                    <User size={18} />

                                    Student Details

                                </div>

                                <p className="text-sm">

                                    Name: {complaint.student?.name || "Unknown"}

                                </p>

                                <p className="text-sm">

                                    Roll Number: {complaint.student?.rollNumber || "N/A"}

                                </p>

                                <p className="text-sm">

                                    Department: {complaint.student?.department || "N/A"}

                                </p>

                                <p className="text-sm break-all">

                                    Email: {complaint.student?.email || "N/A"}

                                </p>

                            </div>

                            {/* Location and Date */}
                            <div className="space-y-2 text-sm text-slate-500">

                                <div className="flex items-center gap-2">

                                    <MapPin size={17} />

                                    {complaint.location}

                                </div>

                                <div className="flex items-center gap-2">

                                    <Calendar size={17} />

                                    {new Date(
                                        complaint.createdAt
                                    ).toLocaleString("en-IN")}

                                </div>

                            </div>

                            {/* Category */}
                            <div>

                                <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-xs font-medium">

                                    {complaint.category || "Other"}

                                </span>

                            </div>

                            {/* AI Summary */}
                            {complaint.aiSummary && (

                                <div className="bg-blue-50 border border-blue-100 rounded-xl p-4">

                                    <div className="flex items-center gap-2 text-blue-700 font-semibold mb-2">

                                        <Sparkles size={19} />

                                        AI Summary

                                    </div>

                                    <p className="text-sm text-slate-600">

                                        {complaint.aiSummary}

                                    </p>

                                </div>

                            )}

                            {/* Complaint Image */}
                            {complaint.image && (

                                <button
                                    type="button"
                                    onClick={() =>
                                        setSelectedImage(complaint.image)
                                    }
                                    className="w-full border border-slate-200 rounded-xl overflow-hidden"
                                >

                                    <img
                                        src={complaint.image}
                                        alt="Complaint evidence"
                                        loading="lazy"
                                        className="w-full h-44 object-cover"
                                    />

                                    <div className="flex items-center justify-center gap-2 p-3 text-blue-600 text-sm font-medium">

                                        <ImageIcon size={18} />

                                        View Full Image

                                    </div>

                                </button>

                            )}

                            {/* Department Assignment */}
                            <div className="border-t border-slate-200 pt-4">

                                <label className="block font-semibold text-sm mb-2">

                                    Assign Department

                                </label>

                                <select
                                    aria-label="Assign department"
                                    value={complaint.department || ""}
                                    disabled={updatingId !== null}
                                    onChange={(e) =>
                                        assignDepartment(
                                            complaint._id,
                                            e.target.value
                                        )
                                    }
                                    className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-60"
                                >

                                    <option value="" disabled>
                                        Select Department
                                    </option>

                                    {complaint.department &&
                                        !departments.includes(complaint.department) && (

                                            <option value={complaint.department}>
                                                {complaint.department}
                                            </option>

                                        )}

                                    {departments.map((department) => (

                                        <option
                                            key={department}
                                            value={department}
                                        >

                                            {department}

                                        </option>

                                    ))}

                                </select>

                            </div>

                            {/* Status Update */}
                            <div>

                                <label className="block font-semibold text-sm mb-2">

                                    Update Complaint Status

                                </label>

                                <select
                                    aria-label="Update complaint status"
                                    value={complaint.status}
                                    disabled={updatingId !== null}
                                    onChange={(e) =>
                                        updateStatus(
                                            complaint._id,
                                            e.target.value
                                        )
                                    }
                                    className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-60"
                                >

                                    {statuses.map((status) => (

                                        <option
                                            key={status}
                                            value={status}
                                        >

                                            {status}

                                        </option>

                                    ))}

                                </select>

                            </div>

                            {/* Updating Indicator */}
                            {updatingId === complaint._id && (

                                <div className="flex items-center gap-2 text-blue-600 text-sm">

                                    <Loader
                                        size={18}
                                        className="animate-spin"
                                    />

                                    Updating complaint...

                                </div>

                            )}

                        </div>

                    ))}

                </div>

            )}

            {/* Full Image Modal */}
            {selectedImage && (

                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label="Complaint image preview"
                    className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-5"
                    onClick={() => setSelectedImage(null)}
                >

                    <button
                        aria-label="Close image"
                        onClick={() => setSelectedImage(null)}
                        className="absolute top-5 right-5 text-white bg-black/40 p-2 rounded-full"
                    >

                        <X size={28} />

                    </button>

                    <img
                        src={selectedImage}
                        alt="Full complaint evidence"
                        onClick={(e) => e.stopPropagation()}
                        className="max-w-full max-h-[85vh] object-contain rounded-xl"
                    />

                </div>

            )}

        </div>
    );
};

export default ManageComplaints;