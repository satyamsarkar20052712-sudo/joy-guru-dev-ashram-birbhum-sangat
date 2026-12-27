import React from "react";

const Header = ({ toggleSidebar }) => {

    return (
        <header className="admin-header">

            <div className="d-flex align-items-center">

                <button
                    className="btn sidebar-toggle me-3"
                    onClick={toggleSidebar}
                >
                    <i className="bi bi-list"></i>
                </button>

                <h5 className="mb-0">Dashboard</h5>

            </div>

            <div className="d-flex align-items-center gap-3">

                <button className="btn notification-btn">
                    <i className="bi bi-bell"></i>
                </button>

                <div className="dropdown">

                    <button
                        className="btn admin-profile dropdown-toggle"
                        data-bs-toggle="dropdown"
                    >
                        <i className="bi bi-person-circle me-2"></i>
                        Admin
                    </button>

                    <ul className="dropdown-menu dropdown-menu-end">
                        <li>
                            <a className="dropdown-item" href="/admin/login">
                                Logout
                            </a>
                        </li>
                    </ul>

                </div>

            </div>

        </header>
    );
};

export default Header;