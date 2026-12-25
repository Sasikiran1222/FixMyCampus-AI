import { useState } from "react";
import { Link } from "react-router-dom";
import {
    ImagePlus,
    Sparkles,
    Send,
    CheckCircle,
    Loader
} from "lucide-react";

import toast from "react-hot-toast";
import api from "../../services/api";

const SubmitComplaint = () => {

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        location: ""
    });

    const [image, setImage] = useState(null);
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);

    const inputClass =
        "w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500";

    // Handle text input
    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // Handle image selection
    const handleImageChange = (e) => {

        const file = e.target.files[0];

        if (!file) {
            setImage(null);
            return;
        }

        const allowedTypes = [
            "image/jpeg",
            "image/png",
            "image/webp"
        ];

        if (!allowedTypes.includes(file.type)) {

            toast.error("Only JPG, PNG and WEBP images are allowed");

            e.target.value = "";
            setImage(null);
            return;
        }

        if (file.size > 5 * 1024 * 1024) {

            toast.error("Image must be less than or equal to 5 MB");

            e.target.value = "";
            setImage(null);
            return;
        }

        setImage(file);
    };

    // Submit complaint
    const handleSubmit = async (e) => {
        e.preventDefault();

        setLoading(true);
        setResult(null);

        try {

            const data = new FormData();

            data.append("title", formData.title);
            data.append("description", formData.description);
            data.append("location", formData.location);

            if (image) {
                data.append("image", image);
            }

            const response = await api.post(
                "/complaints",
                data
            );

            setResult(response.data.complaint);

            toast.success("Complaint submitted successfully");

            setFormData({
                title: "",
                description: "",
                location: ""
            });

            setImage(null);
            e.target.reset();

        } catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Failed to submit complaint"
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-6">

            {/* Heading */}
            <div>
                <h1 className="text-3xl font-bold text-slate-900">
                    Submit a Complaint
                </h1>

                <p className="text-slate-500 mt-2">
                    Report an issue on your campus.
                </p>
            </div>

            {/* Complaint Form */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8">

                <form
                    onSubmit={handleSubmit}
                    className="space-y-6"
                >

                    {/* Title */}
                    <div>
                        <label
                            htmlFor="title"
                            className="block font-semibold mb-2"
                        >
                            Complaint Title
                        </label>

                        <input
                            id="title"
                            type="text"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            placeholder="Example: Classroom fan not working"
                            required
                            className={inputClass}
                        />
                    </div>

                    {/* Description */}
                    <div>
                        <label
                            htmlFor="description"
                            className="block font-semibold mb-2"
                        >
                            Description
                        </label>

                        <textarea
                            id="description"
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="Describe the issue in detail..."
                            rows={5}
                            required
                            className={inputClass}
                        />
                    </div>

                    {/* Location */}
                    <div>
                        <label
                            htmlFor="location"
                            className="block font-semibold mb-2"
                        >
                            Location
                        </label>

                        <input
                            id="location"
                            type="text"
                            name="location"
                            value={formData.location}
                            onChange={handleChange}
                            placeholder="Example: CSE Block, Room 204"
                            required
                            className={inputClass}
                        />
                    </div>

                    {/* Image Upload */}
                    <div>
                        <label className="block font-semibold mb-2">
                            Upload Image (Optional)
                        </label>

                        <label className="flex flex-col items-center justify-center border-2 border-dashed border-slate-300 rounded-xl p-8 cursor-pointer hover:border-blue-500 hover:bg-blue-50">

                            <ImagePlus
                                size={35}
                                className="text-blue-600 mb-3"
                            />

                            <span className="font-medium">
                                {image
                                    ? image.name
                                    : "Click to upload an image"}
                            </span>

                            <span className="text-sm text-slate-500 mt-2">
                                JPG, PNG, WEBP — Maximum 5 MB
                            </span>

                            <input
                                type="file"
                                name="image"
                                accept="image/jpeg,image/png,image/webp"
                                onChange={handleImageChange}
                                className="hidden"
                            />

                        </label>

                        {image && (
                            <p className="text-sm text-green-600 mt-2">
                                Image selected successfully
                            </p>
                        )}

                    </div>

                    {/* AI Information */}
                    <div className="bg-blue-50 rounded-xl p-4 flex items-center gap-3">

                        <Sparkles
                            className="text-blue-600 shrink-0"
                            size={23}
                        />

                        <p className="text-sm text-blue-700">
                            Gemini AI will suggest a category,
                            priority and complaint summary.
                        </p>

                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-xl py-3 flex items-center justify-center gap-2 font-semibold disabled:opacity-60"
                    >

                        {loading ? (
                            <>
                                <Loader
                                    size={20}
                                    className="animate-spin"
                                />
                                Analyzing and submitting...
                            </>
                        ) : (
                            <>
                                <Send size={20} />
                                Submit Complaint
                            </>
                        )}

                    </button>

                </form>
            </div>

            {/* AI Analysis Result */}
            {result && (

                <div className="bg-white border border-green-200 rounded-2xl p-6 space-y-4">

                    <div className="flex items-center gap-2 text-green-600">

                        <CheckCircle size={25} />

                        <h2 className="text-xl font-bold">
                            Complaint Submitted
                        </h2>

                    </div>

                    <h3 className="text-lg font-semibold">
                        {result.title}
                    </h3>

                    <div className="grid sm:grid-cols-2 gap-4">

                        <p>
                            <strong>Category:</strong> {result.category}
                        </p>

                        <p>
                            <strong>Priority:</strong> {result.priority}
                        </p>

                        <p>
                            <strong>Department:</strong> {result.department}
                        </p>

                        <p>
                            <strong>Status:</strong> {result.status}
                        </p>

                    </div>

                    <div className="bg-blue-50 rounded-lg p-4">

                        <h3 className="font-semibold text-blue-700 mb-1">
                            AI Summary
                        </h3>

                        <p className="text-slate-600">
                            {result.aiSummary || "AI summary unavailable"}
                        </p>

                    </div>

                    {result.image && (

                        <img
                            src={result.image}
                            alt="Submitted complaint"
                            className="w-full max-w-sm max-h-64 object-cover rounded-lg"
                        />

                    )}

                    <Link
                        to="/student/dashboard"
                        className="inline-block bg-blue-600 text-white px-5 py-3 rounded-lg"
                    >
                        View Dashboard
                    </Link>

                </div>

            )}

        </div>
    );
};

export default SubmitComplaint;