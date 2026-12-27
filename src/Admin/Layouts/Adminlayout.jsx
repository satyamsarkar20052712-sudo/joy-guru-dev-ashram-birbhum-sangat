import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Header from "./Header";

const AdminLayout = () => {
    return (
        <>
            <Sidebar />
            <Header />

            <div className="main-content">
                <Outlet />
            </div>
        </>
    );
};

export default AdminLayout;