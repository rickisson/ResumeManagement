import React from 'react';

export default function Footer() {
    return (
        <footer className="bg-light text-center py-3">
            <small>&copy; {new Date().getFullYear()} Resume Management</small>
        </footer>
    );
}
