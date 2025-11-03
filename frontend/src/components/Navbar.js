import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
    return (
        <nav className="navbar">
            <div className="nav-left">
                <Link to="/" className="logo">🎧 IndieStream</Link>
            </div>
            <div className="nav-center">
                <Link to="/search">Search</Link>
            </div>
            <div className="nav-right">
                <Link to="/playlists">Playlists</Link>
                <Link to="/upload">Upload</Link>
                <Link to="/auth">Sign Up / Login</Link>
            </div>
        </nav>
    );
}

export default Navbar;
