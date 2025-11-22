import React from 'react';
import { Link } from 'react-router-dom';

export default function Home(){
  return (
    <div>
      <h1>Welcome to Dr. Online</h1>
      <p>A simple front-end prototype for doctor-patient interaction and discussions.</p>
      <div className="card-row">
        <div className="card">
          <h3>Find Doctors</h3>
          <p>Browse and view doctor profiles.</p>
          <Link to="/doctors" className="btn">See Doctors</Link>
        </div>
        <div className="card">
          <h3>Patient Area</h3>
          <p>Register and communicate with doctors.</p>
          <Link to="/patients" className="btn">Patient Area</Link>
        </div>
        <div className="card">
          <h3>Discussions</h3>
          <p>Post topics for discussion with doctors and patients.</p>
          <Link to="/discussions" className="btn">Join</Link>
        </div>
      </div>
    </div>
  );
}
