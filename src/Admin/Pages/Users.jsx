import React from "react";

const Users = () => {
    return (
        <div className="container-fluid">

            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h3>Users Management</h3>
                    <p className="text-muted">Manage all registered users.</p>
                </div>

                <button className="btn btn-primary">
                    <i className="bi bi-plus-lg me-2"></i>
                    Add User
                </button>
            </div>

            <div className="card border-0 shadow-sm">
                <div className="card-body">

                    <table className="table table-hover align-middle">
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Role</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr>
                                <td>1</td>
                                <td>Rahul Kumar</td>
                                <td>rahul@gmail.com</td>
                                <td>Admin</td>
                                <td>
                                    <button className="btn btn-sm btn-primary me-2">
                                        Edit
                                    </button>
                                    <button className="btn btn-sm btn-danger">
                                        Delete
                                    </button>
                                </td>
                            </tr>

                            <tr>
                                <td>2</td>
                                <td>Amit Kumar</td>
                                <td>amit@gmail.com</td>
                                <td>User</td>
                                <td>
                                    <button className="btn btn-sm btn-primary me-2">
                                        Edit
                                    </button>
                                    <button className="btn btn-sm btn-danger">
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        </tbody>
                    </table>

                </div>
            </div>

        </div>
    );
};

export default Users;