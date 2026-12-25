import { createContext, useState, useEffect, useContext } from "react";
import api from "../services/api";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Check existing login
    useEffect(() => {

        const checkAuth = async () => {
            const token = localStorage.getItem("token");

            if (!token) {
                setLoading(false);
                return;
            }

            try {
                const response = await api.get("/auth/profile");

                setUser(response.data.user);

            } catch (error) {
                if (error.response?.status === 401) {
                    localStorage.removeItem("token");
                }

                setUser(null);

            } finally {
                setLoading(false);
            }
        };

        checkAuth();

    }, []);

    // Student Registration
    const register = async (userData) => {

        const response = await api.post("/auth/register", userData);

        return response.data;
    };

    // Student and Admin Login
    const login = async (email, password) => {

        const response = await api.post("/auth/login", {
            email,
            password
        });

        const { token, user } = response.data;

        localStorage.setItem("token", token);

        setUser(user);

        return user;
    };

    // Logout
    const logout = () => {

        localStorage.removeItem("token");

        setUser(null);
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                register,
                login,
                logout
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {

    return useContext(AuthContext);
};