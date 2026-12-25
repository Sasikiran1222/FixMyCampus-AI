import { useState, useEffect } from "react";

import {
    PieChart,
    Pie,
    Cell,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
    LineChart,
    Line
} from "recharts";

import {
    ClipboardList,
    TrendingUp,
    AlertTriangle,
    Clock,
    RefreshCw,
    Loader
} from "lucide-react";

import api from "../../services/api";

const Analytics = () => {

    const [complaints, setComplaints] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Fetch complaint data
    const fetchAnalytics = async () => {

        try {

            setLoading(true);
            setError("");

            const response = await api.get("/complaints/all");

            setComplaints(response.data.complaints || []);

        } catch (error) {

            setError(
                error.response?.data?.message ||
                "Failed to load analytics"
            );

        } finally {

            setLoading(false);

        }
    };

    useEffect(() => {

        fetchAnalytics();

    }, []);

    // Calculate statistics
    const total = complaints.length;

    const pending = complaints.filter(
        (item) => item.status === "Pending"
    ).length;

    const inProgress = complaints.filter(
        (item) => item.status === "In Progress"
    ).length;

    const resolved = complaints.filter(
        (item) => item.status === "Resolved"
    ).length;

    const highPriority = complaints.filter(
        (item) => item.priority === "High"
    ).length;

    const resolutionRate =
        total > 0
            ? ((resolved / total) * 100).toFixed(1)
            : 0;

    // Status pie chart data
    const statusData = [
        {
            name: "Pending",
            value: pending,
            color: "#f59e0b"
        },
        {
            name: "In Progress",
            value: inProgress,
            color: "#3b82f6"
        },
        {
            name: "Resolved",
            value: resolved,
            color: "#22c55e"
        }
    ];

    // Priority chart data
    const priorityData = [
        {
            name: "Low",
            value: complaints.filter(
                (item) => item.priority === "Low"
            ).length,
            color: "#22c55e"
        },
        {
            name: "Medium",
            value: complaints.filter(
                (item) => item.priority === "Medium"
            ).length,
            color: "#f59e0b"
        },
        {
            name: "High",
            value: highPriority,
            color: "#ef4444"
        }
    ];

    // Department-wise complaint count
    const departmentCounts = {};

    complaints.forEach((complaint) => {

        const department =
            complaint.department || "Unassigned";

        departmentCounts[department] =
            (departmentCounts[department] || 0) + 1;

    });

    const departmentData = Object.entries(departmentCounts)
        .map(([name, count]) => ({
            name,
            count
        }))
        .sort((a, b) => b.count - a.count);

    // Category-wise complaint count
    const categoryCounts = {};

    complaints.forEach((complaint) => {

        const category = complaint.category || "Other";

        categoryCounts[category] =
            (categoryCounts[category] || 0) + 1;

    });

    const categoryData = Object.entries(categoryCounts)
        .map(([name, count]) => ({
            name,
            count
        }))
        .sort((a, b) => b.count - a.count);

    // Monthly complaint trend - last 6 months
    const monthlyData = [];

    const currentDate = new Date();

    for (let i = 5; i >= 0; i--) {

        const monthDate = new Date(
            currentDate.getFullYear(),
            currentDate.getMonth() - i,
            1
        );

        const monthComplaints = complaints.filter((item) => {

            const date = new Date(item.createdAt);

            return (
                date.getMonth() === monthDate.getMonth() &&
                date.getFullYear() === monthDate.getFullYear()
            );

        });

        monthlyData.push({

            month: monthDate.toLocaleDateString("en-IN", {
                month: "short",
                year: "2-digit"
            }),

            complaints: monthComplaints.length,

            resolved: monthComplaints.filter(
                (item) => item.status === "Resolved"
            ).length

        });
    }

    // Statistics cards
    const stats = [
        {
            title: "Total Complaints",
            value: total,
            icon: ClipboardList,
            color: "text-blue-600",
            background: "bg-blue-100"
        },
        {
            title: "Resolution Rate",
            value: `${resolutionRate}%`,
            icon: TrendingUp,
            color: "text-green-600",
            background: "bg-green-100"
        },
        {
            title: "High Priority",
            value: highPriority,
            icon: AlertTriangle,
            color: "text-red-600",
            background: "bg-red-100"
        },
        {
            title: "Active Complaints",
            value: pending + inProgress,
            icon: Clock,
            color: "text-amber-600",
            background: "bg-amber-100"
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
                    onClick={fetchAnalytics}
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
                        Complaint Analytics
                    </h1>

                    <p className="text-slate-500 mt-2">
                        Analyze campus complaint trends and performance.
                    </p>

                </div>

                <button
                    onClick={fetchAnalytics}
                    className="flex items-center gap-2 bg-white border border-slate-300 px-4 py-2 rounded-lg hover:bg-slate-50"
                >

                    <RefreshCw size={18} />

                    Refresh Analytics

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

                                {stat.value}

                            </h2>

                        </div>
                    );
                })}

            </div>

            {total === 0 ? (

                <div className="bg-white border rounded-xl p-12 text-center">

                    <ClipboardList
                        size={45}
                        className="mx-auto text-slate-300 mb-4"
                    />

                    <p className="text-slate-500">
                        No complaint data available for analytics.
                    </p>

                </div>

            ) : (

                <>

                    {/* Pie Charts */}
                    <div className="grid xl:grid-cols-2 gap-5">

                        {/* Status Distribution */}
                        <div className="bg-white border border-slate-200 rounded-2xl p-6 min-w-0">

                            <h2 className="text-xl font-bold mb-5">
                                Complaint Status Distribution
                            </h2>

                            <ResponsiveContainer width="100%" height={300}>

                                <PieChart>

                                    <Pie
                                        data={statusData}
                                        dataKey="value"
                                        nameKey="name"
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={65}
                                        outerRadius={100}
                                        paddingAngle={3}
                                    >

                                        {statusData.map((item) => (

                                            <Cell
                                                key={item.name}
                                                fill={item.color}
                                            />

                                        ))}

                                    </Pie>

                                    <Tooltip />
                                    <Legend />

                                </PieChart>

                            </ResponsiveContainer>

                        </div>

                        {/* Priority Distribution */}
                        <div className="bg-white border border-slate-200 rounded-2xl p-6 min-w-0">

                            <h2 className="text-xl font-bold mb-5">
                                Priority Distribution
                            </h2>

                            <ResponsiveContainer width="100%" height={300}>

                                <PieChart>

                                    <Pie
                                        data={priorityData}
                                        dataKey="value"
                                        nameKey="name"
                                        cx="50%"
                                        cy="50%"
                                        outerRadius={100}
                                        label
                                    >

                                        {priorityData.map((item) => (

                                            <Cell
                                                key={item.name}
                                                fill={item.color}
                                            />

                                        ))}

                                    </Pie>

                                    <Tooltip />
                                    <Legend />

                                </PieChart>

                            </ResponsiveContainer>

                        </div>

                    </div>

                    {/* Department Chart */}
                    <div className="bg-white border border-slate-200 rounded-2xl p-6 min-w-0">

                        <h2 className="text-xl font-bold mb-5">
                            Department-wise Complaints
                        </h2>

                        <ResponsiveContainer
                            width="100%"
                            height={Math.max(300, departmentData.length * 50)}
                        >

                            <BarChart
                                data={departmentData}
                                layout="vertical"
                                margin={{ left: 10, right: 20 }}
                            >

                                <CartesianGrid strokeDasharray="3 3" />

                                <XAxis
                                    type="number"
                                    allowDecimals={false}
                                />

                                <YAxis
                                    dataKey="name"
                                    type="category"
                                    width={120}
                                />

                                <Tooltip />

                                <Bar
                                    dataKey="count"
                                    name="Complaints"
                                    fill="#3b82f6"
                                    radius={[0, 5, 5, 0]}
                                />

                            </BarChart>

                        </ResponsiveContainer>

                    </div>

                    {/* Category Chart */}
                    <div className="bg-white border border-slate-200 rounded-2xl p-6 min-w-0">

                        <h2 className="text-xl font-bold mb-5">
                            Category-wise Complaints
                        </h2>

                        <ResponsiveContainer
                            width="100%"
                            height={Math.max(300, categoryData.length * 45)}
                        >

                            <BarChart
                                data={categoryData}
                                layout="vertical"
                                margin={{ left: 10, right: 20 }}
                            >

                                <CartesianGrid strokeDasharray="3 3" />

                                <XAxis
                                    type="number"
                                    allowDecimals={false}
                                />

                                <YAxis
                                    dataKey="name"
                                    type="category"
                                    width={120}
                                />

                                <Tooltip />

                                <Bar
                                    dataKey="count"
                                    name="Complaints"
                                    fill="#8b5cf6"
                                    radius={[0, 5, 5, 0]}
                                />

                            </BarChart>

                        </ResponsiveContainer>

                    </div>

                    {/* Monthly Trend */}
                    <div className="bg-white border border-slate-200 rounded-2xl p-6 min-w-0">

                        <h2 className="text-xl font-bold mb-2">
                            Monthly Complaint Trends
                        </h2>

                        <p className="text-sm text-slate-500 mb-5">
                            Complaints submitted during the last six months
                            and how many are currently resolved.
                        </p>

                        <ResponsiveContainer width="100%" height={320}>

                            <LineChart data={monthlyData}>

                                <CartesianGrid strokeDasharray="3 3" />

                                <XAxis dataKey="month" />

                                <YAxis allowDecimals={false} />

                                <Tooltip />
                                <Legend />

                                <Line
                                    type="monotone"
                                    dataKey="complaints"
                                    name="Submitted"
                                    stroke="#3b82f6"
                                    strokeWidth={3}
                                />

                                <Line
                                    type="monotone"
                                    dataKey="resolved"
                                    name="Currently Resolved"
                                    stroke="#22c55e"
                                    strokeWidth={3}
                                />

                            </LineChart>

                        </ResponsiveContainer>

                    </div>

                </>

            )}

        </div>
    );
};

export default Analytics;