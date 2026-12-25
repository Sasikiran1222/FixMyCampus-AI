import { useState, useEffect } from "react";

import {
    Star,
    MessageSquare,
    CheckCircle,
    Loader,
    Send
} from "lucide-react";

import toast from "react-hot-toast";
import api from "../../services/api";

const Feedback = () => {

    const [complaints, setComplaints] = useState([]);
    const [feedbackList, setFeedbackList] = useState([]);

    const [complaintId, setComplaintId] = useState("");
    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState("");

    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");

    const ratingLabels = [
        "",
        "Poor",
        "Fair",
        "Average",
        "Good",
        "Excellent"
    ];

    // Fetch complaints and previous feedback
    const fetchData = async () => {

        try {

            setLoading(true);
            setError("");

            const [complaintResponse, feedbackResponse] =
                await Promise.all([
                    api.get("/complaints/my"),
                    api.get("/feedback/my")
                ]);

            setComplaints(
                complaintResponse.data.complaints
            );

            setFeedbackList(
                feedbackResponse.data.feedback
            );

        } catch (error) {

            setError("Failed to load feedback details");

        } finally {

            setLoading(false);

        }
    };

    useEffect(() => {

        fetchData();

    }, []);

    // Find complaints with existing feedback
    const submittedComplaintIds = feedbackList.map(
        (item) => item.complaint?._id || item.complaint
    );

    // Allow only resolved complaints without existing feedback
    const eligibleComplaints = complaints.filter(
        (complaint) =>
            complaint.status === "Resolved" &&
            !submittedComplaintIds.includes(complaint._id)
    );

    // Submit feedback
    const handleSubmit = async (e) => {

        e.preventDefault();

        if (!complaintId) {

            toast.error("Please select a complaint");
            return;

        }

        if (rating < 1 || rating > 5) {

            toast.error("Please select a rating");
            return;

        }

        setSubmitting(true);

        try {

            await api.post("/feedback", {
                complaintId,
                rating,
                comment
            });

            toast.success("Feedback submitted successfully");

            setComplaintId("");
            setRating(0);
            setComment("");

            await fetchData();

        } catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Failed to submit feedback"
            );

        } finally {

            setSubmitting(false);

        }
    };

    if (loading) {

        return (
            <div className="flex justify-center py-16">

                <Loader
                    size={35}
                    className="animate-spin text-blue-600"
                />

            </div>
        );
    }

    if (error) {

        return (
            <div className="text-center py-16">

                <p className="text-red-600">
                    {error}
                </p>

                <button
                    onClick={fetchData}
                    className="mt-4 bg-blue-600 text-white px-5 py-2 rounded-lg"
                >
                    Try Again
                </button>

            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto space-y-6">

            {/* Heading */}
            <div>

                <h1 className="text-3xl font-bold text-slate-900">
                    Feedback & Ratings
                </h1>

                <p className="text-slate-500 mt-2">
                    Share your experience with complaint resolution.
                </p>

            </div>

            {/* Feedback Form */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8">

                <h2 className="text-xl font-bold mb-6 flex items-center gap-2">

                    <MessageSquare
                        size={23}
                        className="text-blue-600"
                    />

                    Submit Feedback

                </h2>

                {eligibleComplaints.length === 0 ? (

                    <div className="text-center py-8">

                        <CheckCircle
                            size={42}
                            className="mx-auto text-green-500 mb-4"
                        />

                        <p className="text-slate-600">
                            No resolved complaints awaiting feedback.
                        </p>

                    </div>

                ) : (

                    <form
                        onSubmit={handleSubmit}
                        className="space-y-6"
                    >

                        {/* Select Complaint */}
                        <div>

                            <label
                                htmlFor="complaint"
                                className="block font-semibold mb-2"
                            >
                                Select Resolved Complaint
                            </label>

                            <select
                                id="complaint"
                                value={complaintId}
                                onChange={(e) =>
                                    setComplaintId(e.target.value)
                                }
                                required
                                className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                            >

                                <option value="">
                                    Select Complaint
                                </option>

                                {eligibleComplaints.map((complaint) => (

                                    <option
                                        key={complaint._id}
                                        value={complaint._id}
                                    >

                                        {complaint.title}

                                    </option>

                                ))}

                            </select>

                        </div>

                        {/* Star Rating */}
                        <div>

                            <label className="block font-semibold mb-4">
                                Rate your experience
                            </label>

                            <div className="flex justify-center gap-3">

                                {[1, 2, 3, 4, 5].map((star) => (

                                    <button
                                        key={star}
                                        type="button"
                                        aria-label={`Rate ${star} out of 5`}
                                        aria-pressed={rating === star}
                                        onClick={() => setRating(star)}
                                        className="transition-transform hover:scale-110"
                                    >

                                        <Star
                                            size={36}
                                            className={
                                                star <= rating
                                                    ? "text-yellow-400 fill-yellow-400"
                                                    : "text-slate-300"
                                            }
                                        />

                                    </button>

                                ))}

                            </div>

                            <p className="text-center text-slate-600 mt-3">

                                {rating > 0
                                    ? `${ratingLabels[rating]} (${rating}/5)`
                                    : "Select a rating"}

                            </p>

                        </div>

                        {/* Feedback Comment */}
                        <div>

                            <label
                                htmlFor="feedback-comment"
                                className="block font-semibold mb-2"
                            >
                                Your Feedback (Optional)
                            </label>

                            <textarea
                                id="feedback-comment"
                                value={comment}
                                onChange={(e) =>
                                    setComment(e.target.value)
                                }
                                placeholder="Tell us about your experience..."
                                rows={5}
                                maxLength={1000}
                                className="w-full border border-slate-300 rounded-lg p-4 outline-none focus:ring-2 focus:ring-blue-500"
                            />

                            <p className="text-right text-xs text-slate-500 mt-1">

                                {comment.length}/1000

                            </p>

                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={submitting}
                            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2 disabled:opacity-60"
                        >

                            {submitting ? (

                                <>
                                    <Loader
                                        size={20}
                                        className="animate-spin"
                                    />

                                    Submitting...

                                </>

                            ) : (

                                <>
                                    <Send size={20} />

                                    Submit Feedback

                                </>

                            )}

                        </button>

                    </form>

                )}

            </div>

            {/* Previous Feedback */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8">

                <h2 className="text-xl font-bold mb-6">
                    My Previous Feedback
                </h2>

                {feedbackList.length === 0 ? (

                    <p className="text-slate-500 text-center py-6">

                        No feedback submitted yet.

                    </p>

                ) : (

                    <div className="space-y-4">

                        {feedbackList.map((item) => (

                            <div
                                key={item._id}
                                className="border border-slate-200 rounded-xl p-5 space-y-3"
                            >

                                <div className="flex flex-wrap justify-between gap-3">

                                    <h3 className="font-semibold">

                                        {item.complaint?.title || "Complaint"}

                                    </h3>

                                    <span className="bg-green-100 text-green-700 text-xs px-3 py-1 rounded-full">

                                        Feedback Submitted

                                    </span>

                                </div>

                                {/* Display Saved Rating */}
                                <div className="flex gap-1">

                                    {[1, 2, 3, 4, 5].map((star) => (

                                        <Star
                                            key={star}
                                            size={20}
                                            className={
                                                star <= item.rating
                                                    ? "text-yellow-400 fill-yellow-400"
                                                    : "text-slate-300"
                                            }
                                        />

                                    ))}

                                </div>

                                <p className="text-sm text-slate-600">

                                    {item.comment || "No written comment"}

                                </p>

                                <p className="text-xs text-slate-400">

                                    {new Date(item.createdAt)
                                        .toLocaleDateString("en-IN")}

                                </p>

                            </div>

                        ))}

                    </div>

                )}

            </div>

        </div>
    );
};

export default Feedback;