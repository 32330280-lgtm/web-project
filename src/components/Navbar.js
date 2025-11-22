import React from 'react';
import { Link } from 'react-router-dom';

export default function Navbar(){
  return (
    <nav className="navbar">
      <div className="brand">Dr. Online</div>
      <div className="links">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/doctors">Doctors</Link>
        <Link to="/patients">Patients</Link>
        <Link to="/discussions">Discussions</Link>
        <Link to="/login">Login</Link>
      </div>
    </nav>
  );
}
