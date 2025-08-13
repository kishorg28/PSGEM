// src/Header.js
import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Header.css';

const Header = () => {
  const navigate = useNavigate();

  const handleProfileClick = () => {
    const userType = localStorage.getItem('userType'); // Get user type from localStorage
    if (userType === 'student') {
      navigate('/Studentdp'); 
    } else if (userType === 'staff') {
      navigate('/Staffdp');
    } else if (userType === 'admin') {
      navigate('/Clubdp'); 
    } else {
      console.error('Invalid user type'); 
    }
  };

  return (
    <div className="thala">
      <div className="header-text">
        <div className="title">PSG</div>
        <div className="subtitle">College Of Technology</div>
      </div>
      <img 
        src='/images/user_info.png'
        alt="Profile" 
        className="profile-icon" 
        onClick={handleProfileClick}  
      />
    </div>
  );
};

export default Header;
