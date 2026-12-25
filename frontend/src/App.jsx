import { Routes, Route, Navigate } from "react-router-dom";

// Public Pages
import LandingPage from "./pages/public/LandingPage";
import Login from "./pages/public/Login";
import Register from "./pages/public/Register";

// Protected Route
import ProtectedRoute from "./components/ProtectedRoute";

// Layouts
import StudentLayout from "./layouts/StudentLayout";
import AdminLayout from "./layouts/AdminLayout";

// Student Pages
import StudentDashboard from "./pages/student/StudentDashboard";
import SubmitComplaint from "./pages/student/SubmitComplaint";
import MyComplaints from "./pages/student/MyComplaints";
import Notifications from "./pages/student/Notifications";
import Feedback from "./pages/student/Feedback";

// Admin Pages
import AdminDashboard from "./pages/admin/AdminDashboard";
import ManageComplaints from "./pages/admin/ManageComplaints";
import ManageStudents from "./pages/admin/ManageStudents";
import Analytics from "./pages/admin/Analytics";
import AdminFeedback from "./pages/admin/AdminFeedback";

function App() {

    return (
        <Routes>

            {/* Public Routes */}
            <Route path="/" element={<LandingPage />} />

            <Route path="/login" element={<Login />} />

            <Route path="/register" element={<Register />} />

            {/* Student Routes */}
            <Route
                path="/student"
                element={
                    <ProtectedRoute role="student">
                        <StudentLayout />
                    </ProtectedRoute>
                }
            >

                <Route
                    index
                    element={<Navigate to="dashboard" replace />}
                />

                <Route
                    path="dashboard"
                    element={<StudentDashboard />}
                />

                <Route
                    path="submit-complaint"
                    element={<SubmitComplaint />}
                />

                <Route
                    path="complaints"
                    element={<MyComplaints />}
                />

                <Route
                    path="notifications"
                    element={<Notifications />}
                />

                <Route
                    path="feedback"
                    element={<Feedback />}
                />

            </Route>

            {/* Admin Routes */}
            <Route
                path="/admin"
                element={
                    <ProtectedRoute role="admin">
                        <AdminLayout />
                    </ProtectedRoute>
                }
            >

                <Route
                    index
                    element={<Navigate to="dashboard" replace />}
                />

                <Route
                    path="dashboard"
                    element={<AdminDashboard />}
                />

                <Route
                    path="complaints"
                    element={<ManageComplaints />}
                />

                <Route
                    path="students"
                    element={<ManageStudents />}
                />

                <Route
                    path="analytics"
                    element={<Analytics />}
                />

                <Route
                    path="feedback"
                    element={<AdminFeedback />}
                />

            </Route>

            {/* Unknown URLs */}
            <Route
                path="*"
                element={<Navigate to="/" replace />}
            />

        </Routes>
    );
}

export default App;