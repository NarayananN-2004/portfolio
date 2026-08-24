import React from 'react';
import './navibar.css';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';
import resumePdf from '../227004067_NARAYANAN.N.pdf';

const Navibar = () => {
    const [isDarkMode, setIsDarkMode] = useState(false);
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        document.body.style.backgroundColor = isDarkMode ? 'black' : 'white';
        document.body.style.color = isDarkMode ? 'white' : 'black';
    }, [isDarkMode]);

    return (
        <nav className="navbar">
            <div className="container">
                <Link className="navbar-brand" to="/">
                    My Portfolio
                </Link>
                <button className="menu-toggle" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
                    {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
                </button>
                <ul className={`navbar-nav ${isOpen ? 'active' : ''}`}>
                    <li className="nav-item">
                        <Link className="nav-link" to="/about" onClick={() => setIsOpen(false)}>
                            About
                        </Link>
                    </li>
                    <li className="nav-item">
                        <Link className="nav-link" to="/projects" onClick={() => setIsOpen(false)}>
                            Projects
                        </Link>
                    </li>
                    <li className="nav-item">
                        <Link className="nav-link" to="/contact" onClick={() => setIsOpen(false)}>
                            Contact
                        </Link>
                    </li>
                    <li className="nav-item">
                        <a className="nav-link resume-btn" href={resumePdf} download="227004067_NARAYANAN.N.pdf" target="_blank" rel="noopener noreferrer">
                            Resume
                        </a>
                    </li>
                    <li className="nav-item">
                        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0&icon_names=brightness_6" />
                        <button className="nav-link" onClick={() => setIsDarkMode(!isDarkMode)} style={{ border: 'none', background: 'transparent', color: 'inherit', padding: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }} >
                            <span className="material-symbols-outlined">
                                brightness_6
                            </span>
                        </button>
                    </li>
                </ul>

            </div>


        </nav>

    );
};
export default Navibar;