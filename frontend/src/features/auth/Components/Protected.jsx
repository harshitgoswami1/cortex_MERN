import React from "react";
import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

export default function Protected({ children }) {
    const { user, loading } = useSelector((state) => state.auth);

    if (loading) return <div>Loading...</div>;
    if (!user) return <Navigate to="/login" replace />;
    return children;
}