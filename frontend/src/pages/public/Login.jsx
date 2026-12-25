import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
    GraduationCap,
    Mail,
    Lock,
    Eye,
    EyeOff,
    ArrowRight
} from "lucide-react";
import toast from "react-hot-toast";
import { useAuth } from "../../context/AuthContext";

const Login = () => {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    const { login } = useAuth();
    const navigate = useNavigate();

    // Handle login form
    const handleSubmit = async (e) => {
        e.preventDefault();

        setLoading(true);

        try {
            const user = await login(email, password);

            toast.success("Login successful");

            if (user.role === "admin") {
                navigate("/admin/dashboard", { replace: true });
            } else {
                navigate("/student/dashboard", { replace: true });
            }

        } catch (error) {
            toast.error(
                error.response?.data?.message || "Login failed"
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4 py-10">

            <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">

                {/* Logo and Heading */}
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
                        Welcome Back
                    </h1>

                    <p className="text-slate-500 mt-2">
                        Sign in to FixMyCampus AI
                    </p>

                </div>

                {/* Login Form */}
                <form onSubmit={handleSubmit} className="space-y-5">

                    {/* Email */}
                    <div>
                        <label
                            htmlFor="email"
                            className="block font-medium mb-2"
                        >
                            Email Address
                        </label>

                        <div className="relative">

                            <Mail
                                size={20}
                                className="absolute left-3 top-3.5 text-slate-400"
                            />

                            <input
                                id="email"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Enter your email"
                                autoComplete="email"
                                required
                                className="w-full border border-slate-300 rounded-lg pl-11 pr-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                            />

                        </div>
                    </div>

                    {/* Password */}
                    <div>
                        <label
                            htmlFor="password"
                            className="block font-medium mb-2"
                        >
                            Password
                        </label>

                        <div className="relative">

                            <Lock
                                size={20}
                                className="absolute left-3 top-3.5 text-slate-400"
                            />

                            <input
                                id="password"
                                type={showPassword ? "text" : "password"}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Enter your password"
                                autoComplete="current-password"
                                required
                                className="w-full border border-slate-300 rounded-lg pl-11 pr-12 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                            />

                            <button
                                type="button"
                                aria-label={showPassword ? "Hide password" : "Show password"}
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-3.5 text-slate-500"
                            >
                                {showPassword
                                    ? <EyeOff size={20} />
                                    : <Eye size={20} />
                                }
                            </button>

                        </div>
                    </div>

                    {/* Login Button */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold flex items-center justify-center gap-2 disabled:opacity-60"
                    >
                        {loading ? "Signing in..." : "Sign In"}

                        {!loading && <ArrowRight size={20} />}
                    </button>

                </form>

                {/* Register Link */}
                <p className="text-center mt-6 text-slate-600">

                    Don't have an account?{" "}

                    <Link
                        to="/register"
                        className="text-blue-600 font-semibold hover:underline"
                    >
                        Register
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

export default Login;