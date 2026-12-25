import { useState, useEffect } from "react";

import {
    Star,
    MessageSquare,
    ThumbsUp,
    Search,
    RefreshCw,
    Loader,
    Calendar,
    User
} from "lucide-react";

import api from "../../services/api";

const AdminFeedback = () => {

    const [feedback, setFeedback] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [search, setSearch] = useState("");
    const [ratingFilter, setRatingFilter] = useState("All");

    // Fetch all student feedback
    const fetchFeedback = async () => {

        try {

            setLoading(true);
            setError("");

            const response = await api.get("/feedback/all");

            const feedbackData =
                response.data.feedback ||
                response.data.feedbacks ||
                response.data;

            if (!Array.isArray(feedbackData)) {
                throw new Error("Unexpected feedback response");
            }

            setFeedback(feedbackData);

        } catch (error) {

            setError(
                error.response?.data?.message ||
                "Failed to load student feedback"
            );

        } finally {

            setLoading(false);

        }
    };

    useEffect(() => {

        fetchFeedback();

    }, []);

    // Calculate statistics
    const totalFeedback = feedback.length;

    const averageRating =
        totalFeedback > 0
            ? (
                feedback.reduce(
                    (sum, item) => sum + Number(item.rating),
                    0
                ) / totalFeedback
            ).toFixed(1)
            : "0.0";

    // Ratings of 4 and 5 are considered positive
    const positiveFeedback = feedback.filter(
        (item) => Number(item.rating) >= 4
    ).length;

    const satisfactionRate =
        totalFeedback > 0
            ? (
                (positiveFeedback / totalFeedback) * 100
            ).toFixed(1)
            : 0;

    // Rating distribution
    const ratingDistribution = [5, 4, 3, 2, 1].map(
        (rating) => {

            const count = feedback.filter(
                (item) => Number(item.rating) === rating
            ).length;

            return {
                rating,
                count,
                percentage:
                    totalFeedback > 0
                        ? (count / totalFeedback) * 100
                        : 0
            };
        }
    );

    // Search and filter feedback
    const filteredFeedback = feedback.filter((item) => {

        const searchText = search.toLowerCase().trim();

        const matchesSearch = [
            item.student?.name,
            item.student?.email,
            item.student?.rollNumber,
            item.complaint?.title,
            item.comment
        ].some((value) =>
            String(value || "")
                .toLowerCase()
                .includes(searchText)
        );

        const matchesRating =
            ratingFilter === "All" ||
            Number(item.rating) === Number(ratingFilter);

        return matchesSearch && matchesRating;

    });

    // Statistics cards
    const stats = [
        {
            title: "Total Reviews",
            value: totalFeedback,
            icon: MessageSquare,
            color: "text-blue-600",
            background: "bg-blue-100"
        },
        {
            title: "Average Rating",
            value: `${averageRating}/5`,
            icon: Star,
            color: "text-yellow-600",
            background: "bg-yellow-100"
        },
        {
            title: "Student Satisfaction",
            value: `${satisfactionRate}%`,
            icon: ThumbsUp,
            color: "text-green-600",
            background: "bg-green-100"
        }
    ];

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
                    onClick={fetchFeedback}
                    className="mt-4 bg-blue-600 text-white px-5 py-2 rounded-lg"
                >

                    Try Again

                </button>

            </div>
        );
    }

    return (
        <div className="space-y-6">

            {/* Heading */}
            <div className="flex flex-wrap justify-between items-center gap-4">

                <div>

                    <h1 className="text-3xl font-bold text-slate-900">

                        Student Feedback & Ratings

                    </h1>

                    <p className="text-slate-500 mt-2">

                        Monitor student satisfaction and service quality.

                    </p>

                </div>

                <button
                    onClick={fetchFeedback}
                    className="flex items-center gap-2 bg-white border border-slate-300 px-4 py-2 rounded-lg hover:bg-slate-50"
                >

                    <RefreshCw size={18} />

                    Refresh

                </button>

            </div>

            {/* Statistics Cards */}
            <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">

                {stats.map((stat) => {

                    const Icon = stat.icon;

                    return (

                        <div
                            key={stat.title}
                            className="bg-white border border-slate-200 rounded-2xl p-6"
                        >

                            <div className={`w-fit p-3 rounded-xl ${stat.background}`}>

                                <Icon
                                    size={27}
                                    className={stat.color}
                                />

                            </div>

                            <p className="text-slate-500 mt-4">

                                {stat.title}

                            </p>

                            <h2 className={`text-3xl font-bold mt-2 ${stat.color}`}>

                                {stat.value}

                            </h2>

                        </div>

                    );
                })}

            </div>

            {/* Rating Distribution */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6">

                <h2 className="text-xl font-bold mb-6">

                    Rating Distribution

                </h2>

                <div className="space-y-4">

                    {ratingDistribution.map((item) => (

                        <div
                            key={item.rating}
                            className="flex items-center gap-4"
                        >

                            <div className="flex items-center gap-2 w-12">

                                <span className="font-semibold">

                                    {item.rating}

                                </span>

                                <Star
                                    size={18}
                                    className="text-yellow-400 fill-yellow-400"
                                />

                            </div>

                            {/* Progress Bar */}
                            <div className="flex-1 bg-slate-200 h-3 rounded-full overflow-hidden">

                                <div
                                    className="bg-yellow-400 h-3 rounded-full transition-all duration-500"
                                    style={{
                                        width: `${item.percentage}%`
                                    }}
                                />

                            </div>

                            <span className="w-10 text-right text-sm text-slate-600">

                                {item.count}

                            </span>

                        </div>

                    ))}

                </div>

                <p className="text-sm text-slate-500 mt-5">

                    Based on {totalFeedback} student reviews.

                </p>

            </div>

            {/* Search and Rating Filter */}
            <div className="bg-white border border-slate-200 rounded-xl p-5">

                <div className="grid md:grid-cols-2 gap-4">

                    <div className="relative">

                        <Search
                            size={20}
                            className="absolute left-3 top-3 text-slate-400"
                        />

                        <input
                            type="text"
                            aria-label="Search feedback"
                            placeholder="Search student, complaint or feedback..."
                            value={search}
                            onChange={(e) =>
                                setSearch(e.target.value)
                            }
                            className="w-full border border-slate-300 rounded-lg pl-10 pr-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                        />

                    </div>

                    <select
                        aria-label="Filter by rating"
                        value={ratingFilter}
                        onChange={(e) =>
                            setRatingFilter(e.target.value)
                        }
                        className="border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                    >

                        <option value="All">All Ratings</option>

                        <option value="5">5 Stars - Excellent</option>

                        <option value="4">4 Stars - Good</option>

                        <option value="3">3 Stars - Average</option>

                        <option value="2">2 Stars - Fair</option>

                        <option value="1">1 Star - Poor</option>

                    </select>

                </div>

                <p className="text-sm text-slate-500 mt-4">

                    Showing {filteredFeedback.length} of{" "}
                    {totalFeedback} reviews

                </p>

            </div>

            {/* Feedback List */}
            <div className="space-y-4">

                <h2 className="text-xl font-bold">

                    Student Reviews

                </h2>

                {filteredFeedback.length === 0 ? (

                    <div className="bg-white border rounded-xl p-12 text-center">

                        <MessageSquare
                            size={45}
                            className="mx-auto text-slate-300 mb-4"
                        />

                        <p className="text-slate-500">

                            No feedback found.

                        </p>

                    </div>

                ) : (

                    filteredFeedback.map((item) => (

                        <div
                            key={item._id}
                            className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4"
                        >

                            {/* Student Details */}
                            <div className="flex flex-wrap justify-between items-center gap-4">

                                <div className="flex items-center gap-3">

                                    <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold">

                                        {item.student?.name
                                            ?.charAt(0)
                                            .toUpperCase() || "S"}

                                    </div>

                                    <div>

                                        <h3 className="font-semibold text-slate-900">

                                            {item.student?.name || "Student"}

                                        </h3>

                                        <p className="text-xs text-slate-500">

                                            {item.student?.rollNumber || ""}

                                            {" "}

                                            {item.student?.department || ""}

                                        </p>

                                    </div>

                                </div>

                                {/* Star Rating */}
                                <div className="flex items-center gap-1">

                                    {[1, 2, 3, 4, 5].map((star) => (

                                        <Star
                                            key={star}
                                            size={21}
                                            className={
                                                star <= Number(item.rating)
                                                    ? "text-yellow-400 fill-yellow-400"
                                                    : "text-slate-300"
                                            }
                                        />

                                    ))}

                                    <span className="text-sm font-semibold ml-2">

                                        {item.rating}/5

                                    </span>

                                </div>

                            </div>

                            {/* Complaint Details */}
                            <div className="bg-slate-50 rounded-xl p-4">

                                <p className="text-xs text-slate-500 mb-1">

                                    Complaint

                                </p>

                                <h4 className="font-semibold">

                                    {item.complaint?.title || "Campus Complaint"}

                                </h4>

                                {item.complaint?.department && (

                                    <p className="text-sm text-slate-500 mt-1">

                                        Department: {item.complaint.department}

                                    </p>

                                )}

                            </div>

                            {/* Feedback Comment */}
                            <p className="text-slate-600 text-sm whitespace-pre-wrap">

                                {item.comment || "No written feedback provided."}

                            </p>

                            {/* Footer */}
                            <div className="flex flex-wrap justify-between gap-3 border-t border-slate-100 pt-4">

                                <div className="flex items-center gap-2 text-xs text-slate-500">

                                    <User size={15} />

                                    {item.student?.email || "Student"}

                                </div>

                                <div className="flex items-center gap-2 text-xs text-slate-500">

                                    <Calendar size={15} />

                                    {item.createdAt
                                        ? new Date(item.createdAt)
                                            .toLocaleString("en-IN")
                                        : "N/A"}

                                </div>

                            </div>

                        </div>

                    ))

                )}

            </div>

        </div>
    );
};

export default AdminFeedback;