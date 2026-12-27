import React from "react";
import { NavLink } from "react-router-dom";

const Sidebar = ({ sidebarOpen, closeSidebar }) => {

    const menuItems = [
        {
            name: "Dashboard",
            icon: "bi bi-speedometer2",
            path: "/admin/dashboard"
        },
        {
            name: "Users",
            icon: "bi bi-people",
            path: "/admin/users"
        }
    ];

    return (
        <aside className={`admin-sidebar ${sidebarOpen ? "show" : ""}`}>

            <div className="sidebar-brand">
                <h4>
                    <i className="bi bi-grid-fill me-2"></i>
                    Admin Panel
                </h4>
            </div>

            <div className="sidebar-menu">

                <p className="menu-heading">MAIN MENU</p>

                {menuItems.map((item, index) => (
                    <NavLink
                        key={index}
                        to={item.path}
                        onClick={closeSidebar}
                        className={({ isActive }) =>
                            `sidebar-link ${isActive ? "active" : ""}`
                        }
                    >
                        <i className={item.icon}></i>
                        <span>{item.name}</span>
                    </NavLink>
                ))}

                <p className="menu-heading mt-4">ACCOUNT</p>

                <NavLink
                    to="/admin/login"
                    className="sidebar-link"
                    onClick={closeSidebar}
                >
                    <i className="bi bi-box-arrow-right"></i>
                    <span>Logout</span>
                </NavLink>

            </div>

        </aside>
    );
};

export default Sidebar;