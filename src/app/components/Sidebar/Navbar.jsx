

'use client';
import React, { useState } from 'react';
import './navbar.css';
import { FaBars,FaSearch, FaBell, FaEnvelope, FaCog } from 'react-icons/fa';
import { MdArrowDropDown } from 'react-icons/md';
import Sidebar from './Sidebar.jsx';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <>
    <nav className={`navbar ${sidebarOpen ? 'shifted' : ''}`}>
      
      <div className="navbar-left">
        <button className="hamburger" onClick={() => setSidebarOpen(!sidebarOpen)}>
           <FaBars size={10} />
        </button>

        <ul className={`nav-links ${menuOpen ? 'active' : ''}`}>
          <li><a href="#">Features <MdArrowDropDown /></a></li>
          <li><a href="#">Technology <MdArrowDropDown /></a></li>
          <li><a href="#">Ecommerce <MdArrowDropDown /></a></li>
        </ul>
      </div>

      
      <div className="navbar-right">
        <FaSearch className="icon1" />
        <img src="/us-flag.png" alt="Flag" className="icon-img" />
        <FaBell className="icon" />
        <FaEnvelope className="icon" />
        
        <div className="user-info">
          <span className="greeting">Hi, John!</span>
          <img src="/avatar-placeholder.png" alt="Avatar" className="avatar" />
          <FaCog className="icon" />
        </div>
      </div>
    </nav>
     <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
     </>
  );
};

export default Navbar;
