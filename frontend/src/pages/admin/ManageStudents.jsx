import { useState, useEffect } from "react";

import {
    Users,
    GraduationCap,
    Search,
    RefreshCw,
    Loader,
    Mail,
    Calendar
} from "lucide-react";

import api from "../../services/api";

const ManageStudents = () => {

    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [search, setSearch] = useState("");
    const [departmentFilter, setDepartmentFilter] = useState("All");

    // Fetch registered students
    const fetchStudents = async () => {

        try {

            setLoading(true);
            setError("");

            const response = await api.get("/admin/students");

            setStudents(response.data.students || []);

        } catch (error) {

            setError(
                error.response?.data?.message ||
                "Failed to load students"
            );

        } finally {

            setLoading(false);

        }
    };

    useEffect(() => {

        fetchStudents();

    }, []);

    // Get unique departments
    const departments = [
        ...new Set(
            students
                .map((student) => student.department)
                .filter(Boolean)
        )
    ].sort();

    // Search and filter students
    const filteredStudents = students.filter((student) => {

        const searchText = search.toLowerCase().trim();

        const matchesSearch = [
            student.name,
            student.email,
            student.rollNumber,
            student.department
        ].some((value) =>
            String(value || "")
                .toLowerCase()
                .includes(searchText)
        );

        const matchesDepartment =
            departmentFilter === "All" ||
            student.department === departmentFilter;

        return matchesSearch && matchesDepartment;

    });

    return (
        <div className="space-y-6">

            {/* Heading */}
            <div className="flex flex-wrap justify-between items-center gap-4">

                <div>

                    <h1 className="text-3xl font-bold text-slate-900">
                        Manage Students
                    </h1>

                    <p className="text-slate-500 mt-2">
                        View and monitor registered campus students.
                    </p>

                </div>

                <button
                    onClick={fetchStudents}
                    disabled={loading}
                    className="flex items-center gap-2 bg-white border border-slate-300 px-4 py-2 rounded-lg hover:bg-slate-50 disabled:opacity-50"
                >

                    <RefreshCw size={18} />

                    Refresh

                </button>

            </div>

            {/* Statistics Cards */}
            {!loading && !error && (

                <div className="grid sm:grid-cols-2 gap-5">

                    {/* Total Students */}
                    <div className="bg-white border border-slate-200 rounded-2xl p-6">

                        <div className="w-fit bg-blue-100 p-3 rounded-xl">

                            <Users
                                size={28}
                                className="text-blue-600"
                            />

                        </div>

                        <p className="text-slate-500 mt-4">
                            Total Registered Students
                        </p>

                        <h2 className="text-3xl font-bold text-blue-600 mt-2">

                            {students.length}

                        </h2>

                    </div>

                    {/* Total Departments */}
                    <div className="bg-white border border-slate-200 rounded-2xl p-6">

                        <div className="w-fit bg-purple-100 p-3 rounded-xl">

                            <GraduationCap
                                size={28}
                                className="text-purple-600"
                            />

                        </div>

                        <p className="text-slate-500 mt-4">
                            Registered Departments
                        </p>

                        <h2 className="text-3xl font-bold text-purple-600 mt-2">

                            {departments.length}

                        </h2>

                    </div>

                </div>

            )}

            {/* Search and Filters */}
            <div className="bg-white border border-slate-200 rounded-xl p-5">

                <div className="grid md:grid-cols-2 gap-4">

                    {/* Search Input */}
                    <div className="relative">

                        <Search
                            size={20}
                            className="absolute left-3 top-3 text-slate-400"
                        />

                        <input
                            type="text"
                            aria-label="Search students"
                            placeholder="Search name, email, roll number..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full border border-slate-300 rounded-lg pl-10 pr-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                        />

                    </div>

                    {/* Department Filter */}
                    <select
                        aria-label="Filter students by department"
                        value={departmentFilter}
                        onChange={(e) =>
                            setDepartmentFilter(e.target.value)
                        }
                        className="border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                    >

                        <option value="All">
                            All Departments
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

                {!loading && !error && (

                    <p className="text-sm text-slate-500 mt-4">

                        Showing {filteredStudents.length} of{" "}
                        {students.length} students

                    </p>

                )}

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

                    <p className="text-red-600">

                        {error}

                    </p>

                    <button
                        onClick={fetchStudents}
                        className="mt-4 text-blue-600 font-semibold"
                    >

                        Try Again

                    </button>

                </div>

            )}

            {/* Empty State */}
            {!loading &&
                !error &&
                filteredStudents.length === 0 && (

                    <div className="bg-white border rounded-xl p-12 text-center">

                        <Users
                            size={45}
                            className="mx-auto text-slate-300 mb-4"
                        />

                        <p className="text-slate-500">
                            No students found.
                        </p>

                    </div>

                )}

            {/* Students Table */}
            {!loading &&
                !error &&
                filteredStudents.length > 0 && (

                    <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">

                        <div className="p-5 border-b border-slate-200">

                            <h2 className="text-xl font-bold">
                                Registered Students
                            </h2>

                        </div>

                        <div className="overflow-x-auto">

                            <table className="w-full text-left">

                                <thead className="bg-slate-50">

                                    <tr className="text-sm text-slate-600">

                                        <th className="p-4">
                                            S.No
                                        </th>

                                        <th className="p-4">
                                            Student
                                        </th>

                                        <th className="p-4">
                                            Roll Number
                                        </th>

                                        <th className="p-4">
                                            Department
                                        </th>

                                        <th className="p-4">
                                            Email
                                        </th>

                                        <th className="p-4">
                                            Registered Date
                                        </th>

                                    </tr>

                                </thead>

                                <tbody>

                                    {filteredStudents.map((student, index) => (

                                        <tr
                                            key={student._id}
                                            className="border-b border-slate-100 hover:bg-slate-50"
                                        >

                                            {/* Serial Number */}
                                            <td className="p-4 text-sm text-slate-500">

                                                {index + 1}

                                            </td>

                                            {/* Student Name */}
                                            <td className="p-4">

                                                <div className="flex items-center gap-3">

                                                    <div className="w-10 h-10 shrink-0 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold">

                                                        {student.name
                                                            ?.charAt(0)
                                                            .toUpperCase() || "S"}

                                                    </div>

                                                    <div>

                                                        <p className="font-semibold whitespace-nowrap">

                                                            {student.name}

                                                        </p>

                                                        <p className="text-xs text-slate-500">

                                                            Student

                                                        </p>

                                                    </div>

                                                </div>

                                            </td>

                                            {/* Roll Number */}
                                            <td className="p-4 text-sm font-medium whitespace-nowrap">

                                                {student.rollNumber || "N/A"}

                                            </td>

                                            {/* Department */}
                                            <td className="p-4">

                                                <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap">

                                                    {student.department || "N/A"}

                                                </span>

                                            </td>

                                            {/* Email */}
                                            <td className="p-4">

                                                <div className="flex items-center gap-2 text-sm text-slate-600">

                                                    <Mail size={16} />

                                                    {student.email}

                                                </div>

                                            </td>

                                            {/* Registered Date */}
                                            <td className="p-4">

                                                <div className="flex items-center gap-2 text-sm text-slate-500 whitespace-nowrap">

                                                    <Calendar size={16} />

                                                    {student.createdAt
                                                        ? new Date(student.createdAt)
                                                            .toLocaleDateString("en-IN")
                                                        : "N/A"}

                                                </div>

                                            </td>

                                        </tr>

                                    ))}

                                </tbody>

                            </table>

                        </div>

                    </div>

                )}

        </div>
    );
};

export default ManageStudents;