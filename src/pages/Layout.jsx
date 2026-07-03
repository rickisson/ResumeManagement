import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function Layout() {
    return (
        <div className="d-flex flex-column min-vh-100">
            <Navbar />
            <main className="container flex-grow-1 my-4">
                <Outlet />
            </main>
            <Footer />
        </div>
    );
}
