import React from "react";
import { Link } from "react-router-dom";

const Login = () => {
    return (
        <div className="container-fluid min-vh-100 d-flex justify-content-center align-items-center bg-light">

            <div className="card border-0 shadow p-4" style={{ width: "400px" }}>

                <div className="text-center mb-4">
                    <i className="bi bi-person-circle text-primary fs-1"></i>
                    <h3 className="mt-2">Admin Login</h3>
                    <p className="text-muted">Login to your dashboard</p>
                </div>

                <form>

                    <div className="mb-3">
                        <label className="form-label">Email Address</label>
                        <input
                            type="email"
                            className="form-control"
                            placeholder="Enter email"
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Password</label>
                        <input
                            type="password"
                            className="form-control"
                            placeholder="Enter password"
                        />
                    </div>

                    <div className="d-flex justify-content-between mb-3">
                        <div className="form-check">
                            <input
                                type="checkbox"
                                className="form-check-input"
                                id="remember"
                            />
                            <label className="form-check-label" htmlFor="remember">
                                Remember me
                            </label>
                        </div>

                        <Link to="/admin/forgot-password">
                            Forgot Password?
                        </Link>
                    </div>

                    <button type="submit" className="btn btn-primary w-100">
                        Login
                    </button>

                </form>

            </div>

        </div>
    );
};

export default Login;