import React, { createContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        // Function to check if the user is authenticated on component mount
        const checkAuthStatus = async () => {
            setIsLoading(true);
            try {
                // This is a simple check. The backend should have a route to verify the token.
                // A better approach would be to have a protected route that returns 200 on success.
                const response = await fetch("https://todo-fullstack-630q.onrender.com/auth/status", {
                    method: "GET",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    credentials: 'include' // This is crucial for sending cookies
                });
                
                if (response.ok) {
                    setIsLoggedIn(true);
                } else {
                    setIsLoggedIn(false);
                }
            } catch (err) {
                console.error("Authentication check failed:", err);
                setIsLoggedIn(false);
            } finally {
                setIsLoading(false);
            }
        };

        checkAuthStatus();
    }, []);

    const handleLogout = async () => {
        try {
            const response = await fetch("https://todo-fullstack-630q.onrender.com/auth/logout", {
                method: "POST",
                credentials: 'include', // This is crucial for sending cookies
            });

            if (response.ok) {
                setIsLoggedIn(false);
                toast.success("Logged out successfully!");
                navigate('/login');
            } else {
                toast.error("Logout failed.");
            }
        } catch (err) {
            console.error(err);
            toast.error("An error occurred during logout.");
        }
    };

    return (
        <AuthContext.Provider value={{ isLoggedIn, setIsLoggedIn, handleLogout, isLoading }}>
            {children}
        </AuthContext.Provider>
    );
};
