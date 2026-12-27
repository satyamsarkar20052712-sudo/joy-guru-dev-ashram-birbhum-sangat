import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import AdminLayout from "./Layouts/Adminlayout";
import Dashboard from "./Pages/Dashboard";
import Users from "./Pages/Users";
import Login from "./Pages/Login";

import "./index.css";

const Index = () => {
    return (
        <Routes>

            <Route path="login" element={<Login />} />

            <Route element={<AdminLayout />}>

                <Route index element={<Navigate to="dashboard" replace />} />

                <Route path="dashboard" element={<Dashboard />} />

                <Route path="users" element={<Users />} />

            </Route>

        </Routes>
    );
};

export default Index;