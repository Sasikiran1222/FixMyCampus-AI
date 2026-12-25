import { Link } from "react-router-dom";
import {
    GraduationCap,
    ArrowRight,
    Sparkles,
    Camera,
    Bell,
    ShieldCheck,
    ChartColumn,
    ClipboardList
} from "lucide-react";

const features = [
    {
        icon: Sparkles,
        title: "AI-Powered Analysis",
        description:
            "Automatically categorize complaints and suggest priority."
    },
    {
        icon: Camera,
        title: "Image Upload",
        description:
            "Attach photos to explain campus problems clearly."
    },
    {
        icon: ClipboardList,
        title: "Complaint Tracking",
        description:
            "Track your complaint from submission to resolution."
    },
    {
        icon: Bell,
        title: "Instant Notifications",
        description:
            "Receive email and dashboard updates about complaints."
    },
    {
        icon: ShieldCheck,
        title: "Secure Authentication",
        description:
            "Separate access for students and campus administrators."
    },
    {
        icon: ChartColumn,
        title: "Analytics Dashboard",
        description:
            "Help administrators monitor campus complaint statistics."
    }
];

const LandingPage = () => {
    return (
        <div className="min-h-screen bg-slate-50 text-slate-900">

            {/* Navbar */}
            <nav className="bg-white border-b border-slate-200">
                <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-4">

                    <Link to="/" className="flex items-center gap-2">
                        <GraduationCap className="text-blue-600" size={32} />

                        <span className="text-xl font-bold">
                            FixMyCampus AI
                        </span>
                    </Link>

                    <div className="flex items-center gap-4">
                        <Link
                            to="/login"
                            className="font-medium hover:text-blue-600"
                        >
                            Login
                        </Link>

                        <Link
                            to="/register"
                            className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
                        >
                            Get Started
                        </Link>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">

                <div>
                    <p className="text-blue-600 font-semibold mb-4">
                        AI-POWERED CAMPUS SUPPORT
                    </p>

                    <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
                        Better Campus.
                        <span className="block text-blue-600">
                            Smarter Solutions.
                        </span>
                    </h1>

                    <p className="text-lg text-slate-600 mb-8">
                        Report campus issues, track complaints, and
                        receive timely updates with intelligent AI
                        assistance.
                    </p>

                    <div className="flex flex-wrap gap-4">

                        <Link
                            to="/register"
                            className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-blue-700"
                        >
                            Report an Issue
                            <ArrowRight size={20} />
                        </Link>

                        <Link
                            to="/login"
                            className="border border-slate-300 bg-white px-6 py-3 rounded-xl font-medium hover:bg-slate-100"
                        >
                            Sign In
                        </Link>

                    </div>
                </div>

                {/* AI Complaint Example */}
                <div className="bg-slate-200 p-6 md:p-10 rounded-3xl">

                    <div className="flex items-center gap-2 mb-5">
                        <Sparkles className="text-blue-600" />

                        <h2 className="font-bold text-lg">
                            AI Complaint Analysis
                        </h2>
                    </div>

                    <div className="bg-white rounded-2xl p-6 shadow-lg">

                        <p className="text-xs uppercase tracking-wide text-slate-500 mb-3">
                            Example Complaint
                        </p>

                        <h3 className="text-xl font-bold mb-5">
                            Wi-Fi not working in lab
                        </h3>

                        <div className="space-y-4">

                            <div className="flex justify-between">
                                <span className="text-slate-500">
                                    Category
                                </span>

                                <span className="font-medium">
                                    Internet
                                </span>
                            </div>

                            <div className="flex justify-between">
                                <span className="text-slate-500">
                                    Department
                                </span>

                                <span className="font-medium">
                                    IT Support
                                </span>
                            </div>

                            <div className="flex justify-between">
                                <span className="text-slate-500">
                                    Priority
                                </span>

                                <span className="bg-amber-100 text-amber-700 px-3 py-1 rounded-full text-sm">
                                    Medium
                                </span>
                            </div>

                            <div className="flex justify-between">
                                <span className="text-slate-500">
                                    Status
                                </span>

                                <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
                                    In Progress
                                </span>
                            </div>

                        </div>
                    </div>
                </div>

            </section>

            {/* Features Section */}
            <section className="max-w-7xl mx-auto px-6 py-16">

                <div className="text-center mb-12">

                    <h2 className="text-3xl md:text-4xl font-bold mb-4">
                        Everything Your Campus Needs
                    </h2>

                    <p className="text-slate-600">
                        One platform for smarter campus complaint management.
                    </p>

                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

                    {features.map((feature) => {
                        const Icon = feature.icon;

                        return (
                            <div
                                key={feature.title}
                                className="bg-white border border-slate-200 rounded-2xl p-7 hover:shadow-lg transition-shadow"
                            >
                                <div className="bg-blue-50 rounded-xl p-3 w-fit mb-5">
                                    <Icon
                                        className="text-blue-600"
                                        size={26}
                                    />
                                </div>

                                <h3 className="text-lg font-bold mb-2">
                                    {feature.title}
                                </h3>

                                <p className="text-slate-600">
                                    {feature.description}
                                </p>
                            </div>
                        );
                    })}

                </div>
            </section>

            {/* Call To Action */}
            <section className="bg-blue-600 text-white text-center px-6 py-16">

                <h2 className="text-3xl font-bold mb-4">
                    Let's Build a Better Campus Together
                </h2>

                <p className="mb-7 text-blue-100">
                    Register today and start reporting campus issues.
                </p>

                <Link
                    to="/register"
                    className="inline-block bg-white text-blue-600 px-6 py-3 rounded-xl font-semibold hover:bg-blue-50"
                >
                    Create an Account
                </Link>

            </section>

            {/* Footer */}
            <footer className="text-center bg-slate-900 text-slate-300 py-6">

                <p>
                    &copy; {new Date().getFullYear()} FixMyCampus AI.
                    All rights reserved.
                </p>

            </footer>

        </div>
    );
};

export default LandingPage;