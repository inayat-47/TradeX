import React from 'react'
import { Link } from 'react-router-dom';

function NotFoundPage() {
    return (
        <div className="container-fluid min-vh-100 d-flex justify-content-center align-items-center bg-light px-3">
            <div className="text-center" style={{ maxWidth: "550px" }}>

                <h1 className="display-1 fw-bold text-primary mb-0">
                    404
                </h1>

                <h2 className="fw-semibold text-dark mb-3">
                    Oops! Page Not Found
                </h2>

                <p className="text-secondary mb-4">
                    The page you are looking for might have been removed,
                    had its name changed, or is temporarily unavailable.
                </p>

                <Link to="/" className="btn-solid theme-primary px-4 py-2">
                    <i className="fa-solid fa-house me-2"></i>
                    Back to Home
                </Link>

            </div>
        </div>
    );
}

export default NotFoundPage;