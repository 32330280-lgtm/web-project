import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import Doctors from './pages/Doctors';
import Patients from './pages/Patients';
import Discussions from './pages/Discussions';
import Login from './pages/Login';
import DoctorProfile from './pages/DoctorProfile';

export default function App(){
  return (
    <BrowserRouter>
      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/doctors" element={<Doctors />} />
          <Route path="/patients" element={<Patients />} />
          <Route path="/discussions" element={<Discussions />} />
          <Route path="/login" element={<Login />} />
          <Route path="/doctor/:id" element={<DoctorProfile />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
