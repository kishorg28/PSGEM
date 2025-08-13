// src/Signup.js
import React from 'react';
import { useNavigate } from 'react-router-dom'; 
import './Signup.css';

const Signup = () => {
  const navigate = useNavigate(); // Initialize useNavigate

  const handleNavigation = (userType) => {
    localStorage.setItem('userType', userType);
    if (userType === 'student') {
      navigate('/StudentLogin'); 
    } else if (userType === 'staff') {
      navigate('/StaffLogin');
    } else if (userType === 'admin') {
      navigate('/ClubAdminLogin'); 
    } 
  };

  return (
    <div className="signup-container">
      <h2 className="signup-title">Sign Up</h2>
      <div className="signup-content">
        <div className="signup-buttons">
          <button className="signup-button" onClick={() => handleNavigation('student')}>
            Student
          </button>
          <button className="signup-button" onClick={() => handleNavigation('staff')}>
            Staff
          </button>
          <button className="signup-button" onClick={() => handleNavigation('admin')}>
            Club Admin
          </button>
        </div>
      </div>
      <div className="signup-image">
        <img src="/images/preview.jpg" alt="Sign Up Background" />
      </div>
    </div>
  );
};

export default Signup;
