import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
    return (
        <div className="text-center my-5">
            <h1>Welcome to the Resume App</h1>
            <p className="lead text-muted">Manage candidate profiles with a scalable global architecture.</p>
            <Link to="/resumes" className="btn btn-primary btn-lg mt-3">
                View Resumes List
            </Link>
        </div>
    );
}
