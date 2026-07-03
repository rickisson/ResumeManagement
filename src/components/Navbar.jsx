import React from 'react';
import { Link, NavLink } from 'react-router-dom';

export default function Navbar() {
    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
            <Link to="/" className="navbar-brand">ResumeApp</Link>
            <div className="navbar-nav">
                <NavLink to="/" end className="nav-link">Home</NavLink>
                <NavLink to="/resumes" className="nav-link">Resumes</NavLink>
            </div>
        </nav>
    );
}
