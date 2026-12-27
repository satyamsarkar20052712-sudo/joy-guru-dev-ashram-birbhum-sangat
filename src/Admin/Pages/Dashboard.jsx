import React from "react";

const Dashboard = () => {

    const cards = [
        {
            title: "Total Users",
            value: "1,250",
            icon: "bi bi-people",
            color: "blue"
        },
        {
            title: "Total Orders",
            value: "850",
            icon: "bi bi-cart",
            color: "green"
        },
        {
            title: "Total Revenue",
            value: "₹45,000",
            icon: "bi bi-currency-rupee",
            color: "orange"
        },
        {
            title: "Total Messages",
            value: "120",
            icon: "bi bi-chat-dots",
            color: "purple"
        }
    ];

    return (
        <div>

            <div className="mb-4">
                <h3>Dashboard Overview</h3>
                <p className="text-muted">Welcome to your admin dashboard.</p>
            </div>

            <div className="row g-4">

                {cards.map((card, index) => (
                    <div className="col-xl-3 col-md-6" key={index}>

                        <div className="dashboard-card">

                            <div>
                                <p>{card.title}</p>
                                <h3>{card.value}</h3>
                            </div>

                            <div className={`dashboard-icon ${card.color}`}>
                                <i className={card.icon}></i>
                            </div>

                        </div>

                    </div>
                ))}

            </div>

            <div className="card border-0 shadow-sm mt-4 p-4">

                <h5>Recent Activity</h5>

                <p className="text-muted mb-0">
                    Your recent activities will appear here.
                </p>

            </div>

        </div>
    );
};

export default Dashboard;