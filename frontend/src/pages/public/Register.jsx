import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { GraduationCap, Eye, EyeOff } from "lucide-react";
import toast from "react-hot-toast";
import { useAuth } from "../../context/AuthContext";

const Register = () => {

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        rollNumber: "",
        department: "",
        password: "",
        confirmPassword: ""
    });

    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    const { register } = useAuth();
    const navigate = useNavigate();

    const departments = [
        "CSE",
        "IT",
        "ECE",
        "EEE",
        "MECH",
        "CIVIL",
        "AIML",
        "AI & DS",
        "Other"
    ];

    const inputClass =
        "w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500";

    // Handle input changes
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // Submit registration
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (formData.password.length < 8) {
            toast.error("Password must contain at least 8 characters");
            return;
        }

        if (formData.password !== formData.confirmPassword) {
            toast.error("Passwords do not match");
            return;
        }

        setLoading(true);

        try {

            await register({
                name: formData.name,
                email: formData.email,
                rollNumber: formData.rollNumber,
                department: formData.department,
                password: formData.password
            });

            toast.success("Registration successful");

            navigate("/login", { replace: true });

        } catch (error) {

            toast.error(
                error.response?.data?.message || "Registration failed"
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4 py-10">

            <div className="w-full max-w-lg bg-white p-8 rounded-2xl shadow-lg">

                {/* Heading */}
                <div className="text-center mb-8">

                    <Link
                        to="/"
                        className="inline-flex bg-blue-50 p-4 rounded-xl mb-4"
                    >
                        <GraduationCap
                            size={40}
                            className="text-blue-600"
                        />
                    </Link>

                    <h1 className="text-3xl font-bold text-slate-900">
                        Create an Account
                    </h1>

                    <p className="text-slate-500 mt-2">
                        Join FixMyCampus AI
                    </p>

                </div>

                {/* Registration Form */}
                <form onSubmit={handleSubmit} className="space-y-4">

                    {/* Full Name */}
                    <div>
                        <label className="block font-medium mb-2">
                            Full Name
                        </label>

                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Enter your full name"
                            required
                            className={inputClass}
                        />
                    </div>

                    {/* Email */}
                    <div>
                        <label className="block font-medium mb-2">
                            Email Address
                        </label>

                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Enter your email"
                            required
                            className={inputClass}
                        />
                    </div>

                    {/* Roll Number */}
                    <div>
                        <label className="block font-medium mb-2">
                            Roll Number
                        </label>

                        <input
                            type="text"
                            name="rollNumber"
                            value={formData.rollNumber}
                            onChange={handleChange}
                            placeholder="Enter your roll number"
                            required
                            className={inputClass}
                        />
                    </div>

                    {/* Department */}
                    <div>
                        <label className="block font-medium mb-2">
                            Department
                        </label>

                        <select
                            name="department"
                            value={formData.department}
                            onChange={handleChange}
                            required
                            className={inputClass}
                        >
                            <option value="">
                                Select Department
                            </option>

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

                    {/* Password */}
                    <div>
                        <label className="block font-medium mb-2">
                            Password
                        </label>

                        <div className="relative">

                            <input
                                type={showPassword ? "text" : "password"}
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="Minimum 8 characters"
                                autoComplete="new-password"
                                required
                                className={`${inputClass} pr-12`}
                            />

                            <button
                                type="button"
                                aria-label={showPassword ? "Hide password" : "Show password"}
                                onClick={() =>
                                    setShowPassword(!showPassword)
                                }
                                className="absolute right-3 top-3.5 text-slate-500"
                            >
                                {showPassword
                                    ? <EyeOff size={20} />
                                    : <Eye size={20} />
                                }
                            </button>

                        </div>
                    </div>

                    {/* Confirm Password */}
                    <div>
                        <label className="block font-medium mb-2">
                            Confirm Password
                        </label>

                        <input
                            type="password"
                            name="confirmPassword"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            placeholder="Re-enter your password"
                            autoComplete="new-password"
                            required
                            className={inputClass}
                        />
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold disabled:opacity-60"
                    >
                        {loading
                            ? "Creating account..."
                            : "Create Account"
                        }
                    </button>

                </form>

                {/* Login Link */}
                <p className="text-center mt-6 text-slate-600">

                    Already have an account?{" "}

                    <Link
                        to="/login"
                        className="text-blue-600 font-semibold hover:underline"
                    >
                        Sign In
                    </Link>

                </p>

                <Link
                    to="/"
                    className="block text-center mt-4 text-sm text-slate-500 hover:text-blue-600"
                >
                    Back to Home
                </Link>

            </div>
        </div>
    );
};

export default Register;